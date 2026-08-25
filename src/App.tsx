import { useState, useEffect } from 'react';
import {
  FileText,
  Gavel,
  CheckSquare,
  FileCheck,
  Share2,
  Printer,
  ChevronLeft,
  Sparkles,
  Layers,
  GraduationCap,
  Calendar,
  Building2,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { MeetingInputForm } from './components/MeetingInputForm';
import { ExecutiveSummaryView } from './components/ExecutiveSummaryView';
import { DecisionsView } from './components/DecisionsView';
import { ActionItemsView } from './components/ActionItemsView';
import { FormalDocumentView } from './components/FormalDocumentView';
import { ExportModal } from './components/ExportModal';
import { MeetingHistorySidebar } from './components/MeetingHistorySidebar';
import { NotificationToast } from './components/NotificationToast';
import { MeetingMinutesData } from './types';

const STORAGE_KEY = 'notula_rapat_jurusan_history_v1';

export default function App() {
  const [activeMinutes, setActiveMinutes] = useState<MeetingMinutesData | null>(null);
  const [activeTab, setActiveTab] = useState<'summary' | 'decisions' | 'actions' | 'formal'>('summary');
  const [historyList, setHistoryList] = useState<MeetingMinutesData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setHistoryList(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to load history from localStorage', e);
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (newMinutes: MeetingMinutesData) => {
    setHistoryList((prev) => {
      const existingIdx = prev.findIndex((m) => m.id === newMinutes.id);
      let updated: MeetingMinutesData[];
      if (existingIdx >= 0) {
        updated = [...prev];
        updated[existingIdx] = newMinutes;
      } else {
        updated = [newMinutes, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 30)));
      } catch (e) {
        console.warn('Failed to save to localStorage', e);
      }
      return updated;
    });
  };

  const handleProcessSuccess = (minutes: MeetingMinutesData) => {
    setActiveMinutes(minutes);
    setActiveTab('summary');
    saveToHistory(minutes);
    showToast('Notula rapat berhasil disusun oleh Gemini 2.5 Flash!');
  };

  const handleUpdateMinutes = (updated: MeetingMinutesData) => {
    setActiveMinutes(updated);
    saveToHistory(updated);
  };

  const handleDeleteHistory = (id: string) => {
    const updated = historyList.filter((h) => h.id !== id);
    setHistoryList(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }
    if (activeMinutes?.id === id) {
      setActiveMinutes(null);
    }
    showToast('Notula dihapus dari arsip');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        onNewMeeting={() => setActiveMinutes(null)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        hasActiveMinutes={!!activeMinutes}
        historyCount={historyList.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {!activeMinutes ? (
          /* Input / Generation Form View */
          <MeetingInputForm
            onProcessSuccess={handleProcessSuccess}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        ) : (
          /* Active Meeting Minutes View */
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Back & Quick Action Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveMinutes(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kembali / Buat Baru</span>
                </button>
                <div className="h-4 w-px bg-slate-200 hidden sm:block" />
                <span className="text-xs text-slate-500 hidden sm:inline-block">
                  Sumber:{' '}
                  <strong className="text-slate-800">
                    {activeMinutes.inputType === 'audio' ? 'Rekaman Audio' : 'Transkrip Teks'}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsExportOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 rounded-xl shadow-xs transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Ekspor & Bagikan</span>
                </button>
              </div>
            </div>

            {/* Navigation Tabs corresponding directly to user requirements */}
            <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-xs flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('summary')}
                className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'summary'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>(1) Ringkasan Eksekutif</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('decisions')}
                className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'decisions'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Gavel className="w-4 h-4" />
                <span>(2) Poin Keputusan ({activeMinutes.keputusanUtama?.length || 0})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('actions')}
                className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'actions'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
                <span>(3) Action Items & PIC ({activeMinutes.actionItems?.length || 0})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('formal')}
                className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'formal'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <FileCheck className="w-4 h-4" />
                <span>(4) Berita Acara Resmi</span>
              </button>
            </div>

            {/* Tab Views */}
            {activeTab === 'summary' && (
              <ExecutiveSummaryView
                minutes={activeMinutes}
                onUpdateMinutes={handleUpdateMinutes}
              />
            )}

            {activeTab === 'decisions' && (
              <DecisionsView
                minutes={activeMinutes}
                onUpdateMinutes={handleUpdateMinutes}
              />
            )}

            {activeTab === 'actions' && (
              <ActionItemsView
                minutes={activeMinutes}
                onUpdateMinutes={handleUpdateMinutes}
                onShowToast={showToast}
              />
            )}

            {activeTab === 'formal' && (
              <FormalDocumentView
                minutes={activeMinutes}
                onOpenExport={() => setIsExportOpen(true)}
              />
            )}
          </div>
        )}
      </main>

      {/* Export Modal */}
      {activeMinutes && (
        <ExportModal
          minutes={activeMinutes}
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          onShowToast={showToast}
        />
      )}

      {/* History Sidebar */}
      <MeetingHistorySidebar
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        historyList={historyList}
        onSelectMeeting={(min) => {
          setActiveMinutes(min);
          setActiveTab('summary');
        }}
        onDeleteMeeting={handleDeleteHistory}
        currentId={activeMinutes?.id}
      />

      {/* Toast notifications */}
      <NotificationToast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <GraduationCap className="w-4 h-4 text-indigo-700" />
            <span>Sistem Otomasi Notula Rapat Akademik Jurusan</span>
          </div>
          <div>
            Didukung oleh <strong>Gemini 2.5 Flash Multimodal API</strong> • AI Studio
          </div>
        </div>
      </footer>
    </div>
  );
}
