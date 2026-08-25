import express from "express";
import path from "path";
import multer from "multer";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const upload = multer({
  limits: { fileSize: 45 * 1024 * 1024 }, // 45MB limit
  storage: multer.memoryStorage(),
});

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY tidak ditemukan di environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "Notula Rapat Jurusan Backend with Gemini 2.5 Flash",
      timestamp: new Date().toISOString(),
    });
  });

  // Main endpoint for processing meeting text or audio
  app.post("/api/process-meeting", upload.single("audioFile"), async (req, res) => {
    try {
      const ai = getGeminiClient();

      // Extract form fields
      const metadata = {
        judulRapat: req.body.judulRapat || "Rapat Jurusan",
        jurusan: req.body.jurusan || "Jurusan / Departemen",
        fakultas: req.body.fakultas || "Fakultas",
        universitas: req.body.universitas || "Universitas",
        tanggal: req.body.tanggal || new Date().toISOString().split("T")[0],
        waktu: req.body.waktu || "09:00 - 11:30 WIB",
        tempat: req.body.tempat || "Ruang Sidang Jurusan / Hybrid Zoom",
        pemimpinRapat: req.body.pemimpinRapat || "Ketua Jurusan",
        notulis: req.body.notulis || "Sekretaris Jurusan",
        peserta: req.body.peserta || "Seluruh Dosen dan Tenaga Kependidikan Jurusan",
        gayaBahasa: req.body.gayaBahasa || "formal",
        instruksiKhusus: req.body.instruksiKhusus || "",
      };

      const rawTranscript = req.body.rawTranscript || "";
      const base64Audio = req.body.base64Audio || "";
      const audioMimeType = req.body.audioMimeType || "audio/mp3";

      const uploadedFile = req.file;

      // Determine content parts
      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];

      let hasAudio = false;
      if (uploadedFile) {
        hasAudio = true;
        parts.push({
          inlineData: {
            mimeType: uploadedFile.mimetype || "audio/mp3",
            data: uploadedFile.buffer.toString("base64"),
          },
        });
      } else if (base64Audio) {
        hasAudio = true;
        // Clean base64 header if present
        const cleanBase64 = base64Audio.replace(/^data:[^;]+;base64,/, "");
        parts.push({
          inlineData: {
            mimeType: audioMimeType,
            data: cleanBase64,
          },
        });
      }

      const promptText = `
Anda adalah seorang Notulis Eksekutif Ahli dan Spesialis Tata Kelola Administrasi Akademik Perguruan Tinggi Indonesia.
Tugas Anda adalah memproses rekaman suara rapat atau transkrip kasar rapat jurusan berikut dan menyusun DOKUMEN NOTULA RAPAT JURUSAN RESMI yang sangat terstruktur, komprehensif, akurat, dan dapat langsung dipertanggungjawabkan secara akademik.

METADATA RAPAT DARI PENGGUNA:
- Judul Rapat: ${metadata.judulRapat}
- Jurusan / Departemen: ${metadata.jurusan}
- Fakultas: ${metadata.fakultas}
- Universitas / Institut: ${metadata.universitas}
- Tanggal Pelaksanaan: ${metadata.tanggal}
- Waktu: ${metadata.waktu}
- Tempat / Media: ${metadata.tempat}
- Pemimpin Rapat: ${metadata.pemimpinRapat}
- Notulis: ${metadata.notulis}
- Peserta Rapat: ${metadata.peserta}
- Gaya Bahasa yang Diinginkan: ${metadata.gayaBahasa} (Formal Akademik, Tegas, Presisi)
${metadata.instruksiKhusus ? `- Instruksi Tambahan: ${metadata.instruksiKhusus}` : ""}

${rawTranscript ? `KONTEN TRANSKRIP KASAR / DOKUMEN DISKUSI:\n\"\"\"\n${rawTranscript}\n\"\"\"` : ""}

INSTRUKSI KHUSUS OUTPUT:
Harap hasilkan JSON terstruktur yang memuat 3 BAGIAN UTAMA WAJIB:
1. RINGKASAN EKSEKUTIF (Executive Summary): Paragraf naratif formal yang merangkum latar belakang, konteks utama, esensi perdebatan/diskusi, dan capaian strategis rapat secara menyeluruh beserta 4-6 poin kunci intisari.
2. POIN KEPUTUSAN UTAMA (Decisions Log): Daftar seluruh keputusan yang disepakati bersama, lengkap dengan topik, rumusan keputusan final, dasar pertimbangan/argumen, kategori, dan status persetujuan (Disetujui / Ditunda / Perlu Tindak Lanjut / Informasi).
3. DAFTAR ACTION ITEMS (Tindak Lanjut & Penugasan): Seluruh butir penugasan konkret yang dihasilkan dari rapat, LENGKAP dengan deskripsi tugas terperinci, PENANGGUNG JAWAB (PIC) yang jelas (sebutkan nama dosen/jabatan/tim), BATAS WAKTU (Deadline spesifik), SKALA PRIORITAS (Tinggi / Sedang / Rendah), dan status awal 'Belum Selesai'.
4. DETAIL PEMBAHASAN AGENDA: Rincian per agenda bahasan, pembicara utama, dan masukan/tanggapan dari peserta rapat.
5. CATATAN KHUSUS & EVALUASI: Catatan penutup, risiko, atau hal-hal yang perlu disiapkan pada rapat jurusan berikutnya.

Pastikan seluruh nama pejabat, nama mata kuliah, nominal angka (jika ada), tenggat waktu, dan istilah akademik ditulis dengan ejaan Bahasa Indonesia yang baku dan tepat (EYD V).
`;

      parts.push({ text: promptText });

      // Schema definition
      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          judulRapat: { type: Type.STRING, description: "Judul lengkap rapat jurusan" },
          jurusan: { type: Type.STRING, description: "Nama jurusan atau departemen" },
          fakultas: { type: Type.STRING, description: "Nama fakultas" },
          universitas: { type: Type.STRING, description: "Nama universitas/institut" },
          tanggal: { type: Type.STRING, description: "Tanggal rapat (YYYY-MM-DD atau format Indonesia)" },
          waktuMulai: { type: Type.STRING, description: "Waktu mulai rapat" },
          waktuSelesai: { type: Type.STRING, description: "Waktu selesai rapat" },
          tempat: { type: Type.STRING, description: "Ruang rapat atau platform online" },
          pemimpinRapat: { type: Type.STRING, description: "Nama dan gelar pimpinan rapat" },
          notulis: { type: Type.STRING, description: "Nama notulis rapat" },
          peserta: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Daftar dosen/peserta yang hadir atau terlibat",
          },
          ringkasanEksekutif: {
            type: Type.STRING,
            description: "Naratif ringkasan eksekutif formal yang komprehensif mengenai jalannya rapat",
          },
          poinKunci: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "4-6 poin intisari penting dari hasil rapat",
          },
          keputusanUtama: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                topik: { type: Type.STRING, description: "Topik atau bidang keputusan" },
                keputusan: { type: Type.STRING, description: "Rumusan keputusan final" },
                dasarPertimbangan: { type: Type.STRING, description: "Dasar pertimbangan atau alasan keputusan" },
                status: {
                  type: Type.STRING,
                  description: "Status keputusan: Disetujui, Ditunda, Perlu Tindak Lanjut, atau Informasi",
                },
                kategori: { type: Type.STRING, description: "Kategori seperti Kurikulum, Keuangan, SDM, dll." },
              },
              required: ["id", "topik", "keputusan", "status"],
            },
            description: "Daftar poin keputusan utama",
          },
          actionItems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                tugas: { type: Type.STRING, description: "Uraian tugas tindakan spesifik yang harus dilakukan" },
                penanggungJawab: { type: Type.STRING, description: "Nama PIC atau unit penanggung jawab" },
                batasWaktu: { type: Type.STRING, description: "Tenggat waktu atau target tanggal penyelesaian" },
                prioritas: {
                  type: Type.STRING,
                  description: "Prioritas: Tinggi, Sedang, atau Rendah",
                },
                status: {
                  type: Type.STRING,
                  description: "Status awal: Belum Selesai, Dalam Proses, atau Selesai",
                },
                catatanTambahan: { type: Type.STRING, description: "Catatan atau dependensi tugas" },
              },
              required: ["id", "tugas", "penanggungJawab", "batasWaktu", "prioritas", "status"],
            },
            description: "Daftar action items lengkap dengan PIC dan deadline",
          },
          pembahasanAgenda: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                nomor: { type: Type.INTEGER },
                judulAgenda: { type: Type.STRING },
                pembicara: { type: Type.STRING },
                ringkasanPembahasan: { type: Type.STRING },
                tanggapanPeserta: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ["nomor", "judulAgenda", "ringkasanPembahasan"],
            },
          },
          catatanKhusus: {
            type: Type.STRING,
            description: "Catatan khusus, evaluasi kendala, atau rencana tindak lanjut pertemuan berikutnya",
          },
          kataKunci: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Tag kata kunci topik rapat",
          },
        },
        required: [
          "judulRapat",
          "jurusan",
          "fakultas",
          "tanggal",
          "ringkasanEksekutif",
          "poinKunci",
          "keputusanUtama",
          "actionItems",
        ],
      };

      // Call Gemini 2.5 Flash as requested (with fallback mechanism)
      let response;
      const primaryModel = "gemini-2.5-flash";
      const fallbackModel = "gemini-3.7-flash";

      try {
        response = await ai.models.generateContent({
          model: primaryModel,
          contents: { parts },
          config: {
            systemInstruction:
              "Anda adalah sekretaris dan notulis akademik profesional universitas di Indonesia. Analisis transkrip/audio rapat dan hasilkan notula rapat resmi dalam format JSON yang tepat.",
            responseMimeType: "application/json",
            responseSchema,
            temperature: 0.2,
          },
        });
      } catch (err: any) {
        console.warn(`Model ${primaryModel} failed, trying ${fallbackModel}...`, err?.message);
        response = await ai.models.generateContent({
          model: fallbackModel,
          contents: { parts },
          config: {
            systemInstruction:
              "Anda adalah sekretaris dan notulis akademik profesional universitas di Indonesia. Analisis transkrip/audio rapat dan hasilkan notula rapat resmi dalam format JSON yang tepat.",
            responseMimeType: "application/json",
            responseSchema,
            temperature: 0.2,
          },
        });
      }

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);

      // Enhance with generated ID & timestamp
      const completeMinutes = {
        ...parsedData,
        id: "notula-" + Date.now(),
        createdAt: new Date().toISOString(),
        inputType: hasAudio ? "audio" : "text",
        sourceFileName: uploadedFile ? uploadedFile.originalname : undefined,
        rawTextLength: rawTranscript ? rawTranscript.length : undefined,
      };

      res.json({
        success: true,
        data: completeMinutes,
      });
    } catch (error: any) {
      console.error("Error generating meeting minutes:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Terjadi kesalahan saat memproses notula rapat dengan Gemini API.",
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Notula Jurusan Server] Berjalan pada http://localhost:${PORT}`);
  });
}

startServer();
