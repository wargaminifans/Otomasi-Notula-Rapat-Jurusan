import React, { useState, FormEvent } from 'react';
import {
  CheckSquare,
  Square,
  Clock,
  User,
  AlertCircle,
  Plus,
  Trash2,
  Filter,
  Share2,
  Copy,
  Check,
  CheckCircle2,
  Calendar,
  AlertTriangle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ActionItem, MeetingMinutesData } from '../types';

interface ActionItemsViewProps {
  minutes: MeetingMinutesData;
  onUpdateMinutes: (updated: MeetingMinutesData) => void;
  onShowToast: (msg: string) => void;
}

export const ActionItemsView = ({
  minutes,
  onUpdateMinutes,
  onShowToast,
}: ActionItemsViewProps) => {
  const [filterPic, setFilterPic] = useState<string>('Semua');
  const [filterPriority, setFilterPriority] = useState<string>('Semua');
  const [showAddForm, setShowAddForm] = useState(false);
  const [copiedWA, setCopiedWA] = useState(false);

  // New action item state
  const [newTask, setNewTask] = useState('');
  const [newPic, setNewPic] = useState('');
  const [newDeadline, setNewDeadline] = useState('');
  const [newPriority, setNewPriority] = useState<ActionItem['prioritas']>('Tinggi');
  const [newNotes, setNewNotes] = useState('');

  const actionItems = minutes.actionItems || [];

  // Unique PICs for filtering
  const allPics = Array.from(new Set(actionItems.map((a) => a.penanggungJawab))).filter(Boolean);

  const filteredItems = actionItems.filter((item) => {
    const matchPic = filterPic === 'Semua' || item.penanggungJawab === filterPic;
    const matchPriority = filterPriority === 'Semua' || item.prioritas === filterPriority;
    return matchPic && matchPriority;
  });

  const toggleItemStatus = (id: string) => {
    const updated = actionItems.map((item) => {
      if (item.id === id) {
        const nextStatus =
          item.status === 'Selesai'
            ? 'Belum Selesai'
            : item.status === 'Dalam Proses'
            ? 'Selesai'
            : 'Dalam Proses';

        if (nextStatus === 'Selesai') {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
          });
        }
        return { ...item, status: nextStatus as ActionItem['status'] };
      }
      return item;
    });

    onUpdateMinutes({
      ...minutes,
      actionItems: updated,
    });
  };

  const handleDeleteItem = (id: string) => {
    onUpdateMinutes({
      ...minutes,
      actionItems: actionItems.filter((a) => a.id !== id),
    });
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || !newPic.trim() || !newDeadline.trim()) return;

    const newItem: ActionItem = {
      id: 'act-' + Date.now(),
      tugas: newTask,
      penanggungJawab: newPic,
      batasWaktu: newDeadline,
      prioritas: newPriority,
      status: 'Belum Selesai',
      catatanTambahan: newNotes || undefined,
    };

    onUpdateMinutes({
      ...minutes,
      actionItems: [...actionItems, newItem],
    });

    setNewTask('');
    setNewPic('');
    setNewDeadline('');
    setNewNotes('');
    setShowAddForm(false);
    onShowToast('Action item baru berhasil ditambahkan');
  };

  // Generate WhatsApp summary for quick broadcast
  const handleCopyWhatsApp = () => {
    const waText = `📌 *ACTION ITEMS & PENUGASAN RAPAT JURUSAN*\n` +
      `*${minutes.judulRapat}*\n` +
      `Jurusan: ${minutes.jurusan} (${minutes.fakultas})\n` +
      `Tanggal: ${minutes.tanggal}\n\n` +
      `Berikut daftar tindak lanjut dan penanggung jawab (PIC):\n\n` +
      actionItems
        .map(
          (item, idx) =>
            `${idx + 1}. *[${item.prioritas.toUpperCase()}]* ${item.tugas}\n` +
            `   👤 *PIC:* ${item.penanggungJawab}\n` +
            `   📅 *Deadline:* ${item.batasWaktu}\n` +
            `   📊 *Status:* ${item.status}\n`
        )
        .join('\n') +
      `\n_Mohon Bapak/Ibu PIC menindaklanjuti tugas masing-masing. Terima kasih._`;

    navigator.clipboard.writeText(waText);
    setCopiedWA(true);
    onShowToast('Teks penugasan WhatsApp berhasil disalin ke clipboard');
    setTimeout(() => setCopiedWA(false), 2500);
  };

  const completedCount = actionItems.filter((a) => a.status === 'Selesai').length;
  const progressPercent = actionItems.length > 0 ? Math.round((completedCount / actionItems.length) * 100) : 0;

  const getPriorityBadge = (p: ActionItem['prioritas']) => {
    switch (p) {
      case 'Tinggi':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertTriangle className="w-3 h-3 text-rose-600" />
            Tinggi
          </span>
        );
      case 'Sedang':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Sedang
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Rendah
          </span>
        );
    }
  };

  const getStatusBadge = (s: ActionItem['status']) => {
    switch (s) {
      case 'Selesai':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
            <CheckCircle2 className="w-3 h-3" />
            Selesai
          </span>
        );
      case 'Dalam Proses':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800">
            <Clock className="w-3 h-3" />
            Dalam Proses
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700">
            Belum Selesai
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Progress Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold text-base shadow-xs">
              3
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Daftar Action Items & Penanggung Jawab (PIC)
              </h3>
              <p className="text-xs text-slate-500">
                Matriks penugasan operasional hasil rapat lengkap dengan PIC, deadline, dan prioritas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors"
              title="Salin format ringkas untuk WhatsApp Grup Dosen"
            >
              {copiedWA ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-emerald-600" />}
              <span>{copiedWA ? 'Tersalin!' : 'Salin untuk WA Grup'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddForm(!showAddForm)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Tugas</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <span>
              Kemajuan Tindak Lanjut:{' '}
              <strong className="text-slate-900 font-bold">
                {completedCount} dari {actionItems.length} Selesai ({progressPercent}%)
              </strong>
            </span>
          </div>
          <div className="w-full sm:w-64 bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" />
            Filter PIC:
          </span>
          <button
            type="button"
            onClick={() => setFilterPic('Semua')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              filterPic === 'Semua'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Semua PIC ({actionItems.length})
          </button>
          {allPics.map((pic) => (
            <button
              key={pic}
              type="button"
              onClick={() => setFilterPic(pic)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold truncate max-w-[160px] transition-all ${
                filterPic === pic
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {pic}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Prioritas:</span>
          {(['Semua', 'Tinggi', 'Sedang', 'Rendah'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFilterPriority(p)}
              className={`px-2 py-0.5 rounded text-xs font-medium ${
                filterPriority === p ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Add New Action Item Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddItem}
          className="bg-indigo-50/50 border border-indigo-200 rounded-2xl p-5 space-y-4 shadow-xs"
        >
          <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-700" />
            Tambah Action Item Baru
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Uraian Tugas / Tindak Lanjut Spesifik
              </label>
              <textarea
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="cth. Finalisasi berkas proposal pengadaan server GPU Lab Komputasi Cerdas ke Dekanat"
                rows={2}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-indigo-500 bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Penanggung Jawab (PIC / Dosen / Unit)
              </label>
              <input
                type="text"
                value={newPic}
                onChange={(e) => setNewPic(e.target.value)}
                placeholder="cth. Pak Budi & Bu Dewi"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-indigo-500 bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Batas Waktu (Deadline)
              </label>
              <input
                type="text"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                placeholder="cth. 29 Agustus 2026"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-indigo-500 bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Skala Prioritas
              </label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as ActionItem['prioritas'])}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-indigo-500 bg-white"
              >
                <option value="Tinggi">Tinggi</option>
                <option value="Sedang">Sedang</option>
                <option value="Rendah">Rendah</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg"
            >
              Simpan Tugas
            </button>
          </div>
        </form>
      )}

      {/* Action Items List Table / Cards */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-slate-400 text-sm">
            Tidak ada action item yang cocok dengan filter yang dipilih.
          </div>
        ) : (
          filteredItems.map((item, idx) => {
            const isDone = item.status === 'Selesai';
            return (
              <div
                key={item.id || idx}
                className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group ${
                  isDone
                    ? 'border-slate-200 bg-slate-50/70 opacity-80'
                    : 'border-slate-200/90 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-start gap-3 flex-1">
                  {/* Status Toggle Button */}
                  <button
                    type="button"
                    onClick={() => toggleItemStatus(item.id)}
                    className="mt-0.5 text-indigo-600 hover:text-indigo-800 transition-transform active:scale-95 shrink-0"
                    title="Klik untuk mengubah status (Belum Selesai / Dalam Proses / Selesai)"
                  >
                    {isDone ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 hover:text-indigo-600" />
                    )}
                  </button>

                  <div className="space-y-1.5 flex-1">
                    <p
                      className={`text-sm font-semibold leading-snug ${
                        isDone ? 'line-through text-slate-500' : 'text-slate-900'
                      }`}
                    >
                      {item.tugas}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {/* PIC Badge */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-100">
                        <User className="w-3 h-3 text-indigo-600" />
                        <span>PIC: {item.penanggungJawab}</span>
                      </span>

                      {/* Deadline Badge */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span>Tenggat: {item.batasWaktu}</span>
                      </span>

                      {/* Priority Badge */}
                      {getPriorityBadge(item.prioritas)}

                      {/* Status interactive badge */}
                      <button
                        type="button"
                        onClick={() => toggleItemStatus(item.id)}
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                      >
                        {getStatusBadge(item.status)}
                      </button>
                    </div>

                    {item.catatanTambahan && (
                      <p className="text-[11px] text-slate-500 italic pt-0.5">
                        Catatan: {item.catatanTambahan}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => handleDeleteItem(item.id)}
                    className="text-slate-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity p-1.5"
                    title="Hapus tugas ini"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
