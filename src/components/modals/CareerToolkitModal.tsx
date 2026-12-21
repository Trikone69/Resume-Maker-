import React, { useState, useEffect } from 'react';
import { ResumeData, ATSCheckResult } from '../../types/resume';
import {
  CoverLetterTone,
  generateCoverLetter,
  generateInterviewQuestions,
  generateResumeRoast,
  computeResumeStats
} from '../../utils/careerToolkit';
import {
  X,
  Mail,
  MessageSquare,
  Flame,
  Copy,
  Check,
  Download,
  Printer,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Zap
} from 'lucide-react';

export type ToolkitTab = 'cover-letter' | 'interview' | 'roast';

interface Props {
  isOpen: boolean;
  initialTab?: ToolkitTab;
  onClose: () => void;
  data: ResumeData;
  atsResult: ATSCheckResult;
  jobDescription: string;
}

export const CareerToolkitModal: React.FC<Props> = ({
  isOpen,
  initialTab = 'cover-letter',
  onClose,
  data,
  atsResult,
  jobDescription
}) => {
  const [activeTab, setActiveTab] = useState<ToolkitTab>(initialTab);
  const [company, setCompany] = useState('');
  const [targetRole, setTargetRole] = useState(data.personalInfo.jobTitle || '');
  const [hiringManager, setHiringManager] = useState('');
  const [tone, setTone] = useState<CoverLetterTone>('confident');
  const [letterDraft, setLetterDraft] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (!targetRole && data.personalInfo.jobTitle) {
        setTargetRole(data.personalInfo.jobTitle);
      }
    }
  }, [isOpen, initialTab, data.personalInfo.jobTitle]);

  useEffect(() => {
    if (isOpen && activeTab === 'cover-letter' && !letterDraft) {
      setLetterDraft(
        generateCoverLetter(data, { company, targetRole, hiringManager, tone, jobDescription })
      );
    }
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  const stats = computeResumeStats(data);
  const questions = generateInterviewQuestions(data, targetRole);
  const roastItems = generateResumeRoast(data, atsResult);

  const regenerateLetter = (nextTone?: CoverLetterTone) => {
    const chosenTone = nextTone || tone;
    if (nextTone) setTone(nextTone);
    setLetterDraft(
      generateCoverLetter(data, {
        company,
        targetRole,
        hiringManager,
        tone: chosenTone,
        jobDescription
      })
    );
  };

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const downloadLetterTxt = () => {
    const blob = new Blob([letterDraft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(data.personalInfo.fullName || 'AuraCV').replace(/\s+/g, '_')}_Cover_Letter.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const printCoverLetter = () => {
    const win = window.open('', '_blank', 'width=800,height=900');
    if (!win) return;
    const escaped = letterDraft
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    win.document.write(
      `<!doctype html><html><head><title>Cover Letter</title><style>body{font-family:Inter,system-ui,sans-serif;color:#0f172a;background:#fff;margin:0;padding:48px 56px;line-height:1.65;font-size:13.5px;white-space:pre-wrap;}@page{margin:16mm;}</style></head><body>${escaped}</body></html>`
    );
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-black border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-purple-500 to-lime-400 flex items-center justify-center text-black shadow">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-white">AuraCV Power Toolkit</h2>
              <p className="text-[11px] text-zinc-400">
                Instant Cover Letter • Tailored Interview Coach • Gen-Z Vibe Roast
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Power Toolkit"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-zinc-800 bg-zinc-950 px-4 sm:px-6 overflow-x-auto">
          {[
            { id: 'cover-letter' as ToolkitTab, label: 'Cover Letter Generator', icon: <Mail className="w-3.5 h-3.5" /> },
            { id: 'interview' as ToolkitTab, label: 'Interview Prep Coach', icon: <MessageSquare className="w-3.5 h-3.5" /> },
            { id: 'roast' as ToolkitTab, label: 'Gen-Z Vibe Roast', icon: <Flame className="w-3.5 h-3.5 text-amber-400" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-3.5 text-xs font-semibold border-b-2 whitespace-nowrap flex items-center gap-1.5 transition ${
                activeTab === tab.id
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'cover-letter' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company (e.g. Stripe)"
                  className="px-3 py-2 text-xs bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="Target Role"
                  className="px-3 py-2 text-xs bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  value={hiringManager}
                  onChange={(e) => setHiringManager(e.target.value)}
                  placeholder="Hiring Manager (optional)"
                  className="px-3 py-2 text-xs bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {([
                    { id: 'confident', label: 'Confident' },
                    { id: 'startup', label: 'Startup / Chill' },
                    { id: 'executive', label: 'Executive' },
                    { id: 'academic', label: 'Academic' }
                  ] as { id: CoverLetterTone; label: string }[]).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => regenerateLetter(t.id)}
                      className={`px-3 py-1.5 text-[11px] font-bold rounded-lg border transition ${
                        tone === t.id
                          ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-transparent'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => regenerateLetter()}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-zinc-700 flex items-center gap-1.5 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Refresh Draft
                </button>
              </div>

              <textarea
                value={letterDraft}
                onChange={(e) => setLetterDraft(e.target.value)}
                rows={13}
                className="w-full p-4 text-xs leading-relaxed font-sans bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-cyan-400 resize-y"
              />

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => copyText(letterDraft, 'letter')}
                  className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  {copiedKey === 'letter' ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'letter' ? 'Copied!' : 'Copy Letter'}
                </button>
                <button
                  type="button"
                  onClick={downloadLetterTxt}
                  className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" /> Download .txt
                </button>
                <button
                  type="button"
                  onClick={printCoverLetter}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Printer className="w-3.5 h-3.5" /> Save White PDF
                </button>
              </div>
            </div>
          )}

          {activeTab === 'interview' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-zinc-400">
                  Generated live from your resume skills, projects, and experience. Practice out loud before your call!
                </p>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      questions.map((q, i) => `${i + 1}. [${q.category}] ${q.question}\n   Tip: ${q.tip}`).join('\n\n'),
                      'questions'
                    )
                  }
                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-zinc-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  {copiedKey === 'questions' ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'questions' ? 'Copied All!' : 'Copy Prep Sheet'}
                </button>
              </div>

              <div className="space-y-3">
                {questions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1.5"
                  >
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      {item.category}
                    </span>
                    <div className="text-sm font-bold text-white leading-snug">
                      {idx + 1}. {item.question}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      <span className="text-lime-400 font-semibold">Pro Tip:</span> {item.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'roast' && (
            <div className="space-y-4">
              {/* Quick Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Word Count', value: stats.wordCount, sub: stats.pageEstimate, color: 'text-cyan-300' },
                  { label: 'Skim Time', value: `~${stats.readTimeSeconds}s`, sub: 'Recruiter average', color: 'text-purple-300' },
                  { label: 'Impact Receipts', value: `${stats.metricRatio}%`, sub: `${stats.bulletCount} bullets`, color: 'text-lime-300' },
                  { label: 'ATS Score', value: `${atsResult.overallScore}/100`, sub: 'Live audit', color: 'text-amber-300' }
                ].map((card) => (
                  <div key={card.label} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                    <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">{card.label}</div>
                    <div className={`text-xl font-black mt-0.5 ${card.color}`}>{card.value}</div>
                    <div className="text-[10.5px] text-zinc-400">{card.sub}</div>
                  </div>
                ))}
              </div>

              {/* 1-Page Fit Bar */}
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-200 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-lime-400" /> 1-Page Fit Meter
                  </span>
                  <span className="text-zinc-400 font-mono text-[11px]">{stats.pageEstimate}</span>
                </div>
                <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                  <div
                    className={`h-full transition-all duration-300 ${
                      stats.wordCount > 620
                        ? 'bg-amber-400'
                        : stats.wordCount < 180
                        ? 'bg-rose-400'
                        : 'bg-gradient-to-r from-cyan-400 via-purple-500 to-lime-400'
                    }`}
                    style={{ width: `${stats.pageFillPercent}%` }}
                  />
                </div>
              </div>

              {/* Roast Feedback Cards */}
              <div className="space-y-2.5">
                {roastItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border flex items-start gap-3 ${
                      item.level === 'fire'
                        ? 'bg-lime-950/15 border-lime-500/35'
                        : item.level === 'mid'
                        ? 'bg-amber-950/15 border-amber-500/35'
                        : 'bg-rose-950/15 border-rose-500/35'
                    }`}
                  >
                    {item.level === 'fire' ? (
                      <CheckCircle2 className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          item.level === 'mid' ? 'text-amber-400' : 'text-rose-400'
                        }`}
                      />
                    )}
                    <div className="space-y-0.5">
                      <span
                        className={`inline-block text-[9.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded mb-1 ${
                          item.level === 'fire'
                            ? 'bg-lime-400 text-black'
                            : item.level === 'mid'
                            ? 'bg-amber-300 text-black'
                            : 'bg-rose-500 text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <div className="text-sm font-bold text-white">{item.title}</div>
                      <p className="text-xs text-zinc-300 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
