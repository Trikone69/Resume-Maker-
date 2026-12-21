import React, { useState } from 'react';
import { ResumeData } from '../../types/resume';
import { analyzeResumeATS } from '../../utils/atsChecker';
import { computeResumeStats } from '../../utils/careerToolkit';
import { X, FolderOpen, Plus, Trash2, Copy, Check, ArrowRight } from 'lucide-react';

export interface SavedResumeVersion {
  id: string;
  name: string;
  updatedAt: string;
  data: ResumeData;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentData: ResumeData;
  versions: SavedResumeVersion[];
  onSaveVersion: (name: string) => void;
  onLoadVersion: (version: SavedResumeVersion) => void;
  onDeleteVersion: (id: string) => void;
  onDuplicateVersion: (version: SavedResumeVersion) => void;
}

export const ResumeVaultModal: React.FC<Props> = ({
  isOpen,
  onClose,
  currentData,
  versions,
  onSaveVersion,
  onLoadVersion,
  onDeleteVersion,
  onDuplicateVersion
}) => {
  const [newName, setNewName] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      newName.trim() ||
      `${currentData.personalInfo.fullName || 'Resume'} — ${currentData.personalInfo.jobTitle || currentData.customization.template}`;
    onSaveVersion(label);
    setNewName('');
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-black border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-cyan-400">
              <FolderOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-white">Resume Version Vault</h2>
              <p className="text-[11px] text-zinc-400">
                Save tailored versions for different jobs locally in your browser
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Resume Vault"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Save Current Version */}
        <form onSubmit={handleSave} className="p-5 border-b border-zinc-800 bg-zinc-950/60 flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Name this version (e.g. Stripe PM Application)"
            className="flex-1 px-3 py-2 text-xs bg-black border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 shrink-0 transition"
          >
            {justSaved ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {justSaved ? 'Saved to Vault!' : 'Save Snapshot'}
          </button>
        </form>

        {/* Saved List */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {versions.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-zinc-800 rounded-xl space-y-1">
              <p className="text-sm font-bold text-zinc-300">Your Vault is empty</p>
              <p className="text-xs text-zinc-500">
                Click "Save Snapshot" above to keep multiple tailored resumes safe.
              </p>
            </div>
          ) : (
            versions.map((ver) => {
              const ats = analyzeResumeATS(ver.data);
              const stats = computeResumeStats(ver.data);
              return (
                <div
                  key={ver.id}
                  className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-cyan-500/50 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="font-bold text-sm text-white truncate">{ver.name}</div>
                    <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-zinc-400">
                      <span className="px-1.5 py-0.5 rounded bg-black border border-zinc-800 text-cyan-300 capitalize">
                        {ver.data.customization.template.replace(/-/g, ' ')}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-lime-400/10 border border-lime-400/25 text-lime-300 font-bold">
                        ATS {ats.overallScore}%
                      </span>
                      <span>{stats.wordCount} words</span>
                      <span>• {new Date(ver.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDuplicateVersion(ver)}
                      title="Duplicate version"
                      className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteVersion(ver.id)}
                      title="Delete version"
                      className="p-2 rounded-lg bg-zinc-900 hover:bg-rose-950/60 text-zinc-400 hover:text-rose-400 border border-zinc-800 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onLoadVersion(ver);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center gap-1 transition"
                    >
                      Load <ArrowRight className="w-3 h-3" />
                    </button>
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
