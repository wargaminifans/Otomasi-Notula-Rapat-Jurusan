import React, { useState, FormEvent } from 'react';
import {
  Gavel,
  CheckCircle,
  Clock,
  AlertTriangle,
  Info,
  Plus,
  Trash2,
  Filter,
  Layers,
  Sparkles,
} from 'lucide-react';
import { DecisionItem, MeetingMinutesData } from '../types';

interface DecisionsViewProps {
  minutes: MeetingMinutesData;
  onUpdateMinutes: (updated: MeetingMinutesData) => void;
}

export const DecisionsView = ({ minutes, onUpdateMinutes }: DecisionsViewProps) => {
  const [filterStatus, setFilterStatus] = useState<string>('Semua');
  const [showAddForm, setShowAddForm] = useState(false);

  // New decision state
  const [newTopic, setNewTopic] = useState('');
  const [newDecision, setNewDecision] = useState('');
  const [newRationale, setNewRationale] = useState('');
  const [newStatus, setNewStatus] = useState<DecisionItem['status']>('Disetujui');
  const [newCategory, setNewCategory] = useState('Kurikulum & Akademik');

  const decisions = minutes.keputusanUtama || [];

  const filteredDecisions = decisions.filter((item) => {
    if (filterStatus === 'Semua') return true;
    return item.status === filterStatus;
  });

  const getStatusBadge = (status: DecisionItem['status']) => {
    switch (status) {
      case 'Disetujui':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            Disetujui Pleno
          </span>
        );
      case 'Ditunda':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            Ditunda
          </span>
        );
      case 'Perlu Tindak Lanjut':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200">
            <AlertTriangle className="w-3.5 h-3.5 text-sky-600" />
            Perlu Tindak Lanjut
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
            <Info className="w-3.5 h-3.5 text-slate-600" />
            Informasi
          </span>
        );
    }
  };

  const handleAddDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim() || !newDecision.trim()) return;

    const newItem: DecisionItem = {
      id: 'dec-' + Date.now(),
      topik: newTopic,
      keputusan: newDecision,
      dasarPertimbangan: newRationale || undefined,
      status: newStatus,
      kategori: newCategory,
    };

    onUpdateMinutes({
      ...minutes,
      keputusanUtama: [...decisions, newItem],
    });

    setNewTopic('');
    setNewDecision('');
    setNewRationale('');
    setShowAddForm(false);
  };

  const handleDeleteDecision = (id: string) => {
    onUpdateMinutes({
      ...minutes,
      keputusanUtama: decisions.filter((d) => d.id !== id),
    });
  };

  const statusCounts = {
    Semua: decisions.length,
    Disetujui: decisions.filter((d) => d.status === 'Disetujui').length,
    'Perlu Tindak Lanjut': decisions.filter((d) => d.status === 'Perlu Tindak Lanjut').length,
    Ditunda: decisions.filter((d) => d.status === 'Ditunda').length,
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-base shadow-xs">
            2
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Poin Keputusan Utama Rapat
            </h3>
            <p className="text-xs text-slate-500">
              Ketetapan mutlak dan konsensus rapat jurusan yang mengikat seluruh sivitas akademik
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Butir Keputusan</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-2">
          <Filter className="w-3.5 h-3.5" />
          Filter Status:
        </span>
        {(['Semua', 'Disetujui', 'Perlu Tindak Lanjut', 'Ditunda'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterStatus === st
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>{st}</span>
            <span className="ml-1.5 text-[10px] opacity-75">
              ({statusCounts[st as keyof typeof statusCounts] || 0})
            </span>
          </button>
        ))}
      </div>

      {/* Add New Decision Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddDecision}
          className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-5 space-y-4 shadow-xs"
        >
          <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-700" />
            Tambah Keputusan Baru
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Topik / Agenda Pembahasan
              </label>
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="cth. Pengesahan Mata Kuliah AI Engineering"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-emerald-500 bg-white"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as DecisionItem['status'])}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-emerald-500 bg-white"
                >
                  <option value="Disetujui">Disetujui</option>
                  <option value="Perlu Tindak Lanjut">Perlu Tindak Lanjut</option>
                  <option value="Ditunda">Ditunda</option>
                  <option value="Informasi">Informasi</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Kurikulum / Sarpras"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-emerald-500 bg-white"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Rumusan Keputusan Final
              </label>
              <textarea
                value={newDecision}
                onChange={(e) => setNewDecision(e.target.value)}
                placeholder="Tuliskan rumusan kalimat keputusan resmi yang disepakati..."
                rows={2}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-emerald-500 bg-white"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Dasar Pertimbangan / Alasan (Opsional)
              </label>
              <input
                type="text"
                value={newRationale}
                onChange={(e) => setNewRationale(e.target.value)}
                placeholder="cth. Menjawab kebutuhan kompetensi lulusan bidang kecerdasan artifisial dan akreditasi ASIIN"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-emerald-500 bg-white"
              />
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
              className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg"
            >
              Simpan Keputusan
            </button>
          </div>
        </form>
      )}

      {/* Decisions List Cards */}
      <div className="space-y-4">
        {filteredDecisions.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-slate-400 text-sm">
            Tidak ada butir keputusan dengan status &quot;{filterStatus}&quot;.
          </div>
        ) : (
          filteredDecisions.map((item, idx) => (
            <div
              key={item.id || idx}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs hover:border-slate-300 transition-all space-y-3 relative group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center text-xs font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {item.topik}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {item.kategori && (
                    <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                      {item.kategori}
                    </span>
                  )}
                  {getStatusBadge(item.status)}
                  <button
                    type="button"
                    onClick={() => handleDeleteDecision(item.id)}
                    className="text-slate-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                    title="Hapus butir keputusan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Decision Statement */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-900 font-medium leading-relaxed font-serif">
                {item.keputusan}
              </div>

              {/* Rationale / Dasar pertimbangan */}
              {item.dasarPertimbangan && (
                <div className="text-xs text-slate-600 flex items-start gap-1.5 pt-1">
                  <strong className="text-slate-700 shrink-0">Dasar Pertimbangan:</strong>
                  <span className="text-slate-600">{item.dasarPertimbangan}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
