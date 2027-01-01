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

import { BrandLogo } from './BrandLogo';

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
        className="w-full max-w-lg bg-black border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-zinc-100">
                Install AuraCV App
              </h2>
              <p className="text-[11px] text-zinc-400">Desktop & Mobile Standalone Application</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install modal"
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* App Perks */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-cyan-400">
                <Zap className="w-3.5 h-3.5" /> Instant Launch
              </div>
              <p className="text-[11px] text-zinc-400">
                Opens in its own standalone window without browser tabs or address bars.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-lime-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Offline Storage
              </div>
              <p className="text-[11px] text-zinc-400">
                Your resumes remain saved locally and accessible anytime, even offline.
              </p>
            </div>
          </div>

          {/* Dynamic Platform Instructions */}
          {isInstalled ? (
            <div className="p-4 rounded-xl bg-lime-950/20 border border-lime-700/40 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-lime-400 mx-auto" />
              <div className="font-bold text-sm text-lime-200">
                AuraCV is Already Installed!
              </div>
              <p className="text-xs text-lime-300/80">
                You can launch it anytime directly from your Desktop, Applications menu, or Phone Home Screen.
              </p>
            </div>
          ) : canInstallNatively ? (
            <div className="space-y-3">
              <p className="text-xs text-zinc-300">
                Click below to install AuraCV to your device right now:
              </p>
              <button
                type="button"
                onClick={() => {
                  onPromptInstall();
                  onClose();
                }}
                className="w-full py-3 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg transition hover:scale-[1.02]"
              >
                <DownloadCloud className="w-4 h-4" /> Install App to Device <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : isIOS ? (
            /* iOS Specific Guidance */
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 text-xs text-zinc-300">
              <div className="font-bold text-zinc-100 flex items-center gap-1.5 text-cyan-400">
                <Smartphone className="w-4 h-4" /> How to install on iPhone & iPad:
              </div>
              <ol className="list-decimal list-inside space-y-1.5 text-zinc-400 text-[11.5px]">
                <li>Tap the <Share2 className="w-3.5 h-3.5 inline mx-1 text-cyan-400" /> <strong>Share</strong> button at the bottom of Safari.</li>
                <li>Scroll down and tap <PlusSquare className="w-3.5 h-3.5 inline mx-1 text-zinc-200" /> <strong>Add to Home Screen</strong>.</li>
                <li>Confirm by tapping <strong>Add</strong> in the top-right corner.</li>
              </ol>
            </div>
          ) : (
            /* Standard Browser Guidance (Desktop & Android) */
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 text-xs text-zinc-300">
              <div className="font-bold text-zinc-100 flex items-center gap-1.5 text-cyan-400">
                <Laptop className="w-4 h-4" /> How to install on Desktop or Android:
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-zinc-400 text-[11.5px]">
                <li><strong>Desktop (Chrome / Edge):</strong> Click the <strong>Install App icon (⊕ or 💻)</strong> on the right side of the browser address bar, or open menu (<strong>⋮</strong> / <strong>⋯</strong>) → <strong>Apps / Install AuraCV...</strong></li>
                <li><strong>Android (Chrome):</strong> Tap the browser menu (<strong>⋮</strong>) → <strong>Add to Home screen</strong> or <strong>Install app</strong>.</li>
              </ul>
            </div>
          )}

          {/* Direct Native Downloads */}
          <div className="space-y-2.5">
            <div className="p-3.5 rounded-xl bg-zinc-950 border border-lime-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div className="text-xs font-bold text-lime-300">Android Phone (.APK)</div>
                <p className="text-[11px] text-zinc-400">
                  Transfer & tap on your <strong>Android phone</strong> to install (Windows PCs cannot run .apk files).
                </p>
              </div>
              <a
                href="https://github.com/Trikone69/Resume-Maker-/releases/tag/latest-apk"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black text-xs text-center shrink-0 transition"
              >
                Download .APK
              </a>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-950 border border-cyan-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div className="text-xs font-bold text-cyan-300">Windows PC (.EXE)</div>
                <p className="text-[11px] text-zinc-400">
                  Standalone Windows desktop app — just download and double-click to launch AuraCV.
                </p>
              </div>
              <a
                href="https://github.com/Trikone69/Resume-Maker-/releases/tag/latest-windows"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs text-center shrink-0 transition"
              >
                Download .EXE
              </a>
            </div>
          </div>

          {/* Cross Platform Support Badges */}
          <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
            <span>Supported Platforms:</span>
            <div className="flex items-center gap-2 text-zinc-300 font-medium">
              <span>Windows</span> • <span>Android</span> • <span>macOS</span> • <span>iOS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
