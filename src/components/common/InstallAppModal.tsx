import React from 'react';
import {
  X,
  Smartphone,
  Laptop,
  DownloadCloud,
  CheckCircle2,
  Share2,
  PlusSquare,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onPromptInstall: () => void;
  canInstallNatively: boolean;
  isInstalled: boolean;
}

export const InstallAppModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onPromptInstall,
  canInstallNatively,
  isInstalled
}) => {
  if (!isOpen) return null;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-800/90 border-b border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow">
              <DownloadCloud className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-100">
                Install ResumeForge App
              </h2>
              <p className="text-[11px] text-slate-400">Desktop & Mobile Standalone Application</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install modal"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* App Perks */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-sky-400">
                <Zap className="w-3.5 h-3.5" /> Instant Launch
              </div>
              <p className="text-[11px] text-slate-400">
                Opens in its own standalone window without browser tabs or address bars.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Offline Storage
              </div>
              <p className="text-[11px] text-slate-400">
                Your resumes remain saved locally and accessible anytime, even offline.
              </p>
            </div>
          </div>

          {/* Dynamic Platform Instructions */}
          {isInstalled ? (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/50 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <div className="font-bold text-sm text-emerald-200">
                ResumeForge is Already Installed!
              </div>
              <p className="text-xs text-emerald-300/80">
                You can launch it anytime directly from your Desktop, Applications menu, or Phone Home Screen.
              </p>
            </div>
          ) : canInstallNatively ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-300">
                Click below to install ResumeForge to your device right now:
              </p>
              <button
                type="button"
                onClick={() => {
                  onPromptInstall();
                  onClose();
                }}
                className="w-full py-3 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-sky-900/40 transition hover:scale-[1.02]"
              >
                <DownloadCloud className="w-4 h-4" /> Install App to Device <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : isIOS ? (
            /* iOS Specific Guidance */
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-2.5 text-xs text-slate-300">
              <div className="font-bold text-slate-100 flex items-center gap-1.5 text-sky-400">
                <Smartphone className="w-4 h-4" /> How to install on iPhone & iPad:
              </div>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-400 text-[11.5px]">
                <li>Tap the <Share2 className="w-3.5 h-3.5 inline mx-1 text-sky-400" /> <strong>Share</strong> button at the bottom of Safari.</li>
                <li>Scroll down and tap <PlusSquare className="w-3.5 h-3.5 inline mx-1 text-slate-200" /> <strong>Add to Home Screen</strong>.</li>
                <li>Confirm by tapping <strong>Add</strong> in the top-right corner.</li>
              </ol>
            </div>
          ) : (
            /* Standard Browser Guidance (Desktop & Android) */
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 space-y-2.5 text-xs text-slate-300">
              <div className="font-bold text-slate-100 flex items-center gap-1.5 text-sky-400">
                <Laptop className="w-4 h-4" /> How to install on Desktop or Android:
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-slate-400 text-[11.5px]">
                <li><strong>Desktop (Chrome / Edge):</strong> Click the <strong>Install App icon (⊕ or 💻)</strong> on the right side of the browser address bar, or open menu (<strong>⋮</strong> / <strong>⋯</strong>) → <strong>Apps / Install ResumeForge...</strong></li>
                <li><strong>Android (Chrome):</strong> Tap the browser menu (<strong>⋮</strong>) → <strong>Add to Home screen</strong> or <strong>Install app</strong>.</li>
              </ul>
            </div>
          )}

          {/* Cross Platform Support Badges */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>Supported Platforms:</span>
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <span>Windows</span> • <span>Android</span> • <span>macOS</span> • <span>iOS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
