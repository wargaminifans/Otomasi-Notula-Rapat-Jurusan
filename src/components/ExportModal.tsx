import { useState } from 'react';
import {
  X,
  Copy,
  Check,
  FileText,
  Download,
  Share2,
  Printer,
  FileCode,
  FileSpreadsheet,
} from 'lucide-react';
import { MeetingMinutesData } from '../types';

interface ExportModalProps {
  minutes: MeetingMinutesData;
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ExportModal = ({
  minutes,
  isOpen,
  onClose,
  onShowToast,
}: ExportModalProps) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!isOpen) return null;

  const generateMarkdown = () => {
    return `# NOTULA & BERITA ACARA RAPAT JURUSAN
**${minutes.judulRapat}**
*${minutes.jurusan} - ${minutes.fakultas}*  
*${minutes.universitas}*

- **Hari/Tanggal:** ${minutes.tanggal}
- **Waktu:** ${minutes.waktuMulai ? `${minutes.waktuMulai} - ${minutes.waktuSelesai || 'Selesai'}` : '09:00 - 11:30 WIB'}
- **Tempat:** ${minutes.tempat || 'Ruang Sidang Jurusan'}
- **Pimpinan Rapat:** ${minutes.pemimpinRapat}
- **Notulis:** ${minutes.notulis}
- **Peserta:** ${Array.isArray(minutes.peserta) ? minutes.peserta.join(', ') : minutes.peserta}

---

## 1. RINGKASAN EKSEKUTIF
${minutes.ringkasanEksekutif}

### Poin Intisari:
${minutes.poinKunci?.map((p) => `- ${p}`).join('\n') || ''}

---

## 2. POIN KEPUTUSAN UTAMA
${minutes.keputusanUtama
  ?.map(
    (dec, idx) =>
      `${idx + 1}. **${dec.topik}** [${dec.status.toUpperCase()}]: ${dec.keputusan}${
        dec.dasarPertimbangan ? `\n   *Dasar Pertimbangan:* ${dec.dasarPertimbangan}` : ''
      }`
  )
  .join('\n\n')}

---

## 3. DAFTAR ACTION ITEMS & PENANGGUNG JAWAB (PIC)
| No | Tindak Lanjut / Tugas | Penanggung Jawab (PIC) | Batas Waktu | Prioritas | Status |
|---|---|---|---|---|---|
${minutes.actionItems
  ?.map(
    (act, idx) =>
      `| ${idx + 1} | ${act.tugas} | **${act.penanggungJawab}** | ${act.batasWaktu} | ${act.prioritas} | ${act.status} |`
  )
  .join('\n')}

---
*Notula ini diproses secara otomatis dengan Gemini 2.5 Flash.*
`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopiedType('md');
    onShowToast('Format Markdown berhasil disalin!');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleCopyWhatsApp = () => {
    const waText = `🏛️ *NOTULA & KEPUTUSAN RAPAT JURUSAN*\n` +
      `*${minutes.judulRapat}*\n` +
      `Jurusan ${minutes.jurusan}, ${minutes.fakultas}\n` +
      `Tanggal: ${minutes.tanggal}\n\n` +
      `📌 *1. RINGKASAN EKSEKUTIF:*\n${minutes.ringkasanEksekutif}\n\n` +
      `⚖️ *2. KEPUTUSAN UTAMA:*\n` +
      minutes.keputusanUtama
        ?.map((dec, idx) => `${idx + 1}. *[${dec.topik}]* ${dec.keputusan} (${dec.status})`)
        .join('\n') +
      `\n\n🎯 *3. ACTION ITEMS & PIC:*\n` +
      minutes.actionItems
        ?.map(
          (act, idx) =>
            `${idx + 1}. ${act.tugas}\n   👤 PIC: *${act.penanggungJawab}* | 📅 Deadline: ${act.batasWaktu}`
        )
        .join('\n\n') +
      `\n\n_Dokumen resmi dapat diakses melalui sekretariat jurusan._`;

    navigator.clipboard.writeText(waText);
    setCopiedType('wa');
    onShowToast('Format WhatsApp berhasil disalin!');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleDownloadDoc = () => {
    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><title>${minutes.judulRapat}</title>
      <style>
        body { font-family: 'Times New Roman', serif; line-height: 1.5; font-size: 12pt; }
        h1, h2, h3 { text-align: center; margin: 4px 0; }
        .kop { border-bottom: 3px double #000; padding-bottom: 10px; margin-bottom: 20px; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        th, td { border: 1px solid #333; padding: 6px 8px; text-align: left; }
        th { background-color: #f2f2f2; }
      </style>
      </head>
      <body>
        <div class="kop">
          <h3>KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI</h3>
          <h2>${minutes.universitas || 'UNIVERSITAS'}</h2>
          <h3>${minutes.fakultas || 'FAKULTAS'} - JURUSAN ${minutes.jurusan || 'TEKNIK'}</h3>
        </div>
        <h2 style="text-decoration: underline; text-align: center;">NOTULA RAPAT JURUSAN</h2>
        <p><strong>Judul:</strong> ${minutes.judulRapat}<br/>
        <strong>Tanggal:</strong> ${minutes.tanggal} | <strong>Waktu:</strong> ${minutes.waktuMulai || '09:00'} - ${minutes.waktuSelesai || 'Selesai'}<br/>
        <strong>Pimpinan:</strong> ${minutes.pemimpinRapat} | <strong>Notulis:</strong> ${minutes.notulis}</p>
        
        <h3>I. RINGKASAN EKSEKUTIF</h3>
        <p>${minutes.ringkasanEksekutif.replace(/\n/g, '<br/>')}</p>

        <h3>II. KEPUTUSAN UTAMA</h3>
        <ol>
          ${minutes.keputusanUtama?.map((d) => `<li><strong>${d.topik}:</strong> ${d.keputusan} (<em>${d.status}</em>)</li>`).join('')}
        </ol>

        <h3>III. ACTION ITEMS & PENANGGUNG JAWAB (PIC)</h3>
        <table>
          <tr><th>No</th><th>Tugas / Tindak Lanjut</th><th>PIC</th><th>Deadline</th><th>Prioritas</th></tr>
          ${minutes.actionItems?.map((a, i) => `<tr><td>${i + 1}</td><td>${a.tugas}</td><td>${a.penanggungJawab}</td><td>${a.batasWaktu}</td><td>${a.prioritas}</td></tr>`).join('')}
        </table>
      </body></html>
    `;

    const blob = new Blob(['\ufeff', htmlContent], {
      type: 'application/msword',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Notula_${minutes.jurusan.replace(/\s+/g, '_')}_${minutes.tanggal}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast('Berkas Microsoft Word (.doc) berhasil diunduh');
  };

  const handleDownloadMarkdown = () => {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Notula_${minutes.jurusan.replace(/\s+/g, '_')}_${minutes.tanggal}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast('Berkas Markdown (.md) berhasil diunduh');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">
              Opsi Ekspor & Bagikan Notula
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {/* WhatsApp Quick Broadcast */}
          <button
            type="button"
            onClick={handleCopyWhatsApp}
            className="w-full p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-left flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Share2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-950">
                  Salin Teks untuk WhatsApp Grup Dosen
                </h4>
                <p className="text-xs text-emerald-700">
                  Format rapi dengan emoji, ringkasan, keputusan, & PIC
                </p>
              </div>
            </div>
            <div className="text-emerald-700 font-semibold text-xs flex items-center gap-1">
              {copiedType === 'wa' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedType === 'wa' ? 'Tersalin' : 'Salin'}</span>
            </div>
          </button>

          {/* Microsoft Word Document */}
          <button
            type="button"
            onClick={handleDownloadDoc}
            className="w-full p-3.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200 text-left flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-700 text-white flex items-center justify-center shadow-xs">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-indigo-950">
                  Unduh Microsoft Word (.doc)
                </h4>
                <p className="text-xs text-indigo-700">
                  Lengkap dengan kop surat, tabel action items, & tanda tangan
                </p>
              </div>
            </div>
            <Download className="w-5 h-5 text-indigo-700 group-hover:translate-y-0.5 transition-transform" />
          </button>

          {/* Markdown Format */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left flex items-center justify-between transition-colors"
            >
              <div>
                <h5 className="text-xs font-bold text-slate-800">Salin Markdown</h5>
                <p className="text-[11px] text-slate-500">Untuk Notion / GitHub</p>
              </div>
              {copiedType === 'md' ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-slate-500" />
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left flex items-center justify-between transition-colors"
            >
              <div>
                <h5 className="text-xs font-bold text-slate-800">Unduh .MD</h5>
                <p className="text-[11px] text-slate-500">Berkas Markdown</p>
              </div>
              <Download className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          {/* Print directly */}
          <button
            type="button"
            onClick={() => {
              onClose();
              window.print();
            }}
            className="w-full p-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Langsung / Simpan PDF Browser</span>
          </button>
        </div>
      </div>
    </div>
  );
};
