import { useState } from 'react';
import {
  Printer,
  FileDown,
  Building,
  GraduationCap,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  ListTodo,
  Gavel,
  Share2,
} from 'lucide-react';
import { MeetingMinutesData } from '../types';

interface FormalDocumentViewProps {
  minutes: MeetingMinutesData;
  onOpenExport: () => void;
}

export const FormalDocumentView = ({
  minutes,
  onOpenExport,
}: FormalDocumentViewProps) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-indigo-700" />
          <span className="text-sm font-bold text-slate-800">
            Draf Berita Acara & Notula Resmi Jurusan (Format Cetak Standar Akademik)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Cetak / Simpan PDF</span>
          </button>
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl shadow-xs transition-colors"
          >
            <FileDown className="w-4 h-4" />
            <span>Ekspor Berkas...</span>
          </button>
        </div>
      </div>

      {/* Official Academic Document Layout */}
      <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-md print:shadow-none print:border-none print:p-0 max-w-4xl mx-auto font-serif text-slate-900 leading-relaxed">
        {/* Kop Surat Jurusan */}
        <div className="border-b-4 border-double border-slate-900 pb-5 mb-8 text-center space-y-1">
          <h2 className="text-base sm:text-lg font-bold tracking-wider uppercase">
            KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI
          </h2>
          <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide">
            {minutes.universitas || 'UNIVERSITAS'}
          </h3>
          <h4 className="text-base font-bold uppercase text-slate-800">
            {minutes.fakultas || 'FAKULTAS'}
          </h4>
          <h5 className="text-sm font-semibold uppercase text-slate-700">
            JURUSAN / DEPARTEMEN {minutes.jurusan || 'TEKNIK'}
          </h5>
          <p className="text-[11px] font-sans text-slate-500 pt-1">
            Gedung Rektorat / Dekanat, Kampus Terpadu • Telepon/Surel Resmi Jurusan
          </p>
        </div>

        {/* Document Title */}
        <div className="text-center space-y-1 mb-8">
          <h1 className="text-base sm:text-lg font-bold uppercase underline tracking-wide">
            BERITA ACARA & NOTULA RAPAT JURUSAN
          </h1>
          <p className="text-xs font-sans text-slate-600 font-medium">
            Nomor: {minutes.id.replace('notula-', 'NOT/JUR/')}/UN/2026
          </p>
        </div>

        {/* Meeting Metadata Table */}
        <div className="mb-8 font-sans text-xs sm:text-sm">
          <table className="w-full border-collapse">
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="py-2 font-bold w-44 text-slate-700">Hari / Tanggal</td>
                <td className="py-2 text-slate-900 font-semibold">: {minutes.tanggal}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 font-bold text-slate-700">Waktu Pelaksanaan</td>
                <td className="py-2 text-slate-900">: {minutes.waktuMulai ? `${minutes.waktuMulai} - ${minutes.waktuSelesai || 'Selesai'}` : '09:00 - 11:30 WIB'}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 font-bold text-slate-700">Tempat / Media</td>
                <td className="py-2 text-slate-900">: {minutes.tempat || 'Ruang Sidang Jurusan'}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 font-bold text-slate-700">Agenda / Acara</td>
                <td className="py-2 text-slate-900 font-bold">: {minutes.judulRapat}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 font-bold text-slate-700">Pimpinan Rapat</td>
                <td className="py-2 text-slate-900">: {minutes.pemimpinRapat}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 font-bold text-slate-700">Notulis</td>
                <td className="py-2 text-slate-900">: {minutes.notulis}</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-slate-700 align-top">Peserta Hadir</td>
                <td className="py-2 text-slate-800 leading-normal">
                  : {Array.isArray(minutes.peserta) ? minutes.peserta.join(', ') : minutes.peserta || 'Seluruh Dosen dan Staf Jurusan'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 1: Ringkasan Eksekutif */}
        <div className="space-y-3 mb-8">
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-slate-900 border-b border-slate-800 pb-1">
            I. RINGKASAN EKSEKUTIF RAPAT
          </h3>
          <div className="text-sm leading-relaxed text-justify space-y-3">
            <p className="whitespace-pre-line">{minutes.ringkasanEksekutif}</p>
          </div>

          {minutes.poinKunci && minutes.poinKunci.length > 0 && (
            <div className="mt-3 text-xs sm:text-sm">
              <strong className="block mb-1.5 text-slate-900">Poin-poin Intisari:</strong>
              <ul className="list-disc list-inside space-y-1 text-slate-800">
                {minutes.poinKunci.map((pk, idx) => (
                  <li key={idx}>{pk}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Section 2: Poin Keputusan Utama */}
        <div className="space-y-3 mb-8">
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-slate-900 border-b border-slate-800 pb-1">
            II. POIN-POIN KEPUTUSAN UTAMA
          </h3>
          <ol className="list-decimal list-outside pl-5 space-y-3 text-sm leading-relaxed">
            {minutes.keputusanUtama?.map((dec, idx) => (
              <li key={idx} className="pl-1">
                <span className="font-bold text-slate-900">{dec.topik}: </span>
                <span>{dec.keputusan} </span>
                <span className="text-xs font-sans font-semibold text-slate-600">
                  [{dec.status.toUpperCase()}]
                </span>
                {dec.dasarPertimbangan && (
                  <div className="text-xs text-slate-600 italic mt-0.5">
                    Dasar Pertimbangan: {dec.dasarPertimbangan}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Section 3: Action Items & Penugasan */}
        <div className="space-y-3 mb-10">
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-slate-900 border-b border-slate-800 pb-1">
            III. MATRIKS ACTION ITEMS & PENANGGUNG JAWAB (PIC)
          </h3>
          
          <div className="overflow-x-auto font-sans">
            <table className="w-full border-collapse border border-slate-400 text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-900 font-bold">
                <tr>
                  <th className="border border-slate-400 p-2 text-center w-10">No</th>
                  <th className="border border-slate-400 p-2 text-left">Deskripsi Tugas / Tindak Lanjut</th>
                  <th className="border border-slate-400 p-2 text-left w-44">Penanggung Jawab (PIC)</th>
                  <th className="border border-slate-400 p-2 text-center w-32">Batas Waktu</th>
                  <th className="border border-slate-400 p-2 text-center w-24">Prioritas</th>
                </tr>
              </thead>
              <tbody>
                {minutes.actionItems?.map((act, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="border border-slate-400 p-2 text-center font-bold">{idx + 1}</td>
                    <td className="border border-slate-400 p-2 font-medium">{act.tugas}</td>
                    <td className="border border-slate-400 p-2 font-semibold text-indigo-950">{act.penanggungJawab}</td>
                    <td className="border border-slate-400 p-2 text-center">{act.batasWaktu}</td>
                    <td className="border border-slate-400 p-2 text-center">
                      <span className="font-semibold text-xs">
                        {act.prioritas}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Signatures Section */}
        <div className="pt-6 font-sans text-xs sm:text-sm">
          <div className="flex justify-between items-start text-center">
            <div className="w-64 space-y-16">
              <p className="font-medium text-slate-800">
                Notulis / Sekretaris Rapat,
              </p>
              <div>
                <p className="font-bold underline text-slate-900">
                  {minutes.notulis}
                </p>
                <p className="text-xs text-slate-600">NIP. .....................................</p>
              </div>
            </div>

            <div className="w-64 space-y-16">
              <p className="font-medium text-slate-800">
                Mengetahui,<br />
                Ketua Jurusan / Pimpinan Rapat,
              </p>
              <div>
                <p className="font-bold underline text-slate-900">
                  {minutes.pemimpinRapat}
                </p>
                <p className="text-xs text-slate-600">NIP. .....................................</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
