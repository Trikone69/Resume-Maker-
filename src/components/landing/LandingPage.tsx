import React, { useState, useEffect } from 'react';
import { SAMPLE_PROFILES } from '../../data/sampleProfiles';
import { TEMPLATE_CATALOG, TEMPLATE_CATEGORIES, TemplateCategory } from '../../data/templateCatalog';
import { TemplateId } from '../../types/resume';
import { BrandLogo } from '../common/BrandLogo';
import {
  StickerAtsPass,
  StickerMainCharacter,
  StickerNoCapPdf,
  StickerHiredBolt,
  StickerZeroFlop,
  StickerLockedIn,
  StickerRecruiterApproved,
  StickerSlayRatio,
  StickerRizzBolt,
  StickerY2KChromeStar,
  StickerPixelHeart,
  StickerAuraCoin,
  StickerAuraStamp,
  StickerNoLies,
  StickerBigBrain,
  StickerOfferSzn,
  StickerVibeCheck,
  StickerChromeGlobe
} from '../common/AestheticStickers';
import {
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  XCircle,
  FileText,
  FileCheck,
  Palette,
  Target,
  Sliders,
  Briefcase,
  Users,
  Search,
  Zap,
  Printer,
  ChevronDown,
  Check,
  Layout,
  Edit3,
  Lock,
  Cpu,
  GraduationCap,
  Layers,
  HelpCircle,
  ExternalLink,
  DownloadCloud,
  Smartphone,
  Laptop,
  Mail,
  MessageSquare,
  Flame,
  FolderOpen,
  Undo2,
  Shuffle
} from 'lucide-react';

interface Props {
  onStartBuilding: () => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onSelectProfile: (profileId: string) => void;
  onPromptInstall?: () => void;
  canInstallNatively?: boolean;
  isInstalled?: boolean;
  onOpenToolkit?: (tab: 'cover-letter' | 'interview' | 'roast') => void;
  onOpenVault?: () => void;
}

export const LandingPage: React.FC<Props> = ({
  onStartBuilding,
  onSelectTemplate,
  onSelectProfile,
  onPromptInstall,
  canInstallNatively,
  isInstalled,
  onOpenToolkit,
  onOpenVault
}) => {
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('All');
  const [templateSearch, setTemplateSearch] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [heroCursor, setHeroCursor] = useState<{ x: number; y: number }>({ x: 50, y: 45 });

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Interactive ATS keyword demo state
  const [demoRole, setDemoRole] = useState<'software' | 'product' | 'finance'>('software');

  const filteredTemplates = TEMPLATE_CATALOG.filter((t) => {
    const matchesCategory = selectedCategory === 'All' || t.cat === selectedCategory;
    const q = templateSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.tag.toLowerCase().includes(q) ||
      t.cat.toLowerCase().includes(q) ||
      t.badge.toLowerCase().includes(q) ||
      t.desc.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const demoScenarios = {
    software: {
      title: 'Senior Software Engineer (Cloud / Distributed Systems)',
      keywords: [
        { word: 'TypeScript / React', match: true },
        { word: 'Distributed Systems', match: true },
        { word: 'Docker / Kubernetes', match: true },
        { word: 'AWS / Cloud Architecture', match: true },
        { word: 'GraphQL', match: false },
        { word: 'CI/CD Pipelines', match: true },
        { word: 'System Scaling (10M+ DAU)', match: true },
      ],
      score: 96,
      critique: 'Outstanding keyword coverage. Action verbs and quantitative metrics detected.'
    },
    product: {
      title: 'Principal Product Manager (Growth / SaaS)',
      keywords: [
        { word: 'Product Strategy & Roadmap', match: true },
        { word: 'Data-driven Experimentation', match: true },
        { word: 'A/B Testing & Funnels', match: true },
        { word: 'Cross-functional Leadership', match: true },
        { word: 'SQL / Product Analytics', match: false },
        { word: 'ARR & Retention Metrics', match: true },
      ],
      score: 92,
      critique: 'High ATS alignment. Strong outcome-based bullet points.'
    },
    finance: {
      title: 'Senior Financial Analyst (M&A / Corporate Finance)',
      keywords: [
        { word: 'Financial Modeling (DCF / LBO)', match: true },
        { word: 'Due Diligence & Valuation', match: true },
        { word: 'SEC / GAAP Compliance', match: true },
        { word: 'Advanced Excel / VBA', match: true },
        { word: 'Bloomberg Terminal', match: false },
        { word: 'Executive Pitch Decks', match: true },
      ],
      score: 94,
      critique: 'Excellent financial taxonomy recognized by corporate scanning filters.'
    }
  };

  const currentDemo = demoScenarios[demoRole];

  const faqs = [
    {
      q: 'Why do ordinary resumes from graphic design tools get rejected by ATS?',
      a: 'Most graphical tools (like Canva, Photoshop, or Word documents exported with multi-layer tables) output flattened canvas graphics or broken bounding boxes. Applicant Tracking Systems (Workday, Taleo, Greenhouse, Lever) cannot extract text streams from images or scrambled tables, resulting in an automatic 0% parsing score.'
    },
    {
      q: 'How does AuraCV ensure my PDF has zero black borders?',
      a: 'We built a specialized vector print stylesheet and dedicated PDF renderer. All background layers and borders reset to clean, pristine white with standard page margins (10-12mm), completely eliminating the unwanted dark borders and margins common in other web tools.'
    },
    {
      q: 'Can I type and edit directly on the resume page?',
      a: 'Yes! AuraCV features direct Click-to-Type inline editing. Click on any name, title, date, or bullet point directly on the live document and start typing immediately. Changes auto-save to your browser instantly.'
    },
    {
      q: 'Is my data private? Do I need an account?',
      a: 'AuraCV is 100% client-side, free, and open source. No sign-up, no passwords, and no hidden subscriptions. Your resume data is saved securely in your browser local storage and never transmitted to third-party ad networks.'
    },
    {
      q: 'Can I import and export my resume as JSON or plain text?',
      a: 'Yes! We support 1-click JSON backup/restore so you can save multiple resume versions or share them across devices, as well as clean plain text (.txt) exports for copy-pasting directly into legacy job application forms.'
    }
  ];

  return (
    <div id="top" className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">
      {/* Top Navbar */}
      <nav className="border-b border-zinc-800/80 bg-black/90 backdrop-blur-xl sticky top-0 z-50 px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Scroll Progress Neon Bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-lime-400 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="flex items-center gap-3 group"
            title="AuraCV Home"
          >
            <BrandLogo size="md" />
            <span className="font-black text-lg tracking-tight text-white group-hover:opacity-90 transition">
              Aura<span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-lime-400 bg-clip-text text-transparent">CV</span>
            </span>
          </a>
          <a
            href="#scanner-demo"
            className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lime-400/10 text-lime-300 border border-lime-400/30 hover:bg-lime-400/20 hidden sm:inline-flex items-center gap-1 transition"
            title="Jump to Live ATS Scanner"
          >
            <ShieldCheck className="w-3 h-3" /> 100% ATS Ready
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#templates" className="text-xs font-semibold text-zinc-300 hover:text-white hidden md:block transition">
            {TEMPLATE_CATALOG.length} Templates
          </a>
          <a href="#power-tools" className="text-xs font-semibold text-purple-300 hover:text-purple-200 hidden lg:block transition">
            Power Tools
          </a>
          <a href="#app-download" className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 hidden sm:block transition">
            Get App
          </a>
          <a href="#jobs" className="text-xs font-semibold text-zinc-300 hover:text-white hidden md:block transition">
            Job Presets
          </a>
          <a href="#scanner-demo" className="text-xs font-semibold text-zinc-300 hover:text-white hidden lg:block transition">
            Live Scanner
          </a>
          <a href="#how-it-works" className="text-xs font-semibold text-zinc-300 hover:text-white hidden md:block transition">
            ATS Science
          </a>
          <a href="#faq" className="text-xs font-semibold text-zinc-300 hover:text-white hidden lg:block transition">
            FAQ
          </a>

          {/* Install App Button */}
          {onPromptInstall && (
            <button
              type="button"
              onClick={onPromptInstall}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-zinc-700/80 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
              title="Install as native Desktop or Mobile App"
            >
              <DownloadCloud className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isInstalled ? 'App Ready' : 'Install App'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onStartBuilding}
            className="px-4 py-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center gap-1.5 shadow-[0_0_24px_rgba(168,85,247,0.35)] transition hover:scale-105"
          >
            Open Studio <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        className="relative px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center max-w-6xl mx-auto flex flex-col items-center w-full"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setHeroCursor({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100
          });
        }}
      >
        {/* Subtle cursor-follow neon aura glow on pure black */}
        <div
          className="absolute inset-0 pointer-events-none -z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${heroCursor.x}% ${heroCursor.y}%, rgba(168,85,247,0.16), rgba(34,211,238,0.08) 40%, transparent 72%)`
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] bg-gradient-to-r from-cyan-500/15 via-fuchsia-500/15 to-lime-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Floating Gen-Z Aesthetic Stickers (Desktop / Tablet) — Moving + Hyperlinked */}
        <div className="hidden lg:block pointer-events-auto">
          <div className="absolute top-10 left-4 xl:left-6 animate-float-slow">
            <StickerAtsPass
              href="#scanner-demo"
              title="Test Live ATS Scanner"
              className="-rotate-6"
            />
          </div>
          <div className="absolute top-12 right-4 xl:right-6 animate-float-reverse">
            <StickerMainCharacter
              href="#templates"
              title={`Browse ${TEMPLATE_CATALOG.length} Main-Character Templates`}
              className="rotate-6"
            />
          </div>
          <div className="absolute top-44 left-2 xl:left-4 animate-float-reverse">
            <StickerLockedIn
              href="#jobs"
              title="Lock In Your Role Preset"
              className="-rotate-3"
            />
          </div>
          <div className="absolute top-44 right-2 xl:right-4 animate-float-slow">
            <StickerSlayRatio
              href="#templates"
              title="Enter Your Interview Era"
              className="rotate-3"
            />
          </div>
          <div className="absolute bottom-36 left-6 xl:left-10 animate-float-reverse">
            <StickerNoCapPdf
              href="#how-it-works"
              title="See Zero-Border Vector PDF Tech"
              className="-rotate-3"
            />
          </div>
          <div className="absolute bottom-32 right-6 xl:right-10 animate-float-slow">
            <StickerHiredBolt
              href="#jobs"
              title="Jump to Instant Job Presets"
              className="rotate-6"
            />
          </div>
          <StickerY2KChromeStar
            href="#templates"
            title={`Explore ${TEMPLATE_CATALOG.length} Templates`}
            className="w-11 h-11 absolute top-20 right-44 opacity-90"
          />
          <StickerY2KChromeStar
            href="#app-download"
            title="Install AuraCV App"
            className="w-8 h-8 absolute bottom-44 left-36 opacity-85"
          />
          <StickerPixelHeart
            href="#templates"
            title="55+ Curated Templates"
            className="w-10 h-10 absolute top-24 left-44 opacity-90"
          />
          <StickerAuraCoin
            href="#scanner-demo"
            title="100% ATS Score Verified"
            className="w-12 h-12 absolute bottom-44 right-40 opacity-90"
          />
        </div>

        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 border border-zinc-800 text-xs font-medium text-zinc-300 mb-6 shadow-sm">
          <a href="#templates" className="inline-flex items-center gap-1.5 font-bold text-white hover:text-lime-300 transition">
            <Sparkles className="w-3.5 h-3.5 text-lime-400" /> AuraCV Mega Drop:
          </a>
          <a href="#templates" className="hover:text-cyan-300 underline decoration-zinc-700 hover:decoration-cyan-400 underline-offset-4 transition">
            {TEMPLATE_CATALOG.length} ATS Templates
          </a>
          <span className="text-zinc-600">•</span>
          <a
            href="#studio"
            onClick={(e) => {
              e.preventDefault();
              onStartBuilding();
            }}
            className="hover:text-purple-300 underline decoration-zinc-700 hover:decoration-purple-400 underline-offset-4 transition"
          >
            Pure Black Studio
          </a>
          <span className="text-zinc-600">•</span>
          <a href="#how-it-works" className="hover:text-lime-300 underline decoration-zinc-700 hover:decoration-lime-400 underline-offset-4 transition">
            Borderless PDF
          </a>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl">
          Build{' '}
          <a
            href="#templates"
            className="bg-gradient-to-r from-cyan-300 via-purple-400 to-lime-300 bg-clip-text text-transparent hover:underline decoration-cyan-400/60 underline-offset-8 transition"
          >
            Main-Character Resumes
          </a>{' '}
          That{' '}
          <a
            href="#scanner-demo"
            className="hover:text-cyan-300 underline decoration-zinc-800 hover:decoration-cyan-400 underline-offset-8 transition"
          >
            Beat Every ATS
          </a>
          .
        </h1>

        <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed font-normal">
          Built for{' '}
          <a href="#how-it-works" className="text-zinc-200 hover:text-cyan-300 underline decoration-zinc-700 underline-offset-4 transition">Workday</a>,{' '}
          <a href="#how-it-works" className="text-zinc-200 hover:text-cyan-300 underline decoration-zinc-700 underline-offset-4 transition">Taleo</a>,{' '}
          <a href="#how-it-works" className="text-zinc-200 hover:text-cyan-300 underline decoration-zinc-700 underline-offset-4 transition">Greenhouse</a> &{' '}
          <a href="#how-it-works" className="text-zinc-200 hover:text-cyan-300 underline decoration-zinc-700 underline-offset-4 transition">Lever</a>{' '}
          without killing your vibe.{' '}
          <a
            href="#studio"
            onClick={(e) => {
              e.preventDefault();
              onStartBuilding();
            }}
            className="text-cyan-300 hover:text-cyan-200 underline decoration-cyan-500/40 underline-offset-4 transition"
          >
            Live click-to-type editing
          </a>
          ,{' '}
          <a href="#scanner-demo" className="text-purple-300 hover:text-purple-200 underline decoration-purple-500/40 underline-offset-4 transition">
            real-time keyword scoring
          </a>
          , and clean{' '}
          <a href="#how-it-works" className="text-lime-300 hover:text-lime-200 underline decoration-lime-500/40 underline-offset-4 transition">
            zero-border vector PDF exports
          </a>
          .
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onStartBuilding}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(168,85,247,0.4)] transition hover:scale-105"
          >
            Start Building Free <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#templates"
            className="w-full sm:w-auto px-6 py-3.5 bg-zinc-950 hover:bg-zinc-900 text-zinc-200 border border-zinc-700 font-semibold text-sm rounded-xl transition flex items-center justify-center gap-2"
          >
            <Palette className="w-4 h-4 text-cyan-400" /> Explore {TEMPLATE_CATALOG.length} ATS Templates
          </a>
        </div>

        {/* Mobile / Tablet Compact Animated + Hyperlinked Stickers Strip */}
        <div className="mt-8 flex lg:hidden flex-wrap justify-center items-center gap-2.5">
          <StickerAtsPass href="#scanner-demo" className="-rotate-2" />
          <StickerMainCharacter href="#templates" className="rotate-2" />
          <StickerNoLies href="#templates" className="-rotate-1" />
          <StickerZeroFlop href="#templates" className="rotate-2" />
          <StickerLockedIn href="#jobs" className="-rotate-1" />
          <StickerBigBrain href="#scanner-demo" className="rotate-1" />
          <StickerSlayRatio href="#templates" className="-rotate-2" />
          <StickerOfferSzn href="#jobs" className="rotate-2" />
          <StickerVibeCheck href="#how-it-works" className="-rotate-1" />
          <StickerNoCapPdf href="#how-it-works" className="rotate-2" />
          <StickerHiredBolt href="#jobs" className="-rotate-2" />
          <StickerRizzBolt href="#app-download" className="rotate-1" />
        </div>

        {/* Feature Highlights Pills — Hyperlinked */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-3 text-xs text-zinc-300">
          <a
            href="#how-it-works"
            className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-lime-400/60 hover:text-white flex items-center gap-1.5 transition"
          >
            <Check className="w-3.5 h-3.5 text-lime-400" /> True Vector PDF (Zero Black Border)
          </a>
          <a
            href="#studio"
            onClick={(e) => {
              e.preventDefault();
              onStartBuilding();
            }}
            className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-cyan-400/60 hover:text-white flex items-center gap-1.5 transition"
          >
            <Edit3 className="w-3.5 h-3.5 text-cyan-400" /> Direct Click-to-Type Live Editing
          </a>
          <a
            href="#faq"
            className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-purple-400/60 hover:text-white flex items-center gap-1.5 transition"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> 100% Client-Side & Private
          </a>
          <a
            href="#scanner-demo"
            className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-amber-400/60 hover:text-white flex items-center gap-1.5 transition"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" /> Instant Job Description Scanner
          </a>
        </div>

        {/* Trust Badges — Hyperlinked */}
        <div className="mt-14 pt-8 border-t border-zinc-800/80 w-full flex flex-col items-center">
          <a
            href="#scanner-demo"
            className="text-xs uppercase tracking-widest text-zinc-500 hover:text-cyan-400 font-semibold mb-4 transition"
          >
            Tested & 100% Parseable Across Top Enterprise ATS Platforms
          </a>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 text-zinc-400 font-bold text-sm tracking-wide">
            {['Workday', 'Greenhouse', 'Taleo / Oracle', 'Lever', 'iCIMS', 'BambooHR', 'Ashby'].map((ats) => (
              <a
                key={ats}
                href="#scanner-demo"
                className="opacity-80 hover:opacity-100 hover:text-cyan-300 transition underline-offset-4 hover:underline"
              >
                {ats}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POWER TOOLS SHOWCASE */}
      <section id="power-tools" className="px-4 sm:px-6 py-16 border-t border-zinc-800/80 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Built-In Career Superpowers
              </span>
              <StickerRizzBolt
                href="#studio"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenToolkit ? onOpenToolkit('cover-letter') : onStartBuilding();
                }}
                title="Try AuraCV Power Toolkit"
                className="-rotate-2 scale-90"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              More Than a Resume Builder
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Every tool runs 100% privately in your browser—no accounts, no paywalls, zero API limits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: 'Instant Cover Letter Builder',
                desc: 'Auto-generates a tailored cover letter from your live resume with Confident, Startup, Executive, or Academic tones + white PDF print.',
                icon: <Mail className="w-5 h-5 text-cyan-400" />,
                cta: 'Open Generator',
                onClick: () => (onOpenToolkit ? onOpenToolkit('cover-letter') : onStartBuilding()),
                accent: 'hover:border-cyan-400/60'
              },
              {
                title: 'Interview Prep Coach',
                desc: 'Turns your own skills, projects, and job history into tailored STAR behavioral & technical interview questions with pro tips.',
                icon: <MessageSquare className="w-5 h-5 text-purple-400" />,
                cta: 'Practice Now',
                onClick: () => (onOpenToolkit ? onOpenToolkit('interview') : onStartBuilding()),
                accent: 'hover:border-purple-400/60'
              },
              {
                title: 'Gen-Z Vibe Roast & Fit Meter',
                desc: 'Brutally honest, motivating roast checking passive filler, missing metrics, skim time, and whether you fit cleanly on 1 page.',
                icon: <Flame className="w-5 h-5 text-amber-400" />,
                cta: 'Roast My Resume',
                onClick: () => (onOpenToolkit ? onOpenToolkit('roast') : onStartBuilding()),
                accent: 'hover:border-amber-400/60'
              },
              {
                title: 'Multi-Resume Version Vault',
                desc: 'Save unlimited tailored versions for different job applications, duplicate snapshots, see ATS scores, and swap in 1 click.',
                icon: <FolderOpen className="w-5 h-5 text-lime-400" />,
                cta: 'Open Vault',
                onClick: () => (onOpenVault ? onOpenVault() : onStartBuilding()),
                accent: 'hover:border-lime-400/60'
              },
              {
                title: 'Undo / Redo + Shortcuts',
                desc: 'Full edit history right in the Studio with Ctrl+Z / Ctrl+Y keyboard shortcuts so you can experiment fearlessly.',
                icon: <Undo2 className="w-5 h-5 text-pink-400" />,
                cta: 'Launch Studio',
                onClick: onStartBuilding,
                accent: 'hover:border-pink-400/60'
              },
              {
                title: '70-Template Shuffle & Accents',
                desc: 'Hit Shuffle in the preview bar to cycle across all 70 ATS templates live, and swap accent colors with 1-click dots.',
                icon: <Shuffle className="w-5 h-5 text-cyan-300" />,
                cta: 'Try Shuffle',
                onClick: onStartBuilding,
                accent: 'hover:border-cyan-300/60'
              }
            ].map((tool) => (
              <button
                key={tool.title}
                type="button"
                onClick={tool.onClick}
                className={`text-left p-5 rounded-2xl bg-zinc-950 border border-zinc-800 ${tool.accent} transition flex flex-col justify-between gap-4 group`}
              >
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-black border border-zinc-800 flex items-center justify-center group-hover:scale-110 transition">
                    {tool.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-200 transition">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{tool.desc}</p>
                </div>
                <span className="text-xs font-bold text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition">
                  {tool.cta} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* TEMPLATES SHOWCASE SECTION */}
      <section id="templates" className="px-4 sm:px-6 py-16 bg-black border-t border-zinc-800/80">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <a href="#templates" className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition">
                  Curated Resume Gallery
                </a>
                <a href="#templates" className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition">
                  {TEMPLATE_CATALOG.length} ATS-Optimized Designs
                </a>
                <StickerAuraStamp
                  href="#jobs"
                  label={`${TEMPLATE_CATALOG.length} AESTHETIC DROPS`}
                  title="Jump to Role Presets"
                  className="rotate-2 scale-90"
                />
                <StickerZeroFlop
                  href="#templates"
                  title="70 ATS Templates Ready"
                  className="-rotate-2 scale-90"
                />
                <StickerNoLies
                  href="#templates"
                  title="70 Job-Specific Templates"
                  className="rotate-1 scale-90"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                Choose From {TEMPLATE_CATALOG.length} Job-Specific Templates
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
                Every template is structured with semantic HTML headings, readable typography, and strict linear reading orders for tech, finance, healthcare, legal, trades, creative, and academic roles.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2.5">
              {/* Search Box */}
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={templateSearch}
                  onChange={(e) => setTemplateSearch(e.target.value)}
                  placeholder="Search templates (e.g. Nurse, DevOps, CPA, Trades)..."
                  className="w-full pl-8 pr-3 py-2 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400 transition"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-800 self-start">
                {TEMPLATE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTemplates.map((tmpl) => (
              <div
                key={tmpl.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between hover:border-cyan-400/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)] transition group relative overflow-hidden"
              >
                {/* Visual Accent Top Bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 opacity-90"
                  style={{ backgroundColor: tmpl.color }}
                />

                <div>
                  <div className="flex items-center justify-between mb-2 mt-1">
                    <a
                      href="#studio"
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectTemplate(tmpl.id);
                      }}
                      className="font-bold text-base text-zinc-100 group-hover:text-cyan-300 hover:underline transition"
                    >
                      {tmpl.name}
                    </a>
                    <a
                      href="#scanner-demo"
                      className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-lime-400/10 text-lime-300 border border-lime-400/25 hover:bg-lime-400/20 transition shrink-0"
                    >
                      {tmpl.score}
                    </a>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-black text-zinc-400 border border-zinc-800">
                      {tmpl.cat}
                    </span>
                    <span className="text-[10px] font-semibold text-cyan-400">
                      {tmpl.badge}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {tmpl.desc}
                  </p>

                  {/* Template Key Highlights */}
                  <div className="space-y-1 mb-5">
                    {tmpl.features.map((feat, fIdx) => (
                      <div key={fIdx} className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-lime-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTemplate(tmpl.id)}
                  className="w-full py-2.5 bg-zinc-900 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition border border-zinc-800 group-hover:border-cyan-400/50 shadow-sm"
                >
                  Use This Template <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {filteredTemplates.length === 0 && (
              <div className="col-span-full py-12 text-center text-sm text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">
                No templates matched "{templateSearch}". Try another keyword or click <button type="button" onClick={() => { setTemplateSearch(''); setSelectedCategory('All'); }} className="text-cyan-400 underline ml-1">Show All {TEMPLATE_CATALOG.length}</button>.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ATS SCANNER DEMO SECTION */}
      <section id="scanner-demo" className="px-4 sm:px-6 py-16 border-t border-zinc-800/80 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
              <a href="#scanner-demo" className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition">
                Interactive ATS Algorithm Demo
              </a>
              <StickerRecruiterApproved
                href="#studio"
                onClick={(e) => {
                  e.preventDefault();
                  onStartBuilding();
                }}
                title="Open Live ATS Scanner in Studio"
                className="rotate-2 scale-90"
              />
              <StickerBigBrain
                href="#scanner-demo"
                title="Smart Keyword Analysis"
                className="-rotate-1 scale-90"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              See How ATS Scanners Parse Your Resume
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Select a target role below to preview how our real-time keyword matching algorithm benchmarks candidate profiles.
            </p>

            {/* Role Switcher */}
            <div className="inline-flex rounded-xl bg-zinc-950 p-1 border border-zinc-800 mt-5">
              {(['software', 'product', 'finance'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setDemoRole(r)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-lg capitalize transition ${
                    demoRole === r ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {r === 'software' ? 'Software Engineer' : r === 'product' ? 'Product Manager' : 'Financial Analyst'}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Target Benchmark</span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{currentDemo.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <span className="text-[10px] text-zinc-400 block font-semibold">Simulated Match</span>
                  <span className="text-2xl font-black text-lime-400">{currentDemo.score}%</span>
                </div>
                <a
                  href="#studio"
                  onClick={(e) => {
                    e.preventDefault();
                    onStartBuilding();
                  }}
                  title="Open Studio ATS Scanner"
                  className="w-12 h-12 rounded-xl bg-lime-400/15 border border-lime-400/30 hover:border-lime-400 hover:scale-105 flex items-center justify-center text-lime-400 transition"
                >
                  <ShieldCheck className="w-7 h-7" />
                </a>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                Extracted Keyword Tokens:
              </span>
              <div className="flex flex-wrap gap-2">
                {currentDemo.keywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                      kw.match
                        ? 'bg-lime-400/15 text-lime-300 border-lime-400/30'
                        : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {kw.match ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <span className="text-rose-400 font-bold">!</span>}
                    {kw.word}
                  </span>
                ))}
              </div>

              <p className="text-xs text-zinc-400 pt-2 italic">
                Analysis: {currentDemo.critique}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-end">
              <button
                type="button"
                onClick={onStartBuilding}
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-600 hover:brightness-110 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition"
              >
                Scan My Own Resume & Job Listing <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* JOB PROFILES SECTION */}
      <section id="jobs" className="px-4 sm:px-6 py-16 border-t border-zinc-800/80 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
              <a href="#jobs" className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition">
                Pre-Loaded Industry Presets
              </a>
              <StickerLockedIn
                href="#templates"
                title="Jump to 70 Templates"
                className="-rotate-2 scale-90"
              />
              <StickerOfferSzn
                href="#jobs"
                title="Pick a Role & Get Interviews"
                className="rotate-2 scale-90"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Select Your Role to Get Started Instantly
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Each profile includes real-world, high-impact quantifiable bullet points, industry-specific skills, and certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SAMPLE_PROFILES.map((profile) => (
              <div
                key={profile.id}
                className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                    {profile.category}
                  </div>
                  <div className="font-bold text-sm text-zinc-100 mb-1">
                    {profile.label}
                  </div>
                  <div className="text-[11px] text-zinc-400 line-clamp-2 mb-3">
                    {profile.data.personalInfo.summary}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProfile(profile.id)}
                  className="w-full py-1.5 bg-zinc-900 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 text-zinc-200 hover:text-white border border-zinc-800 font-medium text-xs rounded-lg transition text-center"
                >
                  Load & Customize
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW ATS WORKS COMPARISON */}
      <section id="how-it-works" className="px-4 sm:px-6 py-16 bg-black border-t border-zinc-800/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              The Science Behind Parseability
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Why Traditional Graphic Resumes Fail ATS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Bad Way */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-rose-900/60 space-y-4">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wider">
                <XCircle className="w-5 h-5" /> What Breaks Applicant Tracking Systems
              </div>
              <ul className="space-y-3 text-xs text-rose-200/90">
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><strong>Flattened Canvas / Images:</strong> Many graphic tools output images inside PDFs. ATS parsers find zero text to extract and reject the candidate automatically.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><strong>Non-Standard Headings:</strong> Using "My Journey" or "What I Do" confuses OCR engines searching for "Work Experience" and "Education".</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><strong>Nested Complex Tables:</strong> Taleo and Workday linear parsers jumble multi-column nested table cells out of chronological order.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span><strong>Missing Target Keywords:</strong> Failing to mention exact skills listed in the job description leads to ranking at the bottom of candidate search results.</span>
                </li>
              </ul>
            </div>

            {/* The AuraCV Solution */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-lime-500/40 space-y-4">
              <div className="flex items-center gap-2 text-lime-400 font-bold text-sm uppercase tracking-wider">
                <CheckCircle2 className="w-5 h-5" /> How AuraCV Guarantees 95%+ Scores
              </div>
              <ul className="space-y-3 text-xs text-zinc-200">
                <li className="flex items-start gap-2">
                  <span className="text-lime-400 font-bold">✓</span>
                  <span><strong>True Vector Text PDF:</strong> Outputs selectable, vector-rendered fonts with pure text streams and zero dark border artifacts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime-400 font-bold">✓</span>
                  <span><strong>Standard Industry Hierarchy:</strong> Strict semantic HTML (`h1`, `h2`, `ul`, `li`) mapped to recruiter taxonomy expectations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime-400 font-bold">✓</span>
                  <span><strong>Direct On-Page Editing:</strong> Click anywhere on the resume to type and edit live, with real-time score updates.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime-400 font-bold">✓</span>
                  <span><strong>Job Description Matcher:</strong> Paste any job listing to see exact matched vs missing technical keywords.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DESKTOP & MOBILE APP SECTION */}
      <section id="app-download" className="px-4 sm:px-6 py-16 border-t border-zinc-800/80 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
              <a href="#app-download" className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition">
                Desktop & Mobile App Experience
              </a>
              <StickerAuraStamp
                href="#app-download"
                onClick={(e) => {
                  if (onPromptInstall) {
                    e.preventDefault();
                    onPromptInstall();
                  }
                }}
                label="INSTALL AS APP"
                title="Install AuraCV App"
                className="-rotate-2 scale-90"
              />
              <StickerRizzBolt
                href="#app-download"
                onClick={(e) => {
                  if (onPromptInstall) {
                    e.preventDefault();
                    onPromptInstall();
                  }
                }}
                title="Launch Standalone PWA"
                className="rotate-2 scale-90"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Install AuraCV as a Standalone App
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Run AuraCV directly on Windows, macOS, Android, and iOS. Enjoy offline access, instant 1-click launching from your desktop or home screen, and zero browser tab distractions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Desktop Card */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <a
                    href="#install-desktop"
                    onClick={(e) => {
                      e.preventDefault();
                      onPromptInstall?.();
                    }}
                    title="Install Desktop App"
                    className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400 hover:scale-110 flex items-center justify-center text-cyan-400 transition"
                  >
                    <Laptop className="w-5 h-5" />
                  </a>
                  <a
                    href="#install-desktop"
                    onClick={(e) => {
                      e.preventDefault();
                      onPromptInstall?.();
                    }}
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20 transition"
                  >
                    Windows • macOS • Linux
                  </a>
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">Desktop Application</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  Install directly from Chrome or Edge into your Windows Start Menu, Taskbar, or Mac Dock. Runs in its own dedicated, pure-black window without browser URL bars.
                </p>
                <ul className="space-y-2 text-xs text-zinc-300 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-lime-400" />
                    <span>Instant launch from Windows Taskbar & Desktop</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-lime-400" />
                    <span>Full offline caching & local auto-saving</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-lime-400" />
                    <span>Direct True Vector PDF printing</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                {onPromptInstall && (
                  <button
                    type="button"
                    onClick={onPromptInstall}
                    className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <DownloadCloud className="w-4 h-4" /> Install Desktop App (Instant PWA)
                  </button>
                )}
                <a
                  href="https://github.com/Trikone69/Resume-Maker-/releases/tag/latest-windows"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-cyan-400/40 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
                >
                  <Laptop className="w-4 h-4" /> Download Windows .EXE (Direct)
                </a>
              </div>
            </div>

            {/* Mobile Card */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <a
                    href="#install-mobile"
                    onClick={(e) => {
                      e.preventDefault();
                      onPromptInstall?.();
                    }}
                    title="Install Mobile App"
                    className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:border-purple-400 hover:scale-110 flex items-center justify-center text-purple-400 transition"
                  >
                    <Smartphone className="w-5 h-5" />
                  </a>
                  <a
                    href="#install-mobile"
                    onClick={(e) => {
                      e.preventDefault();
                      onPromptInstall?.();
                    }}
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 transition"
                  >
                    Android • iPhone • iPad
                  </a>
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">Mobile Application</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  Install directly onto your phone's home screen. Edit resumes on the go with responsive touch-friendly controls and instant mobile PDF exports.
                </p>
                <ul className="space-y-2 text-xs text-zinc-300 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-lime-400" />
                    <span>Touch-optimized mobile dual-view switcher</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-lime-400" />
                    <span>Android 1-click Install & iOS Share-to-Home Screen</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-lime-400" />
                    <span>Zero app store downloads needed (Instant PWA)</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                {onPromptInstall && (
                  <button
                    type="button"
                    onClick={onPromptInstall}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:brightness-110 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <DownloadCloud className="w-4 h-4" /> Install Mobile App (Instant PWA)
                  </button>
                )}
                <a
                  href="https://github.com/Trikone69/Resume-Maker-/releases/tag/latest-apk"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-lime-300 border border-lime-400/40 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
                >
                  <Smartphone className="w-4 h-4" /> Download Android .APK (Direct)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="px-4 sm:px-6 py-16 border-t border-zinc-800/80 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between text-sm font-bold text-zinc-200 hover:text-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="px-6 py-16 text-center border-t border-zinc-800/80 bg-black relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <StickerPixelHeart
              href="#templates"
              title="Browse 70 Templates"
              className="w-9 h-9"
            />
            <StickerVibeCheck
              href="#how-it-works"
              title="ATS Vibe Check Passed"
              className="-rotate-2 scale-90"
            />
            <StickerMainCharacter
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                onStartBuilding();
              }}
              title="Open AuraCV Studio"
              className="rotate-1 scale-90"
            />
            <StickerChromeGlobe
              href="#app-download"
              title="Install Worldwide PWA App"
              className="w-9 h-9"
            />
            <StickerAuraCoin
              href="#scanner-demo"
              title="100% ATS Compliant"
              className="w-10 h-10"
            />
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Ready to Beat the ATS and Land Interviews?
          </h2>
          <p className="text-sm text-zinc-400">
            No signup required. No paywalls. Everything is auto-saved directly in your browser.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onStartBuilding}
              className="px-8 py-3.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 hover:brightness-110 text-white font-extrabold text-sm rounded-xl inline-flex items-center gap-2 shadow-[0_0_30px_rgba(168,85,247,0.35)] transition hover:scale-105"
            >
              Open AuraCV Studio Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-6 px-6 text-center text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-6xl mx-auto w-full bg-black">
        <a href="#top" className="flex items-center gap-2 hover:text-zinc-200 transition">
          <BrandLogo size="sm" />
          <span>AuraCV — Free & Open Source ATS Resume Studio. Tested on Workday, Taleo, Greenhouse & Lever.</span>
        </a>
        <div className="flex flex-wrap items-center justify-center gap-4 text-zinc-400">
          <a href="#templates" className="hover:text-white transition">Templates</a>
          <a href="#app-download" className="hover:text-cyan-300 transition">Get App</a>
          <a href="#jobs" className="hover:text-white transition">Presets</a>
          <a href="#scanner-demo" className="hover:text-white transition">ATS Scanner</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
          <a href="https://github.com/Trikone69/Resume-Maker-" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center gap-1">
            GitHub Repo <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </footer>
    </div>
  );
};
