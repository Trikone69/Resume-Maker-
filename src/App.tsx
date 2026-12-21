import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ResumeData, TemplateId, ResumeUpdateHandlers } from './types/resume';
import { SAMPLE_PROFILES, EMPTY_RESUME_DATA } from './data/sampleProfiles';
import { TEMPLATE_CATALOG } from './data/templateCatalog';
import { analyzeResumeATS } from './utils/atsChecker';
import { computeResumeStats } from './utils/careerToolkit';
import { PersonalInfoForm } from './components/editor/PersonalInfoForm';
import { ExperienceForm } from './components/editor/ExperienceForm';
import { SkillsForm } from './components/editor/SkillsForm';
import { EducationForm } from './components/editor/EducationForm';
import { ProjectsForm } from './components/editor/ProjectsForm';
import { CertificationsForm } from './components/editor/CertificationsForm';
import { CustomSectionsForm } from './components/editor/CustomSectionsForm';
import { TemplateSettingsForm } from './components/editor/TemplateSettingsForm';
import { ResumeRenderer } from './templates/ResumeRenderer';
import { ATSScoreModal } from './components/ats/ATSScoreModal';
import { ExportModal } from './components/export/ExportModal';
import { LandingPage } from './components/landing/LandingPage';
import { InstallAppModal } from './components/common/InstallAppModal';
import { BrandLogo } from './components/common/BrandLogo';
import { CareerToolkitModal, ToolkitTab } from './components/modals/CareerToolkitModal';
import { ResumeVaultModal, SavedResumeVersion } from './components/modals/ResumeVaultModal';
import { usePWA } from './utils/usePWA';

import {
  FileText,
  User,
  Briefcase,
  Wrench,
  GraduationCap,
  FolderGit2,
  Award,
  Layers,
  Palette,
  ShieldCheck,
  Printer,
  Download,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit3,
  Home,
  Check,
  DownloadCloud,
  Undo2,
  Redo2,
  Shuffle,
  FolderOpen,
  Flame
} from 'lucide-react';

type EditorTab = 
  | 'personal'
  | 'experience'
  | 'skills'
  | 'education'
  | 'projects'
  | 'certifications'
  | 'custom'
  | 'design';

const LOCAL_STORAGE_KEY = 'ats_resume_data_v3';
const JD_STORAGE_KEY = 'ats_resume_jd_v3';
const VAULT_STORAGE_KEY = 'auracv_resume_vault_v1';
const QUICK_ACCENTS = ['#0f172a', '#0284c7', '#4f46e5', '#059669', '#7c3aed', '#e11d48'];

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'studio' | 'landing'>('landing');
  const pwa = usePWA();

  const [resumeData, setResumeDataRaw] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load from localStorage', e);
    }
    return SAMPLE_PROFILES[0].data;
  });

  const [vaultVersions, setVaultVersions] = useState<SavedResumeVersion[]>(() => {
    try {
      const saved = localStorage.getItem(VAULT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Undo / Redo history refs & counts
  const pastRef = useRef<ResumeData[]>([]);
  const futureRef = useRef<ResumeData[]>([]);
  const lastSnapshotAtRef = useRef<number>(0);
  const [historyMeta, setHistoryMeta] = useState({ canUndo: false, canRedo: false });

  const syncHistoryMeta = useCallback(() => {
    setHistoryMeta({
      canUndo: pastRef.current.length > 0,
      canRedo: futureRef.current.length > 0
    });
  }, []);

  const setResumeData: React.Dispatch<React.SetStateAction<ResumeData>> = useCallback(
    (action) => {
      setResumeDataRaw((prev) => {
        const next = typeof action === 'function' ? (action as (p: ResumeData) => ResumeData)(prev) : action;
        if (next === prev) return prev;
        const now = Date.now();
        if (now - lastSnapshotAtRef.current > 400) {
          pastRef.current = [...pastRef.current.slice(-29), prev];
          lastSnapshotAtRef.current = now;
        }
        futureRef.current = [];
        setTimeout(syncHistoryMeta, 0);
        return next;
      });
    },
    [syncHistoryMeta]
  );

  const handleUndo = useCallback(() => {
    if (pastRef.current.length === 0) return;
    setResumeDataRaw((current) => {
      const previous = pastRef.current.pop()!;
      futureRef.current = [current, ...futureRef.current.slice(0, 29)];
      setTimeout(syncHistoryMeta, 0);
      return previous;
    });
  }, [syncHistoryMeta]);

  const handleRedo = useCallback(() => {
    if (futureRef.current.length === 0) return;
    setResumeDataRaw((current) => {
      const next = futureRef.current.shift()!;
      pastRef.current = [...pastRef.current.slice(-29), current];
      setTimeout(syncHistoryMeta, 0);
      return next;
    });
  }, [syncHistoryMeta]);

  const [jobDescription, setJobDescription] = useState<string>(() => {
    return localStorage.getItem(JD_STORAGE_KEY) || '';
  });

  const [activeTab, setActiveTab] = useState<EditorTab>('personal');
  const [zoomScale, setZoomScale] = useState<number>(0.85);
  const [isATSModalOpen, setIsATSModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isToolkitModalOpen, setIsToolkitModalOpen] = useState<boolean>(false);
  const [toolkitInitialTab, setToolkitInitialTab] = useState<ToolkitTab>('cover-letter');
  const [isVaultModalOpen, setIsVaultModalOpen] = useState<boolean>(false);
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [selectedProfileId, setSelectedProfileId] = useState<string>('software-engineer');
  const [isDirectEditingEnabled, setIsDirectEditingEnabled] = useState<boolean>(true);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(resumeData));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [resumeData]);

  useEffect(() => {
    try {
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vaultVersions));
    } catch (e) {
      console.error('Failed to save vault', e);
    }
  }, [vaultVersions]);

  useEffect(() => {
    localStorage.setItem(JD_STORAGE_KEY, jobDescription);
  }, [jobDescription]);

  // Keyboard shortcuts for Undo / Redo inside Studio
  useEffect(() => {
    if (currentView !== 'studio') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isTextField) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentView, handleUndo, handleRedo]);

  // Real-time ATS Calculation & Stats
  const atsResult = analyzeResumeATS(resumeData, jobDescription);
  const resumeStats = computeResumeStats(resumeData);

  const openToolkit = (tab: ToolkitTab = 'cover-letter') => {
    setToolkitInitialTab(tab);
    setCurrentView('studio');
    setIsToolkitModalOpen(true);
  };

  const handleSaveVaultVersion = (name: string) => {
    const newVersion: SavedResumeVersion = {
      id: `ver-${Date.now()}`,
      name,
      updatedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(resumeData))
    };
    setVaultVersions((prev) => [newVersion, ...prev]);
  };

  const handleDuplicateVaultVersion = (version: SavedResumeVersion) => {
    const copy: SavedResumeVersion = {
      id: `ver-${Date.now()}`,
      name: `${version.name} (Copy)`,
      updatedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(version.data))
    };
    setVaultVersions((prev) => [copy, ...prev]);
  };

  const handleShuffleTemplate = () => {
    const candidates = TEMPLATE_CATALOG.filter((t) => t.id !== resumeData.customization.template);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick) {
      setResumeData((prev) => ({
        ...prev,
        customization: { ...prev.customization, template: pick.id }
      }));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const loadSampleProfile = (profileId: string) => {
    const profile = SAMPLE_PROFILES.find(p => p.id === profileId);
    if (profile) {
      setResumeData(profile.data);
      setSelectedProfileId(profileId);
      setCurrentView('studio');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to start a blank resume? All current fields will be cleared.')) {
      setResumeData(EMPTY_RESUME_DATA);
    }
  };

  // Direct Inline Update Handlers
  const handlers: ResumeUpdateHandlers = {
    onUpdatePersonalInfo: (field, value) => {
      setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
    },
    onUpdateExperience: (id, field, value) => {
      setResumeData(prev => ({
        ...prev,
        experiences: prev.experiences.map(e => e.id === id ? { ...e, [field]: value } : e)
      }));
    },
    onUpdateBullet: (expId, idx, value) => {
      setResumeData(prev => ({
        ...prev,
        experiences: prev.experiences.map(e => {
          if (e.id === expId) {
            const bullets = [...e.bullets];
            bullets[idx] = value;
            return { ...e, bullets };
          }
          return e;
        })
      }));
    },
    onAddBullet: (expId) => {
      setResumeData(prev => ({
        ...prev,
        experiences: prev.experiences.map(e => e.id === expId ? { ...e, bullets: [...e.bullets, ''] } : e)
      }));
    },
    onDeleteBullet: (expId, idx) => {
      setResumeData(prev => ({
        ...prev,
        experiences: prev.experiences.map(e => e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== idx) } : e)
      }));
    },
    onUpdateSkillCategory: (catId, name) => {
      setResumeData(prev => ({
        ...prev,
        skills: prev.skills.map(s => s.id === catId ? { ...s, category: name } : s)
      }));
    },
    onUpdateSkill: (catId, idx, value) => {
      setResumeData(prev => ({
        ...prev,
        skills: prev.skills.map(s => {
          if (s.id === catId) {
            const skills = [...s.skills];
            skills[idx] = value;
            return { ...s, skills };
          }
          return s;
        })
      }));
    },
    onAddSkill: (catId, value) => {
      setResumeData(prev => ({
        ...prev,
        skills: prev.skills.map(s => s.id === catId ? { ...s, skills: [...s.skills, value] } : s)
      }));
    },
    onDeleteSkill: (catId, idx) => {
      setResumeData(prev => ({
        ...prev,
        skills: prev.skills.map(s => s.id === catId ? { ...s, skills: s.skills.filter((_, i) => i !== idx) } : s)
      }));
    },
    onUpdateEducation: (id, field, value) => {
      setResumeData(prev => ({
        ...prev,
        education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
      }));
    },
    onUpdateProject: (id, field, value) => {
      setResumeData(prev => ({
        ...prev,
        projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
      }));
    },
    onUpdateProjectBullet: (projId, idx, value) => {
      setResumeData(prev => ({
        ...prev,
        projects: prev.projects.map(p => {
          if (p.id === projId) {
            const bullets = [...p.bullets];
            bullets[idx] = value;
            return { ...p, bullets };
          }
          return p;
        })
      }));
    },
    onUpdateCertification: (id, field, value) => {
      setResumeData(prev => ({
        ...prev,
        certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: value } : c)
      }));
    },
    onUpdateCustomItem: (sectionId, itemId, field, value) => {
      setResumeData(prev => ({
        ...prev,
        customSections: prev.customSections.map(s => {
          if (s.id === sectionId) {
            return {
              ...s,
              items: s.items.map(it => it.id === itemId ? { ...it, [field]: value } : it)
            };
          }
          return s;
        })
      }));
    }
  };

  const tabs: { id: EditorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'personal', label: 'Contact', icon: <User className="w-4 h-4" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Wrench className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'certifications', label: 'Certifications', icon: <Award className="w-4 h-4" /> },
    { id: 'custom', label: 'Custom', icon: <Layers className="w-4 h-4" /> },
    { id: 'design', label: 'Templates & Style', icon: <Palette className="w-4 h-4" /> },
  ];

  const currentTabIndex = tabs.findIndex(t => t.id === activeTab);

  const getScoreBadgeClass = (score: number) => {
    if (score >= 85) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/30';
    if (score >= 70) return 'bg-amber-500/20 text-amber-400 border-amber-500/40 hover:bg-amber-500/30';
    return 'bg-rose-500/20 text-rose-400 border-rose-500/40 hover:bg-rose-500/30';
  };

  return (
    <>
      {currentView === 'landing' ? (
        <LandingPage
          onStartBuilding={() => setCurrentView('studio')}
          onSelectTemplate={(templateId) => {
            setResumeData(prev => ({
              ...prev,
              customization: { ...prev.customization, template: templateId }
            }));
            setCurrentView('studio');
          }}
          onSelectProfile={(profileId) => loadSampleProfile(profileId)}
          onPromptInstall={pwa.promptInstall}
          canInstallNatively={pwa.canInstallNatively}
          isInstalled={pwa.isInstalled}
          onOpenToolkit={openToolkit}
          onOpenVault={() => {
            setCurrentView('studio');
            setIsVaultModalOpen(true);
          }}
        />
      ) : (
        <div className="min-h-screen flex flex-col bg-black text-zinc-100 font-sans print:bg-white print:p-0 print:m-0">
      {/* Top Navbar */}
      <nav className="no-print bg-black/95 border-b border-zinc-800/80 px-4 py-2.5 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md">
        {/* Brand / Logo + View Switcher */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-2.5 group text-left px-2 py-1 -ml-2 rounded-lg hover:bg-zinc-900 transition"
            title="Return to Home Page & Template Showcase"
          >
            <BrandLogo size="md" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-base tracking-tight text-white">
                  Aura<span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-lime-400 bg-clip-text text-transparent">CV</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-lime-400/10 text-lime-300 border border-lime-400/25 hidden sm:inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> ATS 100%
                </span>
              </div>
              <p className="text-[11px] text-cyan-400 font-medium hidden sm:flex items-center gap-1">
                <Home className="w-3 h-3 inline" /> ← Home & Templates
              </p>
            </div>
          </button>
        </div>

        {/* Center / Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sample Profiles Dropdown */}
          <div className="hidden lg:flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-lime-400" />
            <span className="text-zinc-400 font-medium">Job:</span>
            <select
              value={selectedProfileId}
              onChange={(e) => loadSampleProfile(e.target.value)}
              className="bg-transparent text-zinc-200 font-semibold focus:outline-none cursor-pointer max-w-[190px] truncate"
            >
              {SAMPLE_PROFILES.map(p => (
                <option key={p.id} value={p.id} className="bg-black text-zinc-200">
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Real-time ATS Score Pill Button */}
          <button
            type="button"
            onClick={() => setIsATSModalOpen(true)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition shadow-sm ${getScoreBadgeClass(atsResult.overallScore)}`}
            title="Click to view full ATS score analysis and job description scanner"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>ATS: {atsResult.overallScore}%</span>
            {atsResult.jobMatchScore !== undefined && (
              <span className="hidden md:inline text-[10px] bg-black/70 px-1.5 py-0.5 rounded">
                JD Match: {atsResult.jobMatchScore}%
              </span>
            )}
          </button>

          {/* Power Toolkit Button (Cover Letter, Interview Prep, Roast) */}
          <button
            type="button"
            onClick={() => openToolkit('cover-letter')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-purple-300 border border-purple-500/40 rounded-lg text-xs font-semibold transition"
            title="Open Cover Letter Generator, Interview Coach & Vibe Roast"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden md:inline">Toolkit</span>
          </button>

          {/* Resume Vault Button */}
          <button
            type="button"
            onClick={() => setIsVaultModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-lg text-xs font-semibold transition"
            title="Save & switch between multiple resume versions"
          >
            <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xl:inline">Vault</span>
            {vaultVersions.length > 0 && (
              <span className="text-[10px] px-1.5 rounded-full bg-zinc-800 text-amber-300 font-bold">
                {vaultVersions.length}
              </span>
            )}
          </button>

          {/* Reset Button */}
          <button
            type="button"
            onClick={handleReset}
            className="p-2 text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 rounded-lg transition"
            title="Start Blank Resume"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Install App Button */}
          {!pwa.isInstalled && (
            <button
              type="button"
              onClick={pwa.promptInstall}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-cyan-300 border border-zinc-800 rounded-lg text-xs font-semibold transition"
              title="Install AuraCV as Desktop or Mobile App"
            >
              <DownloadCloud className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline">Install App</span>
            </button>
          )}

          {/* Export / Download Buttons */}
          <button
            type="button"
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 hover:bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-lg text-xs font-semibold transition"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white rounded-lg text-xs font-bold shadow-[0_0_20px_rgba(168,85,247,0.3)] transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </nav>

      {/* Mobile Toggle Bar */}
      <div className="no-print lg:hidden bg-black border-b border-zinc-800 px-4 py-2 flex items-center justify-between">
        <div className="flex rounded-lg bg-zinc-950 p-1 w-full border border-zinc-800">
          <button
            type="button"
            onClick={() => setMobileView('editor')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition ${
              mobileView === 'editor' ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" /> Form Editor
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition ${
              mobileView === 'preview' ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> Live Resume
          </button>
        </div>
      </div>

      {/* Main Dual-Pane Workspace */}
      <main className="flex-1 flex overflow-hidden print:overflow-visible print:bg-white print:p-0 print:m-0 print:block">
        {/* LEFT PANE: Editor Panel */}
        <section 
          className={`no-print w-full lg:w-[48%] xl:w-[43%] border-r border-zinc-800 flex flex-col bg-black overflow-hidden ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Editor Category Tabs */}
          <div className="flex border-b border-zinc-800 bg-zinc-950 overflow-x-auto scrollbar-none px-2 shrink-0">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition ${
                    isActive
                      ? 'border-cyan-400 text-cyan-300 bg-zinc-900/70'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Form Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {activeTab === 'personal' && (
              <PersonalInfoForm
                info={resumeData.personalInfo}
                onChange={(updated) => setResumeData({ ...resumeData, personalInfo: updated })}
              />
            )}

            {activeTab === 'experience' && (
              <ExperienceForm
                experiences={resumeData.experiences}
                onChange={(updated) => setResumeData({ ...resumeData, experiences: updated })}
              />
            )}

            {activeTab === 'skills' && (
              <SkillsForm
                skills={resumeData.skills}
                onChange={(updated) => setResumeData({ ...resumeData, skills: updated })}
              />
            )}

            {activeTab === 'education' && (
              <EducationForm
                education={resumeData.education}
                onChange={(updated) => setResumeData({ ...resumeData, education: updated })}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsForm
                projects={resumeData.projects}
                onChange={(updated) => setResumeData({ ...resumeData, projects: updated })}
              />
            )}

            {activeTab === 'certifications' && (
              <CertificationsForm
                certifications={resumeData.certifications}
                onChange={(updated) => setResumeData({ ...resumeData, certifications: updated })}
              />
            )}

            {activeTab === 'custom' && (
              <CustomSectionsForm
                sections={resumeData.customSections}
                onChange={(updated) => setResumeData({ ...resumeData, customSections: updated })}
              />
            )}

            {activeTab === 'design' && (
              <TemplateSettingsForm
                customization={resumeData.customization}
                onChange={(updated) => setResumeData({ ...resumeData, customization: updated })}
              />
            )}
          </div>

          {/* Editor Footer Navigation */}
          <div className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400 shrink-0">
            <button
              type="button"
              disabled={currentTabIndex === 0}
              onClick={() => setActiveTab(tabs[currentTabIndex - 1].id)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 disabled:opacity-30 disabled:hover:bg-zinc-900 text-zinc-200 transition font-medium"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Previous
            </button>

            <span className="text-[11px] text-zinc-500">
              Auto-saved to browser storage
            </span>

            <button
              type="button"
              disabled={currentTabIndex === tabs.length - 1}
              onClick={() => setActiveTab(tabs[currentTabIndex + 1].id)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 hover:brightness-110 disabled:opacity-30 text-white transition font-medium"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* RIGHT PANE: Live Document Preview with Direct On-Page Editing */}
        <section 
          id="resume-preview-container"
          className={`flex-1 flex flex-col bg-black overflow-hidden print:overflow-visible print:bg-white print:p-0 print:m-0 print:block ${
            mobileView === 'editor' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Preview Toolbar */}
          <div className="no-print px-4 py-2 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between flex-wrap gap-2 text-xs">
            {/* Direct Editing Indicator / Toggle + Quick Actions */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setIsDirectEditingEnabled(!isDirectEditingEnabled)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-semibold text-[11px] transition ${
                  isDirectEditingEnabled
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                }`}
                title="Click text anywhere on the resume to edit directly"
              >
                <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isDirectEditingEnabled ? 'Click-to-Type: ON' : 'Direct Edit: OFF'}</span>
              </button>

              {/* Undo / Redo */}
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={!historyMeta.canUndo}
                  className="p-1.5 text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 transition"
                  title="Undo (Ctrl+Z)"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={!historyMeta.canRedo}
                  className="p-1.5 text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 border-l border-zinc-800 transition"
                  title="Redo (Ctrl+Y)"
                >
                  <Redo2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Shuffle 70 Templates */}
              <button
                type="button"
                onClick={handleShuffleTemplate}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-lime-300 text-[11px] font-semibold transition"
                title="Randomly switch across all 70 templates"
              >
                <Shuffle className="w-3 h-3 text-lime-400" />
                <span className="hidden sm:inline">Shuffle</span>
              </button>

              {/* Quick Accent Dots */}
              <div className="hidden xl:flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1">
                {QUICK_ACCENTS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() =>
                      setResumeData((prev) => ({
                        ...prev,
                        customization: { ...prev.customization, accentColor: hex }
                      }))
                    }
                    className={`w-3.5 h-3.5 rounded-full border transition hover:scale-125 ${
                      resumeData.customization.accentColor.toLowerCase() === hex
                        ? 'border-white scale-110'
                        : 'border-zinc-700'
                    }`}
                    style={{ backgroundColor: hex }}
                    title={`Set accent color ${hex}`}
                  />
                ))}
              </div>

              {/* Live Word Count & 1-Page Fit Pill */}
              <button
                type="button"
                onClick={() => openToolkit('roast')}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10.5px] font-bold transition"
                title="Open Gen-Z Vibe Roast & 1-Page Fit Meter"
              >
                <Flame className="w-3 h-3" />
                <span>{resumeStats.wordCount}w • {resumeStats.pageEstimate}</span>
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1">
              <button
                type="button"
                onClick={() => setZoomScale(Math.max(0.5, zoomScale - 0.1))}
                className="p-1 text-zinc-400 hover:text-zinc-200 transition"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono text-zinc-300 w-12 text-center">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomScale(Math.min(1.3, zoomScale + 0.1))}
                className="p-1 text-zinc-400 hover:text-zinc-200 transition"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(0.85)}
                className="text-[10px] text-cyan-400 hover:text-cyan-300 ml-1 px-1.5 py-0.5 rounded bg-black border border-zinc-800 transition"
              >
                Fit
              </button>
            </div>
          </div>

          {/* Interactive Document Viewport */}
          <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start bg-black relative print:overflow-visible print:bg-white print:p-0 print:m-0 print:block">
            {isDirectEditingEnabled && (
              <div className="no-print absolute top-3 right-5 z-10 px-2.5 py-1 rounded-md bg-zinc-950/90 border border-zinc-800 text-[10.5px] text-zinc-400 shadow-md pointer-events-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>
                Click anywhere on the resume to type & edit directly
              </div>
            )}
            <ResumeRenderer
              data={resumeData}
              scale={zoomScale}
              handlers={handlers}
              isEditable={isDirectEditingEnabled}
            />
          </div>
        </section>
      </main>

      {/* Modals */}
      <ATSScoreModal
        isOpen={isATSModalOpen}
        onClose={() => setIsATSModalOpen(false)}
        atsResult={atsResult}
        jobDescription={jobDescription}
        onJobDescriptionChange={setJobDescription}
      />

        <ExportModal
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          data={resumeData}
          onImportData={(imported) => setResumeData(imported)}
          onPrint={handlePrint}
        />
      </div>
      )}

      <InstallAppModal
        isOpen={pwa.isModalOpen}
        onClose={pwa.closeModal}
        onPromptInstall={pwa.promptInstall}
        canInstallNatively={pwa.canInstallNatively}
        isInstalled={pwa.isInstalled}
      />

      <CareerToolkitModal
        isOpen={isToolkitModalOpen}
        initialTab={toolkitInitialTab}
        onClose={() => setIsToolkitModalOpen(false)}
        data={resumeData}
        atsResult={atsResult}
        jobDescription={jobDescription}
      />

      <ResumeVaultModal
        isOpen={isVaultModalOpen}
        onClose={() => setIsVaultModalOpen(false)}
        currentData={resumeData}
        versions={vaultVersions}
        onSaveVersion={handleSaveVaultVersion}
        onLoadVersion={(ver) => setResumeData(JSON.parse(JSON.stringify(ver.data)))}
        onDeleteVersion={(id) => setVaultVersions((prev) => prev.filter((v) => v.id !== id))}
        onDuplicateVersion={handleDuplicateVaultVersion}
      />
    </>
  );
};

export default App;
