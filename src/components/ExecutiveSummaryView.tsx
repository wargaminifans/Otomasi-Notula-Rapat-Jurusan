import { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  ListOrdered,
  Tag,
  Building2,
  Calendar,
  Clock,
  MapPin,
  UserCheck,
  Edit3,
  Check,
  MessageSquare,
} from 'lucide-react';
import { MeetingMinutesData } from '../types';

interface ExecutiveSummaryViewProps {
  minutes: MeetingMinutesData;
  onUpdateMinutes: (updated: MeetingMinutesData) => void;
}

export const ExecutiveSummaryView = ({
  minutes,
  onUpdateMinutes,
}: ExecutiveSummaryViewProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [summaryText, setSummaryText] = useState(minutes.ringkasanEksekutif);

  const handleSaveSummary = () => {
    onUpdateMinutes({
      ...minutes,
      ringkasanEksekutif: summaryText,
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Academic Header Meta Bar */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {minutes.fakultas} • {minutes.universitas}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
              {minutes.judulRapat}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">
              Jurusan: {minutes.jurusan}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {minutes.kataKunci?.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-indigo-900/60 text-indigo-200 border border-indigo-700/50"
              >
                <Tag className="w-3 h-3 text-indigo-300" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">TANGGAL</span>
              <span className="font-semibold text-white">{minutes.tanggal}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">WAKTU</span>
              <span className="font-semibold text-white">
                {minutes.waktuMulai ? `${minutes.waktuMulai} - ${minutes.waktuSelesai || 'Selesai'}` : '09:00 - 11:30 WIB'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">PIMPINAN</span>
              <span className="font-semibold text-white truncate max-w-[140px] block">
                {minutes.pemimpinRapat}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">TEMPAT</span>
              <span className="font-semibold text-white truncate max-w-[140px] block">
                {minutes.tempat || 'Ruang Sidang Jurusan'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian (1): Ringkasan Eksekutif Formal */}
      <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Ringkasan Eksekutif Rapat (Executive Summary)
              </h3>
              <p className="text-xs text-slate-500">
                Sintesis komprehensif latar belakang, esensi diskusi, dan arah kebijakan jurusan
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => (isEditing ? handleSaveSummary() : setIsEditing(true))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
          >
            {isEditing ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Simpan Perubahan</span>
              </>
            ) : (
              <>
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Ringkasan</span>
              </>
            )}
          </button>
        </div>

        {isEditing ? (
          <textarea
            value={summaryText}
            onChange={(e) => setSummaryText(e.target.value)}
            rows={8}
            className="w-full p-4 text-sm font-serif leading-relaxed text-slate-800 rounded-xl border border-indigo-300 focus:ring-2 focus:ring-indigo-500/20 bg-slate-50/50"
          />
        ) : (
          <div className="prose max-w-none text-slate-800 text-sm sm:text-base leading-relaxed font-serif bg-slate-50/60 p-5 rounded-xl border border-slate-100">
            <p className="whitespace-pre-line">{minutes.ringkasanEksekutif}</p>
          </div>
        )}

        {/* Poin-Poin Kunci (Key Takeaways) */}
        {minutes.poinKunci && minutes.poinKunci.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Poin-Poin Intisari & Sorotan Utama
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {minutes.poinKunci.map((poin, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-indigo-50/40 border border-indigo-100/70 text-xs text-slate-800"
                >
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed font-medium">{poin}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Rincian Pembahasan per Agenda (Jika ada) */}
      {minutes.pembahasanAgenda && minutes.pembahasanAgenda.length > 0 && (
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
            <ListOrdered className="w-5 h-5 text-indigo-700" />
            <h3 className="text-base font-bold text-slate-900">
              Rincian Pembahasan per Agenda Rapat
            </h3>
          </div>

          <div className="space-y-4">
            {minutes.pembahasanAgenda.map((agenda, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-800 text-white">
                      Agenda #{agenda.nomor || idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      {agenda.judulAgenda}
                    </h4>
                  </div>
                  {agenda.pembicara && (
                    <span className="text-xs text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                      Pembicara: <strong>{agenda.pembicara}</strong>
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                  {agenda.ringkasanPembahasan}
                </p>

                {agenda.tanggapanPeserta && agenda.tanggapanPeserta.length > 0 && (
                  <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-600">
                    <span className="font-semibold text-slate-700 block mb-1">
                      Catatan Masukan / Diskusi Peserta:
                    </span>
                    <ul className="list-disc list-inside space-y-1 pl-1 text-slate-600">
                      {agenda.tanggapanPeserta.map((tanggapan, tIdx) => (
                        <li key={tIdx}>{tanggapan}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Catatan Khusus & Evaluasi */}
      {minutes.catatanKhusus && (
        <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-5 text-xs sm:text-sm text-amber-900">
          <h4 className="font-bold text-amber-950 uppercase tracking-wider text-xs mb-1.5 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-amber-700" />
            Catatan Khusus & Tindak Lanjut Rapat Berikutnya
          </h4>
          <p className="leading-relaxed">{minutes.catatanKhusus}</p>
        </div>
      )}
    </div>
  );
};
