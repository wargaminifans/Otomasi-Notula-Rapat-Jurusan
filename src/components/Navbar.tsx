import { FileText, History, Sparkles, Plus, GraduationCap } from 'lucide-react';

interface NavbarProps {
  onNewMeeting: () => void;
  onOpenHistory: () => void;
  hasActiveMinutes: boolean;
  historyCount: number;
}

export const Navbar = ({
  onNewMeeting,
  onOpenHistory,
  hasActiveMinutes,
  historyCount,
}: NavbarProps) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 flex items-center justify-center text-white shadow-md shadow-indigo-900/10">
              <GraduationCap className="w-6 h-6 text-indigo-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  Notula Rapat Jurusan
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                  <Sparkles className="w-3 h-3 text-indigo-600" />
                  Gemini 2.5 Flash
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Otomatisasi Berita Acara, Keputusan & Action Items Akademik
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenHistory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors"
              title="Riwayat Notula Rapat"
            >
              <History className="w-4 h-4 text-slate-500" />
              <span>Arsip Notula</span>
              {historyCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-indigo-600 text-white">
                  {historyCount}
                </span>
              )}
            </button>

            {hasActiveMinutes && (
              <button
                onClick={onNewMeeting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg shadow-xs transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Buat Notula Baru</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
