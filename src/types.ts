export interface DecisionItem {
  id: string;
  topik: string;
  keputusan: string;
  dasarPertimbangan?: string;
  status: 'Disetujui' | 'Ditunda' | 'Perlu Tindak Lanjut' | 'Informasi';
  kategori?: string;
}

export interface ActionItem {
  id: string;
  tugas: string;
  penanggungJawab: string; // PIC
  batasWaktu: string; // Deadline / Target waktu
  prioritas: 'Tinggi' | 'Sedang' | 'Rendah';
  status: 'Belum Selesai' | 'Dalam Proses' | 'Selesai';
  catatanTambahan?: string;
}

export interface AgendaItem {
  nomor: number;
  judulAgenda: string;
  pembicara?: string;
  ringkasanPembahasan: string;
  tanggapanPeserta?: string[];
}

export interface MeetingMinutesData {
  id: string;
  createdAt: string;
  judulRapat: string;
  jurusan: string;
  fakultas: string;
  universitas: string;
  tanggal: string;
  waktuMulai: string;
  waktuSelesai: string;
  tempat: string; // e.g. "Ruang Sidang Jurusan / Zoom Meeting"
  pemimpinRapat: string;
  notulis: string;
  peserta: string[];
  
  // 3 Bagian Utama yang Diminta
  ringkasanEksekutif: string;
  poinKunci: string[];
  keputusanUtama: DecisionItem[];
  actionItems: ActionItem[];
  
  // Tambahan detail komprehensif
  pembahasanAgenda?: AgendaItem[];
  catatanKhusus?: string;
  kataKunci?: string[];
  
  // Metadata sumber
  inputType: 'audio' | 'text' | 'sample';
  sourceFileName?: string;
  rawTextLength?: number;
}

export interface MeetingFormMetadata {
  judulRapat: string;
  jurusan: string;
  fakultas: string;
  universitas: string;
  tanggal: string;
  waktu: string;
  tempat: string;
  pemimpinRapat: string;
  notulis: string;
  pesertaStr: string;
  gayaBahasa: 'formal' | 'ringkas' | 'komprehensif';
}
