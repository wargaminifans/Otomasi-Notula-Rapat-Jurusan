import { useState } from 'react';
import {
  X,
  History,
  Calendar,
  Trash2,
  ChevronRight,
  FileText,
  Search,
  BookOpen,
} from 'lucide-react';
import { MeetingMinutesData } from '../types';

interface MeetingHistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  historyList: MeetingMinutesData[];
  onSelectMeeting: (minutes: MeetingMinutesData) => void;
  onDeleteMeeting: (id: string) => void;
  currentId?: string;
}

export const MeetingHistorySidebar = ({
  isOpen,
  onClose,
  historyList,
  onSelectMeeting,
  onDeleteMeeting,
  currentId,
}: MeetingHistorySidebarProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filtered = historyList.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.judulRapat.toLowerCase().includes(q) ||
      item.jurusan.toLowerCase().includes(q) ||
      item.tanggal.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-700" />
            <h3 className="text-base font-bold text-slate-900">
              Arsip & Riwayat Notula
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

        {/* Search */}
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan judul atau jurusan..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 bg-slate-50"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs space-y-2">
              <FileText className="w-8 h-8 mx-auto text-slate-300" />
              <p>Belum ada riwayat notula tersimpan.</p>
            </div>
          ) : (
            filtered.map((item) => {
              const isSelected = item.id === currentId;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectMeeting(item);
                    onClose();
                  }}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all space-y-2 group ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-2">
                      {item.judulRapat}
                    </h4>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteMeeting(item.id);
                      }}
                      className="text-slate-300 hover:text-red-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Hapus dari riwayat"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span className="font-medium text-slate-700 truncate max-w-[150px]">
                      {item.jurusan}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {item.tanggal}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1 border-t border-slate-100 text-[10px] text-slate-500">
                    <span>{item.keputusanUtama?.length || 0} Keputusan</span>
                    <span>•</span>
                    <span>{item.actionItems?.length || 0} Action Items</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
