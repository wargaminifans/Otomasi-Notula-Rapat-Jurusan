import React, { useState, useRef, useEffect, ChangeEvent, DragEvent, FormEvent } from 'react';
import {
  Upload,
  Mic,
  Square,
  Play,
  Pause,
  FileAudio,
  FileText,
  Sparkles,
  RefreshCw,
  Clock,
  MapPin,
  User,
  Users,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  BookOpen,
  Settings2,
  Trash2,
} from 'lucide-react';
import { SAMPLE_TRANSCRIPTS, SampleTranscript } from '../data/sampleTranscripts';
import { MeetingFormMetadata, MeetingMinutesData } from '../types';

interface MeetingInputFormProps {
  onProcessSuccess: (minutes: MeetingMinutesData) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const MeetingInputForm = ({
  onProcessSuccess,
  isLoading,
  setIsLoading,
}: MeetingInputFormProps) => {
  const [inputTab, setInputTab] = useState<'transcript' | 'audio'>('transcript');
  const [rawTranscript, setRawTranscript] = useState<string>('');
  
  // Audio state
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  
  // Audio Recording State
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingDuration, setRecordingDuration] = useState<number>(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<number | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Metadata
  const [metadata, setMetadata] = useState<MeetingFormMetadata>({
    judulRapat: 'Rapat Pleno Jurusan: Evaluasi Kurikulum OBE & BKD Dosen',
    jurusan: 'Teknik Informatika',
    fakultas: 'Fakultas Ilmu Komputer',
    universitas: 'Universitas Indonesia Mandiri',
    tanggal: new Date().toISOString().split('T')[0],
    waktu: '09:00 - 11:30 WIB',
    tempat: 'Ruang Sidang Jurusan Lt. 3 / Zoom Hybrid',
    pemimpinRapat: 'Dr. Eng. Hendra Wijaya, S.T., M.T. (Ketua Jurusan)',
    notulis: 'Sarah Anindya, S.Kom., M.Cs. (Sekretaris Jurusan)',
    pesertaStr: 'Prof. Suryanto, Dr. Rian Pratama, Bu Dewi (Koordinator AI), Pak Budi (Kepala Lab), Pak Denny, Bu Nurul, Seluruh Dosen Jurusan',
    gayaBahasa: 'formal',
  });

  const [showAdvancedMeta, setShowAdvancedMeta] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
      if (recordingTimerRef.current) {
        window.clearInterval(recordingTimerRef.current);
      }
    };
  }, [audioUrl]);

  // Load sample transcript
  const handleLoadSample = (sample: SampleTranscript) => {
    setRawTranscript(sample.transcript);
    setMetadata((prev) => ({
      ...prev,
      judulRapat: sample.title,
      jurusan: sample.department,
      fakultas: sample.faculty,
      universitas: sample.university,
      tanggal: sample.date,
      pemimpinRapat: sample.leader,
      notulis: sample.notary,
    }));
    setInputTab('transcript');
    setErrorMsg(null);
  };

  // Audio file picker
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 45 * 1024 * 1024) {
        setErrorMsg('Ukuran berkas audio melebihi batas 45 MB.');
        return;
      }
      setAudioFile(file);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudioUrl(URL.createObjectURL(file));
      setErrorMsg(null);
    }
  };

  // Dropzone drag & drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      if (file.size > 45 * 1024 * 1024) {
        setErrorMsg('Ukuran berkas audio melebihi batas 45 MB.');
        return;
      }
      setAudioFile(file);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudioUrl(URL.createObjectURL(file));
      setErrorMsg(null);
    } else {
      setErrorMsg('Harap unggah berkas dengan format audio yang valid (MP3, WAV, M4A, OGG, WebM).');
    }
  };

  // Live recording handlers
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const recordedFile = new File([audioBlob], `rekaman-rapat-${Date.now()}.webm`, {
          type: 'audio/webm',
        });
        setAudioFile(recordedFile);
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(audioBlob));
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(200);
      setIsRecording(true);
      setRecordingDuration(0);
      setErrorMsg(null);

      recordingTimerRef.current = window.setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } catch (err: any) {
      setErrorMsg('Gagal mengakses mikrofon. Pastikan izin mikrofon telah diberikan.');
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingTimerRef.current) {
        window.clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    }
  };

  const formatSeconds = (totalSec: number) => {
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const removeAudioFile = () => {
    setAudioFile(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setIsPlayingAudio(false);
  };

  // Toggle Audio Playback
  const togglePlayAudio = () => {
    if (!audioPlayerRef.current) return;
    if (isPlayingAudio) {
      audioPlayerRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioPlayerRef.current.play();
      setIsPlayingAudio(true);
    }
  };

  // Process submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (inputTab === 'transcript' && !rawTranscript.trim()) {
      setErrorMsg('Harap masukkan atau tempelkan transkrip kasar rapat terlebih dahulu.');
      return;
    }

    if (inputTab === 'audio' && !audioFile) {
      setErrorMsg('Harap pilih atau rekam berkas audio rapat terlebih dahulu.');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Mempersiapkan data dan metadata rapat jurusan...');

    try {
      const formData = new FormData();
      formData.append('judulRapat', metadata.judulRapat);
      formData.append('jurusan', metadata.jurusan);
      formData.append('fakultas', metadata.fakultas);
      formData.append('universitas', metadata.universitas);
      formData.append('tanggal', metadata.tanggal);
      formData.append('waktu', metadata.waktu);
      formData.append('tempat', metadata.tempat);
      formData.append('pemimpinRapat', metadata.pemimpinRapat);
      formData.append('notulis', metadata.notulis);
      formData.append('peserta', metadata.pesertaStr);
      formData.append('gayaBahasa', metadata.gayaBahasa);

      if (inputTab === 'audio' && audioFile) {
        formData.append('audioFile', audioFile);
        setLoadingStep('Mengunggah rekaman suara ke backend...');
      } else {
        formData.append('rawTranscript', rawTranscript);
        setLoadingStep('Menghubungkan ke Gemini 2.5 Flash...');
      }

      // Step messages
      const stepTimer1 = setTimeout(() => {
        setLoadingStep('Gemini 2.5 Flash sedang menganalisis substansi diskusi rapat...');
      }, 2500);

      const stepTimer2 = setTimeout(() => {
        setLoadingStep('Mengkristalisasi Ringkasan Eksekutif, Keputusan Utama, dan Action Items...');
      }, 5500);

      const response = await fetch('/api/process-meeting', {
        method: 'POST',
        body: formData,
      });

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error || 'Gagal memproses notula rapat');
      }

      setLoadingStep('Berhasil! Menyajikan dokumen notula terstruktur...');
      setTimeout(() => {
        onProcessSuccess(resData.data);
      }, 400);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Terjadi kesalahan saat memproses data rapat.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Intro Academic Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>AI Automated Academic Meeting Minutes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
            Generator Notula & Berita Acara Rapat Jurusan
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Unggah rekaman audio rapat pleno/koordinasi atau tempel transkrip kasar. Didukung model{' '}
            <strong className="text-indigo-200 font-semibold">Gemini 2.5 Flash</strong> dengan jendela konteks audio/teks panjang untuk mengekstraksi secara otomatis{' '}
            <span className="text-amber-300 font-medium">(1) Ringkasan Eksekutif</span>,{' '}
            <span className="text-emerald-300 font-medium">(2) Poin Keputusan Utama</span>, dan{' '}
            <span className="text-sky-300 font-medium">(3) Action Items lengkap dengan PIC</span>.
          </p>

          {/* Quick sample chips */}
          <div className="mt-5 pt-4 border-t border-slate-700/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5 mr-1">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              Coba Contoh Transkrip:
            </span>
            {SAMPLE_TRANSCRIPTS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleLoadSample(sample)}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-200 border border-slate-700 transition-colors flex items-center gap-1"
              >
                <span>{sample.title.split(':')[0]}</span>
                <span className="text-[10px] text-slate-400">({sample.department})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Input Method Tabs */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setInputTab('transcript')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  inputTab === 'transcript'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Tempel Transkrip Kasar / Catatan</span>
              </button>
              <button
                type="button"
                onClick={() => setInputTab('audio')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  inputTab === 'audio'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <FileAudio className="w-4 h-4" />
                <span>Unggah Rekaman Suara / Audio</span>
              </button>
            </div>
            <span className="text-xs text-slate-400 hidden md:block">
              {inputTab === 'transcript' ? 'Mendukung teks panjang' : 'Mendukung format MP3, WAV, M4A, OGG'}
            </span>
          </div>

          {/* TAB 1: Transkrip Teks */}
          {inputTab === 'transcript' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Teks Transkrip Kasar Rapat / Catatan Mentah
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">
                    {rawTranscript.trim().split(/\s+/).filter(Boolean).length} kata
                  </span>
                  {rawTranscript && (
                    <button
                      type="button"
                      onClick={() => setRawTranscript('')}
                      className="text-xs text-red-500 hover:text-red-700 font-medium"
                    >
                      Kosongkan
                    </button>
                  )}
                </div>
              </div>
              <textarea
                value={rawTranscript}
                onChange={(e) => setRawTranscript(e.target.value)}
                placeholder="Tempelkan hasil transkrip kasar dari Google Meet, Zoom, Whisper, rekaman HP, atau draf notulensi mentah di sini...

Contoh format:
[09:00] Ketua Jurusan membuka rapat membahas kurikulum baru dan pengadaan server Lab AI...
[09:15] Bu Dewi mengusulkan mata kuliah AI Engineering 3 SKS...
[09:30] Keputusan: Disetujui mata kuliah AI Engineering dan batas pengumpulan RPS 12 September..."
                rows={10}
                className="w-full p-4 text-sm rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 font-mono leading-relaxed placeholder:font-sans placeholder:text-slate-400 transition-all bg-slate-50/50"
              />
            </div>
          )}

          {/* TAB 2: Audio Upload & Live Recording */}
          {inputTab === 'audio' && (
            <div className="space-y-4">
              {!audioFile && !isRecording && (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-indigo-500 bg-slate-50/70 hover:bg-indigo-50/30 rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 group"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
                    <Upload className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Tarik & lepas berkas audio rapat di sini, atau{' '}
                      <span className="text-indigo-600 underline">pilih dari perangkat</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Mendukung MP3, WAV, M4A, AAC, OGG, WebM, FLAC (Maks. 45 MB)
                    </p>
                  </div>

                  <div className="mt-2 pt-3 border-t border-slate-200 w-full max-w-xs flex items-center justify-center gap-2">
                    <span className="text-xs text-slate-400">Atau gunakan perekam langsung:</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        startRecording();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 shadow-xs transition-colors"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>Rekam Langsung</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Active Recording State */}
              {isRecording && (
                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-600"></span>
                    </span>
                    <span className="text-sm font-bold text-rose-700 tracking-wide uppercase">
                      Sedang Merekam Suara Rapat...
                    </span>
                  </div>

                  <div className="text-3xl font-mono font-extrabold text-slate-800">
                    {formatSeconds(recordingDuration)}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-md transition-colors"
                    >
                      <Square className="w-4 h-4 fill-white" />
                      <span>Selesai & Gunakan Rekaman</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Audio File Preview */}
              {audioFile && !isRecording && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                      <FileAudio className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 truncate max-w-sm">
                        {audioFile.name}
                      </h4>
                      <p className="text-xs text-slate-500">
                        Ukuran: {(audioFile.size / (1024 * 1024)).toFixed(2)} MB • Tipe:{' '}
                        {audioFile.type || 'audio'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    {audioUrl && (
                      <>
                        <audio
                          ref={audioPlayerRef}
                          src={audioUrl}
                          onEnded={() => setIsPlayingAudio(false)}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={togglePlayAudio}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors"
                        >
                          {isPlayingAudio ? (
                            <>
                              <Pause className="w-3.5 h-3.5" />
                              <span>Jeda</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" />
                              <span>Putar Audio</span>
                            </>
                          )}
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={removeAudioFile}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 text-slate-700 hover:bg-red-100 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Academic Metadata Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Informasi & Konteks Rapat Jurusan
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAdvancedMeta(!showAdvancedMeta)}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>{showAdvancedMeta ? 'Sembunyikan Opsi Lanjutan' : 'Ubah Detail & Peserta'}</span>
              {showAdvancedMeta ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Core metadata fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul / Agenda Utama Rapat
              </label>
              <input
                type="text"
                value={metadata.judulRapat}
                onChange={(e) => setMetadata({ ...metadata, judulRapat: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium text-slate-900"
                placeholder="cth. Rapat Pleno Jurusan Teknik Informatika"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jurusan / Departemen
              </label>
              <input
                type="text"
                value={metadata.jurusan}
                onChange={(e) => setMetadata({ ...metadata, jurusan: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                placeholder="cth. Teknik Informatika"
                required
              />
            </div>
          </div>

          {/* Advanced / Collapsible metadata fields */}
          {showAdvancedMeta && (
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Fakultas & Universitas
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={metadata.fakultas}
                    onChange={(e) => setMetadata({ ...metadata, fakultas: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                    placeholder="Fakultas Ilmu Komputer"
                  />
                  <input
                    type="text"
                    value={metadata.universitas}
                    onChange={(e) => setMetadata({ ...metadata, universitas: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                    placeholder="Universitas"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Waktu & Tempat
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={metadata.tanggal}
                    onChange={(e) => setMetadata({ ...metadata, tanggal: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                  />
                  <input
                    type="text"
                    value={metadata.waktu}
                    onChange={(e) => setMetadata({ ...metadata, waktu: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                    placeholder="09:00 - 11:30 WIB"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pimpinan Rapat (Ketua Jurusan / Koordinator)
                </label>
                <input
                  type="text"
                  value={metadata.pemimpinRapat}
                  onChange={(e) => setMetadata({ ...metadata, pemimpinRapat: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                  placeholder="Dr. Hendra Wijaya"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notulis / Sekretaris Jurusan
                </label>
                <input
                  type="text"
                  value={metadata.notulis}
                  onChange={(e) => setMetadata({ ...metadata, notulis: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                  placeholder="Sarah Anindya, S.Kom."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Daftar Peserta Hadir (Dosen / Tendik)
                </label>
                <input
                  type="text"
                  value={metadata.pesertaStr}
                  onChange={(e) => setMetadata({ ...metadata, pesertaStr: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:border-indigo-500"
                  placeholder="Pisahkan dengan koma (cth. Prof. Suryanto, Dr. Rian, Bu Dewi, Pak Budi)"
                />
              </div>
            </div>
          )}
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-4 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{errorMsg}</div>
          </div>
        )}

        {/* Submit Button & Progress Indicator */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-base text-white shadow-lg transition-all flex items-center justify-center gap-3 ${
              isLoading
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 hover:from-indigo-800 hover:to-black hover:shadow-indigo-900/20 active:scale-[0.99]'
            }`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-white" />
                <span>{loadingStep || 'Sedang Memproses Notula Rapat...'}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Otomatisasi Notula dengan Gemini 2.5 Flash</span>
              </>
            )}
          </button>

          {isLoading && (
            <div className="mt-4 p-4 rounded-xl bg-indigo-50/80 border border-indigo-100 text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-indigo-900 text-xs font-semibold">
                <span className="inline-block w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
                <span>Proses Analisis Multimodal Gemini 2.5 Flash Sedang Berjalan</span>
              </div>
              <p className="text-xs text-indigo-700">{loadingStep}</p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
