import { TemplateId } from '../types/resume';

export type TemplateCategory =
  | 'All'
  | 'Tech'
  | 'Business'
  | 'Finance'
  | 'Design'
  | 'Healthcare'
  | 'Legal & Gov'
  | 'Trades & Ops'
  | 'Academic';

export type IndustryLayoutStyle =
  | 'classic-bar'
  | 'modern-accent'
  | 'minimal-grid'
  | 'serif-prestige'
  | 'mono-tech'
  | 'dual-header';

export interface IndustryVariantConfig {
  layout: IndustryLayoutStyle;
  defaultAccent: string;
  summaryLabel: string;
  skillsLabel: string;
  experienceLabel: string;
  projectsLabel: string;
  certsLabel: string;
  educationFirst?: boolean;
  certsFirst?: boolean;
  titlePlaceholder: string;
}

export interface TemplateCatalogItem {
  id: TemplateId;
  name: string;
  cat: Exclude<TemplateCategory, 'All'>;
  tag: string;
  score: string;
  desc: string;
  color: string;
  badge: string;
  features: string[];
  variantConfig?: IndustryVariantConfig;
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'All',
  'Tech',
  'Business',
  'Finance',
  'Design',
  'Healthcare',
  'Legal & Gov',
  'Trades & Ops',
  'Academic'
];

export const TEMPLATE_CATALOG: TemplateCatalogItem[] = [
  // === 20 CORE CURATED TEMPLATES ===
  {
    id: 'ats-classic',
    name: 'ATS Classic',
    cat: 'Business',
    tag: 'Highest ATS Compatibility',
    score: '99% ATS Friendly',
    desc: 'The gold-standard single-column layout. High contrast, standard headers, universally parsed by all ATS platforms.',
    color: '#0f172a',
    badge: 'Universal #1',
    features: ['Single-column sequential DOM', 'High contrast headings', 'Workday & Taleo tested']
  },
  {
    id: 'federal-usajobs',
    name: 'Federal Government & USAJOBS',
    cat: 'Legal & Gov',
    tag: 'OPM & Federal Standard',
    score: '99% ATS Friendly',
    desc: 'Official USAJOBS / OPM format with GS Series, Security Clearance, hours per week, supervisor contacts, and KSA competencies.',
    color: '#1e3a8a',
    badge: 'OPM USAJOBS',
    features: ['GS Series & Pay Grade', 'Active Clearance status', 'KSA narrative format']
  },
  {
    id: 'cybersecurity-infosec',
    name: 'Cybersecurity & SOC Defense',
    cat: 'Tech',
    tag: 'Infosec & SOC Lead',
    score: '99% ATS Friendly',
    desc: 'Designed for cybersecurity engineers and analysts with SIEM tooling matrix, threat defense callouts, and security certs.',
    color: '#0369a1',
    badge: 'SOC & Infosec',
    features: ['SIEM & Tooling matrix', 'Incident response metrics', 'Security certs callout']
  },
  {
    id: 'data-ai-scientist',
    name: 'Data Science & AI / ML Specialist',
    cat: 'Tech',
    tag: 'ML & Big Data',
    score: '98% ATS Friendly',
    desc: 'Highlights machine learning models, statistical evaluation metrics, big data pipelines, and Kaggle/research benchmarks.',
    color: '#059669',
    badge: 'AI & Machine Learning',
    features: ['Model evaluation metrics', 'Big data stack', 'Production ML deployments']
  },
  {
    id: 'entry-internship',
    name: 'Early Career & Campus Graduate',
    cat: 'Academic',
    tag: 'Students & Interns',
    score: '99% ATS Friendly',
    desc: 'Optimized for campus recruitment, internships, and new grads with education, capstone projects, and coursework upfront.',
    color: '#0284c7',
    badge: 'Students & Interns',
    features: ['Education & coursework first', 'Capstone project focus', 'High-impact GPA / honors']
  },
  {
    id: 'executive-board',
    name: 'C-Suite & Board of Directors',
    cat: 'Business',
    tag: 'CEO & Advisory Board',
    score: '99% ATS Friendly',
    desc: 'Prestige corporate leadership format highlighting enterprise governance, P&L ownership, M&A transactions, and shareholder return.',
    color: '#1e293b',
    badge: 'CEO & Advisory Board',
    features: ['Enterprise governance', 'P&L / EBITDA impact', 'Board directorships']
  },
  {
    id: 'ivy-league',
    name: 'Ivy League & Academic',
    cat: 'Academic',
    tag: 'Academic & Research CV',
    score: '99% ATS Friendly',
    desc: 'Prestigious Harvard & Oxford style. Classic serif typography with research, publications, grants, and honors hierarchy.',
    color: '#78350f',
    badge: 'Higher Ed & PhD',
    features: ['Distinguished serif font', 'Formal grants & research', 'Education-first layout']
  },
  {
    id: 'tech-lead',
    name: 'Tech Lead & Architect',
    cat: 'Tech',
    tag: 'Staff / Principal / Cloud',
    score: '99% ATS Friendly',
    desc: 'Engineered for senior engineers, cloud architects, and tech leads. Highlights system architecture, tech stacks, and scale.',
    color: '#0284c7',
    badge: 'Senior & Staff Dev',
    features: ['Tech stack matrix', 'Architecture callouts', 'GitHub & project links']
  },
  {
    id: 'startup-founder',
    name: 'Startup Founder & PM',
    cat: 'Business',
    tag: 'Product & Leadership',
    score: '98% ATS Friendly',
    desc: 'High-impact product leader format emphasizing business traction, ARR revenue growth, and strategic roadmap launches.',
    color: '#4f46e5',
    badge: 'Product & Growth',
    features: ['Revenue & metric highlights', 'Product launches', 'Strategic competencies']
  },
  {
    id: 'modern-sidebar',
    name: 'Modern Sidebar Hybrid',
    cat: 'Design',
    tag: 'Contemporary Dual-Tone',
    score: '97% ATS Friendly',
    desc: 'Sleek left meta rail for skills & education with linear ATS DOM reading order to ensure 100% crawler compatibility.',
    color: '#0f766e',
    badge: 'Contemporary',
    features: ['Two-tone balanced layout', 'Linear crawler stream', 'Skills & contact rail']
  },
  {
    id: 'minimalist-bold',
    name: 'Minimalist Bold',
    cat: 'Design',
    tag: 'Swiss Typographic',
    score: '99% ATS Friendly',
    desc: 'Swiss-inspired high-contrast black typography, strong geometric dividers, and spacious distraction-free layout.',
    color: '#000000',
    badge: 'Swiss Typographic',
    features: ['Bold uppercase headers', 'Generous whitespace', 'Maximum legibility']
  },
  {
    id: 'finance-corporate',
    name: 'Corporate & Finance',
    cat: 'Finance',
    tag: 'Banking & Investment',
    score: '99% ATS Friendly',
    desc: 'Crisp borders, high data density, structured financial deals alignment, and rigorous corporate hierarchy.',
    color: '#1e3a8a',
    badge: 'Wall Street Standard',
    features: ['High data density', 'Deal transaction format', 'Garamond / Serif option']
  },
  {
    id: 'legal-consulting',
    name: 'Legal & Consulting',
    cat: 'Legal & Gov',
    tag: 'Attorneys & Counsel',
    score: '99% ATS Friendly',
    desc: 'Designed for attorneys, MBB management consultants, and legal counsel with classic typography and case experience.',
    color: '#334155',
    badge: 'Partner / Counsel',
    features: ['Bar admission formatting', 'Case representation alignment', 'Authoritative layout']
  },
  {
    id: 'medical-clinical',
    name: 'Medical & Healthcare',
    cat: 'Healthcare',
    tag: 'Nursing & Clinical',
    score: '98% ATS Friendly',
    desc: 'Tailored for doctors, RNs, and clinical researchers with prominent board certifications, licensure, and telemetry focus.',
    color: '#0d9488',
    badge: 'Clinical / RN / MD',
    features: ['Licensure upfront', 'Clinical certifications block', 'Clean legible spacing']
  },
  {
    id: 'technical-grid',
    name: 'Technical / Developer',
    cat: 'Tech',
    tag: 'Engineers & DevOps',
    score: '98% ATS Friendly',
    desc: 'Built for software engineers and developers with clean monospace accents, tech matrix, and GitHub showcase.',
    color: '#0369a1',
    badge: 'Software & Dev',
    features: ['Code monospace touches', 'Structured skill grid', 'Open-source links']
  },
  {
    id: 'nordic-clean',
    name: 'Nordic Minimalist',
    cat: 'Design',
    tag: 'Modern Scandinavian',
    score: '97% ATS Friendly',
    desc: 'Scandinavian editorial minimalism with balanced spacing, light geometric rules, and effortless scan speed.',
    color: '#475569',
    badge: 'Editorial Clean',
    features: ['Airy typography', 'Precision rules', 'Balanced focal density']
  },
  {
    id: 'executive',
    name: 'Executive Leadership',
    cat: 'Business',
    tag: 'Directors & VP Level',
    score: '97% ATS Friendly',
    desc: 'Distinguished serif-inspired header with double rules, executive summary framing, and board-level prestige.',
    color: '#312e81',
    badge: 'Director & VP',
    features: ['Centered formal header', 'Strategic impact summary', 'Classic board styling']
  },
  {
    id: 'modern-clean',
    name: 'Modern Clean',
    cat: 'Tech',
    tag: 'Tech & Startup Favorite',
    score: '96% ATS Friendly',
    desc: 'Vibrant modern accent bars, pill skill chips, and clean timeline rules tailored for fast-growing companies.',
    color: '#0284c7',
    badge: 'Startup Favorite',
    features: ['Modern pill tags', 'Accent rule indicators', 'Scannable bullets']
  },
  {
    id: 'creative-minimal',
    name: 'Creative & Growth',
    cat: 'Design',
    tag: 'Marketing & Design',
    score: '95% ATS Friendly',
    desc: 'Stylized left bar, campaign metrics callout, and visual hierarchy designed for creatives and marketing leads.',
    color: '#be123c',
    badge: 'Growth & Design',
    features: ['Left accent rail', 'Portfolio links', 'Campaign focus']
  },
  {
    id: 'elegant-compact',
    name: 'Elegant Compact',
    cat: 'Business',
    tag: 'Dense 1-Page Layout',
    score: '92% ATS Friendly',
    desc: 'High-density semantic layout maximizing content per square inch while keeping every section cleanly parseable.',
    color: '#4338ca',
    badge: '1-Page Density',
    features: ['Space-efficient grid', 'Clean 1-page fit', 'Semantic flow']
  },

  // === 35 INDUSTRY-SPECIALIZED TEMPLATES (55 TOTAL) ===
  {
    id: 'devops-sre',
    name: 'DevOps & Site Reliability (SRE)',
    cat: 'Tech',
    tag: 'CI/CD & Kubernetes',
    score: '99% ATS Friendly',
    desc: 'Engineered for SREs, platform engineers, and DevOps leads highlighting SLA uptime, IaC, and cloud automation.',
    color: '#0891b2',
    badge: 'Cloud Infra',
    features: ['Uptime & SLA metrics', 'IaC & K8s stack grid', 'Incident automation focus'],
    variantConfig: {
      layout: 'mono-tech',
      defaultAccent: '#0891b2',
      summaryLabel: 'Infrastructure & Reliability Profile',
      skillsLabel: 'Cloud, Containers, CI/CD & Observability Stack',
      experienceLabel: 'Site Reliability & Platform Engineering Experience',
      projectsLabel: 'Automation, Terraform & Platform Initiatives',
      certsLabel: 'Cloud & Kubernetes Certifications',
      titlePlaceholder: 'Senior DevOps / Site Reliability Engineer'
    }
  },
  {
    id: 'cloud-solutions',
    name: 'Cloud Solutions Architect',
    cat: 'Tech',
    tag: 'AWS / GCP / Azure',
    score: '99% ATS Friendly',
    desc: 'Built for enterprise cloud architects designing multi-region networks, FinOps savings, and zero-trust migrations.',
    color: '#0284c7',
    badge: 'Multi-Cloud',
    features: ['Multi-region architecture', 'FinOps cost optimization', 'Enterprise cloud certs'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#0284c7',
      summaryLabel: 'Cloud Architecture Executive Summary',
      skillsLabel: 'Cloud Platforms, Security & Distributed Tooling',
      experienceLabel: 'Cloud Solutions & Enterprise Architecture Experience',
      projectsLabel: 'Reference Architectures & Cloud Migrations',
      certsLabel: 'AWS / Azure / GCP Certifications',
      titlePlaceholder: 'Principal Cloud Solutions Architect'
    }
  },
  {
    id: 'frontend-react',
    name: 'Frontend & UI Engineer',
    cat: 'Tech',
    tag: 'React / TypeScript / A11y',
    score: '98% ATS Friendly',
    desc: 'Crafted for frontend engineers emphasizing Core Web Vitals, WCAG accessibility, design systems, and micro-frontends.',
    color: '#6366f1',
    badge: 'Web & UI',
    features: ['Core Web Vitals wins', 'Design system ownership', 'Live portfolio & GitHub'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#6366f1',
      summaryLabel: 'Frontend Engineering Profile',
      skillsLabel: 'UI Frameworks, TypeScript, CSS & Web Performance',
      experienceLabel: 'Frontend & Product Engineering Experience',
      projectsLabel: 'Open Source, Design Systems & Web Apps',
      certsLabel: 'Web & Accessibility Credentials',
      titlePlaceholder: 'Senior Frontend Engineer (React / TypeScript)'
    }
  },
  {
    id: 'backend-distributed',
    name: 'Backend & Distributed Systems',
    cat: 'Tech',
    tag: 'High-QPS & Microservices',
    score: '99% ATS Friendly',
    desc: 'Tailored for backend engineers working on event streaming, low-latency APIs, database sharding, and throughput scale.',
    color: '#0f172a',
    badge: 'Scale & APIs',
    features: ['Latency & QPS benchmarks', 'Kafka / DB tuning focus', 'Clean engineering spec'],
    variantConfig: {
      layout: 'mono-tech',
      defaultAccent: '#0f172a',
      summaryLabel: 'Systems & Backend Engineering Overview',
      skillsLabel: 'Languages, Storage Engines, Messaging & Protocols',
      experienceLabel: 'Backend & Distributed Systems Experience',
      projectsLabel: 'Core Infrastructure & High-Throughput Systems',
      certsLabel: 'Systems & Engineering Credentials',
      titlePlaceholder: 'Staff Backend & Distributed Systems Engineer'
    }
  },
  {
    id: 'mobile-ios-android',
    name: 'Mobile App Developer (iOS / Android)',
    cat: 'Tech',
    tag: 'Swift / Kotlin / React Native',
    score: '98% ATS Friendly',
    desc: 'Designed for mobile engineers highlighting App Store ratings, crash-free sessions, offline sync, and frame performance.',
    color: '#2563eb',
    badge: 'iOS & Android',
    features: ['Crash-free session KPIs', 'Store links & downloads', 'Native & cross-platform stack'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#2563eb',
      summaryLabel: 'Mobile Engineering Profile',
      skillsLabel: 'Mobile SDKs, Native Frameworks & Release Tooling',
      experienceLabel: 'Mobile Application Development Experience',
      projectsLabel: 'Shipped App Store & Play Store Apps',
      certsLabel: 'Mobile Developer Certifications',
      titlePlaceholder: 'Senior Mobile Engineer (iOS / Android)'
    }
  },
  {
    id: 'qa-automation',
    name: 'QA & SDET Automation Engineer',
    cat: 'Tech',
    tag: 'Playwright / CI Testing',
    score: '99% ATS Friendly',
    desc: 'Structured for QA leads and SDETs focusing on test automation coverage, regression reduction, and load testing.',
    color: '#059669',
    badge: 'SDET & QA',
    features: ['Automation coverage %', 'E2E & API test suites', 'Zero-regression CI gates'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#059669',
      summaryLabel: 'Quality Engineering & Automation Summary',
      skillsLabel: 'Test Frameworks, CI/CD, API & Performance Testing',
      experienceLabel: 'QA & Test Automation Experience',
      projectsLabel: 'Test Harnesses & Quality Frameworks',
      certsLabel: 'ISTQB & Quality Certifications',
      titlePlaceholder: 'Lead SDET / QA Automation Engineer'
    }
  },
  {
    id: 'blockchain-web3',
    name: 'Blockchain & Smart Contract Dev',
    cat: 'Tech',
    tag: 'Solidity / Rust / DeFi',
    score: '98% ATS Friendly',
    desc: 'Tailored for protocol and smart contract engineers covering audits, gas optimization, EVM/Solana, and TVL security.',
    color: '#7c3aed',
    badge: 'Web3 & Protocol',
    features: ['Security audit callouts', 'Gas optimization wins', 'On-chain protocol links'],
    variantConfig: {
      layout: 'mono-tech',
      defaultAccent: '#7c3aed',
      summaryLabel: 'Protocol & Smart Contract Profile',
      skillsLabel: 'Smart Contracts, Cryptography, L1/L2 & Audit Tooling',
      experienceLabel: 'Blockchain & Protocol Engineering Experience',
      projectsLabel: 'Audited Contracts, DeFi & Protocol Contributions',
      certsLabel: 'Security Audits & Cryptography Credentials',
      titlePlaceholder: 'Senior Smart Contract / Protocol Engineer'
    }
  },
  {
    id: 'game-developer',
    name: 'Game Developer & Graphics Eng',
    cat: 'Tech',
    tag: 'Unreal / Unity / Shaders',
    score: '97% ATS Friendly',
    desc: 'Built for gameplay, rendering, and engine programmers highlighting frame budgets, C++/HLSL, and shipped titles.',
    color: '#dc2626',
    badge: 'Game Dev',
    features: ['Shipped titles & platforms', 'Frame time / FPS wins', 'Engine & shader stack'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#dc2626',
      summaryLabel: 'Game & Real-Time Graphics Profile',
      skillsLabel: 'Engines, Graphics APIs, Languages & Physics Tooling',
      experienceLabel: 'Game Development & Engine Experience',
      projectsLabel: 'Shipped Titles, Tech Demos & Shaders',
      certsLabel: 'Engine & Graphics Credentials',
      titlePlaceholder: 'Senior Gameplay & Graphics Engineer'
    }
  },
  {
    id: 'embedded-firmware',
    name: 'Embedded & Robotics Firmware',
    cat: 'Tech',
    tag: 'RTOS / C / Hardware',
    score: '99% ATS Friendly',
    desc: 'Engineered for firmware, IoT, and robotics specialists highlighting bare-metal C/C++, RTOS, CAN/SPI, and hardware bring-up.',
    color: '#0f766e',
    badge: 'Embedded & IoT',
    features: ['MCU / RTOS & protocols', 'Hardware bring-up focus', 'Memory & power metrics'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#0f766e',
      summaryLabel: 'Embedded Systems & Firmware Overview',
      skillsLabel: 'MCUs, RTOS, Bus Protocols, Lab & Firmware Stack',
      experienceLabel: 'Firmware & Embedded Engineering Experience',
      projectsLabel: 'Hardware Prototypes & Robotics Systems',
      certsLabel: 'Hardware & Safety Certifications',
      titlePlaceholder: 'Principal Embedded Firmware Engineer'
    }
  },
  {
    id: 'it-helpdesk-sysadmin',
    name: 'IT Systems Admin & Network Eng',
    cat: 'Tech',
    tag: 'Enterprise IT & SecOps',
    score: '99% ATS Friendly',
    desc: 'Clear operational resume for IT admins, network engineers, and tier-2/3 support highlighting ticket SLAs and MDM.',
    color: '#1d4ed8',
    badge: 'IT & Network',
    features: ['SLA resolution metrics', 'MDM, AD & Cisco stack', 'CompTIA / CCNA upfront'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#1d4ed8',
      summaryLabel: 'IT Infrastructure & Support Summary',
      skillsLabel: 'Networking, Identity, OS Administration & Hardware',
      experienceLabel: 'Systems Administration & IT Support Experience',
      projectsLabel: 'Infrastructure Rollouts & Endpoint Migrations',
      certsLabel: 'CompTIA, Cisco & Microsoft Certifications',
      certsFirst: true,
      titlePlaceholder: 'Systems Administrator & Network Engineer'
    }
  },
  {
    id: 'product-manager',
    name: 'Product Manager (B2B / SaaS)',
    cat: 'Business',
    tag: 'OKRs & Roadmaps',
    score: '99% ATS Friendly',
    desc: 'Built for PMs and Group PMs showcasing 0-to-1 launches, retention lift, ARR impact, and cross-functional discovery.',
    color: '#4f46e5',
    badge: 'Product Lead',
    features: ['ARR & adoption KPIs', '0-to-1 launch framing', 'Experimentation & OKRs'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#4f46e5',
      summaryLabel: 'Product Vision & Strategy Summary',
      skillsLabel: 'Product Strategy, Analytics, Discovery & Technical Stack',
      experienceLabel: 'Product Management Experience',
      projectsLabel: 'Key 0-to-1 Launches & Case Studies',
      certsLabel: 'Product Certifications',
      titlePlaceholder: 'Senior Product Manager — B2B SaaS'
    }
  },
  {
    id: 'project-scrum',
    name: 'Project Manager & Scrum Master',
    cat: 'Business',
    tag: 'PMP / Agile Delivery',
    score: '99% ATS Friendly',
    desc: 'Tailored for TPMs, PMPs, and Agile coaches tracking multi-million budgets, sprint velocity, and on-time milestones.',
    color: '#0369a1',
    badge: 'PMP & Agile',
    features: ['Budget & schedule KPIs', 'PMP / CSM upfront', 'Risk & stakeholder delivery'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#0369a1',
      summaryLabel: 'Program Delivery & Agile Leadership Summary',
      skillsLabel: 'Methodologies, Governance, Forecasting & Tooling',
      experienceLabel: 'Program & Project Management Experience',
      projectsLabel: 'Enterprise Transformation Programs',
      certsLabel: 'PMP, Scrum & Agile Certifications',
      certsFirst: true,
      titlePlaceholder: 'Senior Technical Project Manager (PMP, CSM)'
    }
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing & Performance',
    cat: 'Business',
    tag: 'ROAS / SEO / Growth',
    score: '98% ATS Friendly',
    desc: 'Designed for growth marketers, performance leads, and demand gen specialists highlighting ROAS, CAC/LTV, and pipeline.',
    color: '#db2777',
    badge: 'Growth & Ads',
    features: ['ROAS & CAC/LTV metrics', 'Paid, SEO & CRM stack', 'Pipeline attribution'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#db2777',
      summaryLabel: 'Growth & Performance Marketing Profile',
      skillsLabel: 'Acquisition Channels, Analytics, Attribution & Martech',
      experienceLabel: 'Marketing & Revenue Growth Experience',
      projectsLabel: 'Flagship Campaigns & Funnel Experiments',
      certsLabel: 'Google, Meta & HubSpot Certifications',
      titlePlaceholder: 'Head of Growth & Performance Marketing'
    }
  },
  {
    id: 'sales-account-exec',
    name: 'Enterprise Sales & Account Exec',
    cat: 'Business',
    tag: 'Quota & ARR Hunter',
    score: '99% ATS Friendly',
    desc: 'Built for AEs, SDRs, and VPs of Sales featuring quota attainment percentages, President’s Club, and enterprise ACV.',
    color: '#047857',
    badge: 'Revenue & AE',
    features: ['Quota % attainment bolded', 'ACV & President’s Club', 'MEDDPICC & CRM fluency'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#047857',
      summaryLabel: 'Revenue Track Record & Sales Executive Summary',
      skillsLabel: 'Sales Methodologies, Deal Execution & RevOps Stack',
      experienceLabel: 'Enterprise Sales & Quota Attainment History',
      projectsLabel: 'Landmark Enterprise Deals & Territory Expansions',
      certsLabel: 'Sales Methodology & Awards',
      titlePlaceholder: 'Enterprise Account Executive (142% Quota)'
    }
  },
  {
    id: 'hr-talent-recruiter',
    name: 'HR & Technical Recruiter',
    cat: 'Business',
    tag: 'Talent & People Ops',
    score: '99% ATS Friendly',
    desc: 'Crafted for HRBPs, talent acquisition leads, and people ops specialists focusing on time-to-hire, DE&I, and retention.',
    color: '#9333ea',
    badge: 'People & TA',
    features: ['Time-to-hire & offer rate', 'ATS / HRIS mastery', 'Employee retention impact'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#9333ea',
      summaryLabel: 'Talent Acquisition & People Operations Profile',
      skillsLabel: 'Full-Cycle Recruiting, HRIS, Sourcing & Compliance',
      experienceLabel: 'Human Resources & Recruiting Experience',
      projectsLabel: 'Hiring Sprints & People Programs',
      certsLabel: 'SHRM / HRCI Certifications',
      titlePlaceholder: 'Senior Technical Recruiter / People Partner'
    }
  },
  {
    id: 'operations-supply-chain',
    name: 'Operations & Supply Chain Lead',
    cat: 'Trades & Ops',
    tag: 'Lean Six Sigma & Logistics',
    score: '99% ATS Friendly',
    desc: 'Engineered for ops directors, procurement leads, and supply chain planners tracking OTIF, inventory turns, and cost savings.',
    color: '#b45309',
    badge: 'Supply Chain',
    features: ['Cost & OTIF benchmarks', 'Lean / Six Sigma certs', 'ERP & vendor ops'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#b45309',
      summaryLabel: 'Operations & Supply Chain Leadership Summary',
      skillsLabel: 'Logistics, ERP Systems, Lean Six Sigma & Procurement',
      experienceLabel: 'Operations & Supply Chain Experience',
      projectsLabel: 'Cost Reduction & Warehouse Optimization',
      certsLabel: 'APICS, CSCP & Six Sigma Certifications',
      titlePlaceholder: 'Director of Supply Chain & Operations'
    }
  },
  {
    id: 'accountant-cpa',
    name: 'CPA & Corporate Accounting',
    cat: 'Finance',
    tag: 'GAAP / Audit / Tax',
    score: '99% ATS Friendly',
    desc: 'Precision-aligned layout for CPAs, controllers, and tax managers featuring close-cycle speed, SOX, and audit readiness.',
    color: '#1e3a8a',
    badge: 'CPA & Audit',
    features: ['CPA licensure upfront', 'GAAP / IFRS & SOX focus', 'Clean financial hierarchy'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#1e3a8a',
      summaryLabel: 'Accounting & Financial Reporting Summary',
      skillsLabel: 'Accounting Standards, ERP Platforms, Tax & Audit Controls',
      experienceLabel: 'Public & Corporate Accounting Experience',
      projectsLabel: 'Audit Readiness, ERP Close & Tax Initiatives',
      certsLabel: 'CPA License & Regulatory Credentials',
      certsFirst: true,
      titlePlaceholder: 'Senior Accountant / Controller (CPA)'
    }
  },
  {
    id: 'investment-banking',
    name: 'Investment Banking & Private Equity',
    cat: 'Finance',
    tag: 'M&A Deal Sheet',
    score: '99% ATS Friendly',
    desc: 'Wall Street standard format crafted for IB analysts, associates, and PE professionals with M&A deal sheets & LBO modeling.',
    color: '#0f172a',
    badge: 'IB & PE Deal Sheet',
    features: ['Transaction deal framing', 'LBO / DCF valuation stack', 'Classic prestige serif'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#0f172a',
      summaryLabel: 'Transaction & Financial Advisory Profile',
      skillsLabel: 'Valuation Modeling, Capital Markets & Financial Tools',
      experienceLabel: 'Investment Banking & Transaction Experience',
      projectsLabel: 'Selected M&A & Financing Transactions',
      certsLabel: 'FINRA Licenses & CFA Progress',
      titlePlaceholder: 'Investment Banking Associate — M&A'
    }
  },
  {
    id: 'real-estate-broker',
    name: 'Real Estate & Property Portfolio',
    cat: 'Finance',
    tag: 'Brokerage & CRE',
    score: '98% ATS Friendly',
    desc: 'Tailored for commercial/residential brokers and asset managers spotlighting closing volume, NOI growth, and cap rates.',
    color: '#115e59',
    badge: 'CRE & Brokerage',
    features: ['Closed volume & NOI KPIs', 'State license callout', 'Leasing & asset management'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#115e59',
      summaryLabel: 'Real Estate Portfolio & Brokerage Profile',
      skillsLabel: 'Acquisitions, Underwriting, Leasing & Asset Management',
      experienceLabel: 'Real Estate & Portfolio Management Experience',
      projectsLabel: 'Representative Closings & Development Deals',
      certsLabel: 'Broker Licenses & Real Estate Credentials',
      titlePlaceholder: 'Commercial Real Estate Broker & Asset Manager'
    }
  },
  {
    id: 'ux-ui-designer',
    name: 'UX / UI Product Designer',
    cat: 'Design',
    tag: 'Figma & Design Systems',
    score: '98% ATS Friendly',
    desc: 'Clean, ATS-safe resume for product designers spotlighting usability lifts, Figma component systems, and live case studies.',
    color: '#7c3aed',
    badge: 'UX / UI Design',
    features: ['ATS-safe creative grid', 'Conversion & UX metrics', 'Portfolio link prominent'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#7c3aed',
      summaryLabel: 'Product Design & User Experience Philosophy',
      skillsLabel: 'Design Systems, Prototyping, User Research & Tools',
      experienceLabel: 'UX / UI Product Design Experience',
      projectsLabel: 'Selected Case Studies & Design Systems',
      certsLabel: 'Design & Accessibility Credentials',
      titlePlaceholder: 'Senior Product Designer (UX / UI)'
    }
  },
  {
    id: 'graphic-brand-designer',
    name: 'Brand & Visual Art Director',
    cat: 'Design',
    tag: 'Identity & Motion',
    score: '97% ATS Friendly',
    desc: 'High-taste editorial layout for visual designers and art directors that stays 100% text-parseable for agency ATS.',
    color: '#be185d',
    badge: 'Art Direction',
    features: ['Clean text-first portfolio', 'Campaign & brand rollouts', 'Agency & in-house ready'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#be185d',
      summaryLabel: 'Creative Direction & Visual Identity Profile',
      skillsLabel: 'Brand Systems, Adobe Creative Cloud, Motion & Print',
      experienceLabel: 'Brand Design & Art Direction Experience',
      projectsLabel: 'Brand Rebrands & Visual Campaigns',
      certsLabel: 'Awards & Design Recognition',
      titlePlaceholder: 'Brand & Visual Art Director'
    }
  },
  {
    id: 'video-creator-editor',
    name: 'Video Editor & Creator Producer',
    cat: 'Design',
    tag: 'Premiere / Retention / Views',
    score: '97% ATS Friendly',
    desc: 'Built for video editors, creative producers, and social storytellers highlighting view volume, retention curves, and reels.',
    color: '#e11d48',
    badge: 'Video & Creator',
    features: ['Views & retention metrics', 'NLE & motion stack', 'Reel & channel links'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#e11d48',
      summaryLabel: 'Video Production & Post-Production Profile',
      skillsLabel: 'Editing, Color Grading, Motion Graphics & Sound',
      experienceLabel: 'Video Editing & Creative Production Experience',
      projectsLabel: 'Viral Campaigns, Reels & Long-Form Cuts',
      certsLabel: 'Production Credits & Certifications',
      titlePlaceholder: 'Lead Video Editor & Creative Producer'
    }
  },
  {
    id: 'content-copywriter',
    name: 'UX Writer & Copy Strategist',
    cat: 'Design',
    tag: 'SEO & Conversion Copy',
    score: '99% ATS Friendly',
    desc: 'Editorial typography crafted for UX writers, copywriters, and content leads showing organic traffic and conversion lift.',
    color: '#334155',
    badge: 'Content & Copy',
    features: ['Editorial serif/sans mix', 'CTR & organic traffic KPIs', 'Published clips links'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#334155',
      summaryLabel: 'Content Strategy & Editorial Voice Summary',
      skillsLabel: 'UX Writing, Brand Voice, SEO & Content Systems',
      experienceLabel: 'Copywriting & Content Design Experience',
      projectsLabel: 'Published Campaigns & Style Guides',
      certsLabel: 'Editorial Awards & Credentials',
      titlePlaceholder: 'Senior UX Writer & Copy Strategist'
    }
  },
  {
    id: 'journalism-pr-comms',
    name: 'Journalism, PR & Media Comms',
    cat: 'Design',
    tag: 'Press & Public Relations',
    score: '99% ATS Friendly',
    desc: 'Structured for journalists, PR managers, and comms leads featuring tier-1 press placements, crisis comms, and bylines.',
    color: '#0f172a',
    badge: 'PR & Media',
    features: ['Tier-1 press hits focus', 'Byline & media kit links', 'Crisis & exec comms'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#0f172a',
      summaryLabel: 'Communications & Media Relations Profile',
      skillsLabel: 'Media Strategy, Crisis Comms, Press Pitching & Tools',
      experienceLabel: 'Public Relations & Editorial Experience',
      projectsLabel: 'Featured Bylines & Press Campaigns',
      certsLabel: 'Journalism Awards & Memberships',
      titlePlaceholder: 'Senior PR & Corporate Communications Lead'
    }
  },
  {
    id: 'biotech-pharma',
    name: 'Biotech, Clinical Trials & R&D',
    cat: 'Healthcare',
    tag: 'FDA / GMP / Wet Lab',
    score: '99% ATS Friendly',
    desc: 'Built for clinical research associates, biochemists, and pharma leads featuring Phase I-III trials, GMP/GLP, and assays.',
    color: '#0d9488',
    badge: 'Biotech & R&D',
    features: ['Clinical phase framing', 'GMP / FDA compliance', 'Assay & lab instrumentation'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#0d9488',
      summaryLabel: 'Biotech R&D & Clinical Research Summary',
      skillsLabel: 'Assays, Clinical Protocols, Regulatory & Lab Instruments',
      experienceLabel: 'Biotechnology & Clinical Research Experience',
      projectsLabel: 'Peer-Reviewed Studies & Trial Milestones',
      certsLabel: 'GCP, Biosafety & Regulatory Certifications',
      titlePlaceholder: 'Senior Clinical Research Scientist'
    }
  },
  {
    id: 'pharmacist-dental',
    name: 'Pharmacy & Dental Practice',
    cat: 'Healthcare',
    tag: 'PharmD / DDS / Patient Care',
    score: '99% ATS Friendly',
    desc: 'Clinical template for pharmacists, dentists, and allied health specialists placing board licensure and patient care upfront.',
    color: '#0284c7',
    badge: 'PharmD & DDS',
    features: ['State license upfront', 'Formulary & patient metrics', 'DEA / NPI ready'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#0284c7',
      summaryLabel: 'Clinical Practice & Patient Care Summary',
      skillsLabel: 'Clinical Interventions, EHR/Dispensing & Compliance',
      experienceLabel: 'Clinical Pharmacy / Practice Experience',
      projectsLabel: 'Quality Improvement & Patient Programs',
      certsLabel: 'State Licensure & Board Certifications',
      certsFirst: true,
      titlePlaceholder: 'Clinical Pharmacist (PharmD, BCPS)'
    }
  },
  {
    id: 'fitness-sports-coach',
    name: 'Sports Performance & Wellness',
    cat: 'Healthcare',
    tag: 'CSCS / Rehab / Coaching',
    score: '98% ATS Friendly',
    desc: 'Designed for strength coaches, physical therapists, and athletic trainers highlighting rehab outcomes and NSCA/ACSM certs.',
    color: '#ea580c',
    badge: 'Sports & Rehab',
    features: ['CSCS / PT certs upfront', 'Athlete recovery metrics', 'Program design focus'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#ea580c',
      summaryLabel: 'Athletic Performance & Wellness Philosophy',
      skillsLabel: 'Biomechanics, Rehab Programming & Assessment Tools',
      experienceLabel: 'Coaching & Clinical Wellness Experience',
      projectsLabel: 'Team Conditioning & Recovery Programs',
      certsLabel: 'NSCA / ACSM / CPR Licensure',
      certsFirst: true,
      titlePlaceholder: 'Director of Sports Performance (CSCS)'
    }
  },
  {
    id: 'teacher-educator',
    name: 'K-12 Teacher & Curriculum Lead',
    cat: 'Academic',
    tag: 'Pedagogy & Classroom',
    score: '99% ATS Friendly',
    desc: 'Tailored for K-12 teachers, instructional coaches, and principals emphasizing test gains, IEP differentiation, and licensure.',
    color: '#2563eb',
    badge: 'K-12 Educator',
    features: ['Teaching license upfront', 'Student growth metrics', 'Curriculum & EdTech'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#2563eb',
      summaryLabel: 'Teaching Philosophy & Instructional Leadership',
      skillsLabel: 'Pedagogy, Differentiation, Classroom Tech & Assessment',
      experienceLabel: 'Teaching & Curriculum Experience',
      projectsLabel: 'Curriculum Initiatives & Extracurriculars',
      certsLabel: 'State Teaching Credentials & Endorsements',
      certsFirst: true,
      titlePlaceholder: 'Lead STEM Educator & Curriculum Specialist'
    }
  },
  {
    id: 'university-professor',
    name: 'Faculty & Postdoc CV',
    cat: 'Academic',
    tag: 'Tenure-Track & Grants',
    score: '99% ATS Friendly',
    desc: 'Structured academic CV for lecturers, postdocs, and faculty highlighting degrees, research grants, and peer-reviewed work.',
    color: '#78350f',
    badge: 'Academic CV',
    features: ['Education upfront', 'Grant funding & citations', 'Classic Garamond feel'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#78350f',
      summaryLabel: 'Research Agenda & Academic Appointments',
      skillsLabel: 'Research Methods, Lab Instrumentation & Teaching Areas',
      experienceLabel: 'Academic Appointments & Teaching Experience',
      projectsLabel: 'Funded Grants & Peer-Reviewed Publications',
      certsLabel: 'Fellowships & Academic Honors',
      educationFirst: true,
      titlePlaceholder: 'Assistant Professor / Postdoctoral Fellow'
    }
  },
  {
    id: 'nonprofit-grant-writer',
    name: 'Nonprofit & Grant Director',
    cat: 'Legal & Gov',
    tag: '501(c)(3) & Fundraising',
    score: '99% ATS Friendly',
    desc: 'Built for nonprofit leaders, grant writers, and impact directors spotlighting donor retention, grants won, and community ROI.',
    color: '#059669',
    badge: 'Nonprofit Impact',
    features: ['Grant dollars raised', 'Donor & board stewardship', 'Program impact KPIs'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#059669',
      summaryLabel: 'Mission Leadership & Fundraising Summary',
      skillsLabel: 'Grant Writing, Donor CRM, 501(c)(3) Governance & Impact',
      experienceLabel: 'Nonprofit Leadership & Development Experience',
      projectsLabel: 'Funded Proposals & Community Programs',
      certsLabel: 'Fundraising & Nonprofit Credentials',
      titlePlaceholder: 'Director of Development & Grant Strategy'
    }
  },
  {
    id: 'hospitality-culinary',
    name: 'Hospitality, Hotel & Culinary Lead',
    cat: 'Trades & Ops',
    tag: 'RevPAR & Culinary Ops',
    score: '98% ATS Friendly',
    desc: 'Tailored for hotel GMs, executive chefs, and event directors highlighting RevPAR, food-cost control, and guest NPS scores.',
    color: '#b45309',
    badge: 'Hospitality & Chef',
    features: ['RevPAR & food cost %', 'Guest satisfaction NPS', 'ServSafe / liquor certs'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#b45309',
      summaryLabel: 'Hospitality Leadership & Guest Experience Profile',
      skillsLabel: 'P&L Control, POS/PMS Systems, Culinary & Event Ops',
      experienceLabel: 'Hospitality & Culinary Management Experience',
      projectsLabel: 'Property Openings & Signature Events',
      certsLabel: 'Food Safety & Hospitality Certifications',
      titlePlaceholder: 'General Manager / Executive Culinary Director'
    }
  },
  {
    id: 'retail-customer-success',
    name: 'Customer Success & Retail Lead',
    cat: 'Business',
    tag: 'CSAT / NRR / Churn',
    score: '99% ATS Friendly',
    desc: 'Engineered for Customer Success Managers and multi-unit retail leaders tracking Net Revenue Retention, CSAT, and churn.',
    color: '#0284c7',
    badge: 'Customer Success',
    features: ['NRR & churn reduction', 'CSAT / NPS highlights', 'Executive QBR ownership'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#0284c7',
      summaryLabel: 'Customer Retention & Account Growth Summary',
      skillsLabel: 'Customer Lifecycle, Gainsight/CRM, QBRs & Escalations',
      experienceLabel: 'Customer Success & Account Management Experience',
      projectsLabel: 'Onboarding Playbooks & Expansion Initiatives',
      certsLabel: 'CS & Leadership Certifications',
      titlePlaceholder: 'Senior Customer Success Manager (118% NRR)'
    }
  },
  {
    id: 'trades-electrical-hvac',
    name: 'Skilled Trades (Electrical / HVAC / Mech)',
    cat: 'Trades & Ops',
    tag: 'OSHA-30 & Licensure',
    score: '99% ATS Friendly',
    desc: 'No-fluff, ultra-readable layout for master electricians, HVAC technicians, and mechanical leads with licenses upfront.',
    color: '#d97706',
    badge: 'Skilled Trades',
    features: ['OSHA & trade licenses first', 'Blueprint & NEC/EPA specs', 'Zero-incident safety record'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#d97706',
      summaryLabel: 'Trade Specialization & Field Safety Overview',
      skillsLabel: 'Equipment, Diagnostics, Codes (NEC/EPA) & Blueprints',
      experienceLabel: 'Field Installation & Maintenance Experience',
      projectsLabel: 'Major Commercial & Industrial Builds',
      certsLabel: 'State Trade Licenses, EPA & OSHA Certifications',
      certsFirst: true,
      titlePlaceholder: 'Master Electrician / Commercial HVAC Lead'
    }
  },
  {
    id: 'aviation-pilot-logistics',
    name: 'Aviation, Flight & Fleet Ops',
    cat: 'Trades & Ops',
    tag: 'FAA ATP & Flight Hours',
    score: '99% ATS Friendly',
    desc: 'Precision format for commercial pilots, dispatchers, and fleet managers highlighting FAA type ratings, flight hours, and safety.',
    color: '#1e40af',
    badge: 'Aviation & Fleet',
    features: ['FAA ratings & hours first', 'Safety zero-incident focus', 'Clean cockpit precision'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#1e40af',
      summaryLabel: 'Flight Operations & Safety Qualifications',
      skillsLabel: 'Aircraft Type Ratings, Avionics, Dispatch & Regulations',
      experienceLabel: 'Flight Operations & Aviation Experience',
      projectsLabel: 'Checkride, Fleet & Safety Initiatives',
      certsLabel: 'FAA Licenses, Medical Class & Type Ratings',
      certsFirst: true,
      titlePlaceholder: 'Commercial Captain / Flight Operations Lead (ATP)'
    }
  },
  {
    id: 'freelance-consultant',
    name: 'Freelance Fractional & Solopreneur',
    cat: 'Business',
    tag: 'Fractional & Advisory',
    score: '98% ATS Friendly',
    desc: 'Designed for fractional executives, independent contractors, and multi-client consultants showcasing retainer outcomes.',
    color: '#6d28d9',
    badge: 'Fractional / Indie',
    features: ['Client retainer framing', 'Multi-industry ROI wins', 'Portfolio & booking link'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#6d28d9',
      summaryLabel: 'Fractional Advisory & Independent Practice',
      skillsLabel: 'Advisory Domains, Tooling & Engagement Deliverables',
      experienceLabel: 'Client Engagements & Fractional Leadership',
      projectsLabel: 'Featured Client Case Studies & Outcomes',
      certsLabel: 'Advisory Credentials & Affiliations',
      titlePlaceholder: 'Fractional Strategy & Operations Consultant'
    }
  },
  {
    id: 'mechanical-engineer',
    name: 'Mechanical & CAD Design Engineer',
    cat: 'Trades & Ops',
    tag: 'SolidWorks / GD&T / FEA',
    score: '99% ATS Friendly',
    desc: 'Built for mechanical engineers showcasing CAD assemblies, FEA/CFD simulations, DFMA cost reductions, and PE licensure.',
    color: '#0f766e',
    badge: 'Mechanical Eng',
    features: ['CAD / FEA tooling matrix', 'DFMA & yield metrics', 'PE / FE licensure ready'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#0f766e',
      summaryLabel: 'Mechanical Engineering & Design Summary',
      skillsLabel: 'CAD / CAE, GD&T, Manufacturing & Testing Stack',
      experienceLabel: 'Mechanical Engineering & R&D Experience',
      projectsLabel: 'Prototypes, Assemblies & Patent Filings',
      certsLabel: 'PE / FE License & Engineering Credentials',
      titlePlaceholder: 'Senior Mechanical Design Engineer (PE)'
    }
  },
  {
    id: 'civil-structural-engineer',
    name: 'Civil & Structural Engineer',
    cat: 'Trades & Ops',
    tag: 'AutoCAD / Revit / PE',
    score: '99% ATS Friendly',
    desc: 'Structured for civil, structural, and geotechnical engineers emphasizing infrastructure projects, code compliance, and PE stamps.',
    color: '#475569',
    badge: 'Civil & Structural',
    features: ['PE license upfront', 'Project budget & scale', 'ASCE / IBC code mastery'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#475569',
      summaryLabel: 'Civil & Structural Engineering Qualifications',
      skillsLabel: 'Structural Analysis, BIM / CAD, Codes & Site Ops',
      experienceLabel: 'Infrastructure & Structural Engineering Experience',
      projectsLabel: 'Major Bridges, Buildings & Municipal Projects',
      certsLabel: 'PE / SE Licensure & LEED Certifications',
      certsFirst: true,
      titlePlaceholder: 'Lead Structural Engineer (PE, SE)'
    }
  },
  {
    id: 'aerospace-defense-engineer',
    name: 'Aerospace & Defense Systems',
    cat: 'Tech',
    tag: 'Propulsion / Avionics / Clearance',
    score: '99% ATS Friendly',
    desc: 'Engineered for aerospace, propulsion, and defense engineers highlighting DO-178C, systems safety, and clearance eligibility.',
    color: '#1e3a8a',
    badge: 'Aerospace',
    features: ['Security clearance callout', 'Mission-critical testing', 'DO-178C / AS9100 ready'],
    variantConfig: {
      layout: 'mono-tech',
      defaultAccent: '#1e3a8a',
      summaryLabel: 'Aerospace Systems & Clearance Summary',
      skillsLabel: 'Flight Systems, Simulation, Standards & Verification',
      experienceLabel: 'Aerospace & Defense Engineering Experience',
      projectsLabel: 'Launch Vehicles, Avionics & Flight Test Programs',
      certsLabel: 'Clearance Status & Engineering Credentials',
      certsFirst: true,
      titlePlaceholder: 'Senior Aerospace Systems Engineer'
    }
  },
  {
    id: 'chemical-materials-engineer',
    name: 'Chemical & Materials Scientist',
    cat: 'Healthcare',
    tag: 'Process / Polymers / Lab',
    score: '99% ATS Friendly',
    desc: 'Tailored for chemical, process, and materials engineers focusing on plant yield, scale-up safety, and characterization tools.',
    color: '#0e7490',
    badge: 'ChemE & Materials',
    features: ['Process yield & safety KPIs', 'Pilot-to-plant scale-up', 'Lab instrumentation grid'],
    variantConfig: {
      layout: 'minimal-grid',
      defaultAccent: '#0e7490',
      summaryLabel: 'Chemical & Process Engineering Profile',
      skillsLabel: 'Process Modeling, Characterization, Safety & Materials',
      experienceLabel: 'Process Engineering & Laboratory Experience',
      projectsLabel: 'Scale-Up Projects, Formulations & Patents',
      certsLabel: 'OSHA PSM, Six Sigma & Safety Credentials',
      titlePlaceholder: 'Process & Materials Engineering Lead'
    }
  },
  {
    id: 'architecture-interior-design',
    name: 'Architect & Interior Designer',
    cat: 'Design',
    tag: 'Revit / Rhino / AIA',
    score: '98% ATS Friendly',
    desc: 'Refined editorial layout for architects and interior designers keeping portfolio links and AIA/NCIDQ credentials crystal clear.',
    color: '#27272a',
    badge: 'Architecture',
    features: ['AIA / NCIDQ credentials', 'BIM & Revit software stack', 'Portfolio & sq. ft. scope'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#27272a',
      summaryLabel: 'Architectural Practice & Design Vision',
      skillsLabel: 'BIM / CAD, Rendering, Sustainability & Code Compliance',
      experienceLabel: 'Architectural & Interior Design Experience',
      projectsLabel: 'Built Works, Competitions & Masterplans',
      certsLabel: 'AIA Licensure, LEED AP & NCIDQ Credentials',
      titlePlaceholder: 'Licensed Project Architect (AIA, LEED AP)'
    }
  },
  {
    id: 'ecommerce-shopify-lead',
    name: 'E-Commerce & DTC Growth Lead',
    cat: 'Business',
    tag: 'Shopify / CRO / Retention',
    score: '98% ATS Friendly',
    desc: 'Tailored for Shopify operators, marketplace managers, and DTC leads highlighting GMV, conversion rate, and email/SMS LTV.',
    color: '#16a34a',
    badge: 'DTC & E-Comm',
    features: ['GMV & AOV growth KPIs', 'Klaviyo / Meta / CRO stack', 'Marketplace scaling wins'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#16a34a',
      summaryLabel: 'E-Commerce Growth & Merchandising Profile',
      skillsLabel: 'Storefront Ops, CRO, Retention, Paid & Analytics',
      experienceLabel: 'DTC & E-Commerce Leadership Experience',
      projectsLabel: 'Store Launches & Peak-Season Campaigns',
      certsLabel: 'Shopify, Klaviyo & Analytics Certifications',
      titlePlaceholder: 'Director of E-Commerce & DTC Growth'
    }
  },
  {
    id: 'music-audio-producer',
    name: 'Audio Engineer & Music Producer',
    cat: 'Design',
    tag: 'Mixing / Dolby Atmos / Sync',
    score: '97% ATS Friendly',
    desc: 'Sleek text-parseable resume for sound designers, mixing engineers, and producers showcasing credits, streams, and DAW mastery.',
    color: '#9333ea',
    badge: 'Audio & Music',
    features: ['Discography & credits', 'DAW & hardware console list', 'Streaming & sync links'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#9333ea',
      summaryLabel: 'Audio Production & Sound Design Profile',
      skillsLabel: 'DAWs, Mixing/Mastering, Spatial Audio & Studio Gear',
      experienceLabel: 'Studio, Live Sound & Production Experience',
      projectsLabel: 'Selected Releases, Film Scores & Sync Credits',
      certsLabel: 'Awards, Guild Credits & Certifications',
      titlePlaceholder: 'Lead Audio Engineer & Music Producer'
    }
  },
  {
    id: 'psychologist-therapist',
    name: 'Psychologist & Licensed Therapist',
    cat: 'Healthcare',
    tag: 'LPC / LCSW / CBT',
    score: '99% ATS Friendly',
    desc: 'Warm, structured clinical resume for counselors, psychologists, and social workers with state licensure and modalities upfront.',
    color: '#0d9488',
    badge: 'Mental Health',
    features: ['Licensure & NPI upfront', 'CBT / DBT / EMDR modalities', 'Caseload & outcome focus'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#0d9488',
      summaryLabel: 'Clinical Practice & Therapeutic Approach',
      skillsLabel: 'Modalities, Diagnostic Assessments, EHR & Ethics',
      experienceLabel: 'Clinical Therapy & Counseling Experience',
      projectsLabel: 'Group Programs, Workshops & Research',
      certsLabel: 'State Licensure, Board Certs & Trainings',
      certsFirst: true,
      titlePlaceholder: 'Licensed Clinical Psychologist / LCSW'
    }
  },
  {
    id: 'veterinary-animal-care',
    name: 'Veterinarian & Animal Care Lead',
    cat: 'Healthcare',
    tag: 'DVM / Vet Tech / Surgery',
    score: '99% ATS Friendly',
    desc: 'Clean clinical format for DVMs, veterinary technicians, and shelter directors highlighting licensure, procedures, and client care.',
    color: '#059669',
    badge: 'Veterinary',
    features: ['DVM / CVT license upfront', 'Surgical & triage metrics', 'Client education focus'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#059669',
      summaryLabel: 'Veterinary Medicine & Animal Welfare Profile',
      skillsLabel: 'Diagnostics, Surgery, Anesthesia & Practice Software',
      experienceLabel: 'Clinical Veterinary & Hospital Experience',
      projectsLabel: 'Clinic Protocols & Community Outreach',
      certsLabel: 'State Licensure, DEA & Fear Free Certifications',
      certsFirst: true,
      titlePlaceholder: 'Associate Veterinarian (DVM)'
    }
  },
  {
    id: 'paralegal-legal-assistant',
    name: 'Paralegal & Legal Operations',
    cat: 'Legal & Gov',
    tag: 'Discovery / CLM / Docket',
    score: '99% ATS Friendly',
    desc: 'Precision-formatted layout for paralegals, contract managers, and legal ops specialists highlighting e-discovery and filings.',
    color: '#334155',
    badge: 'Paralegal',
    features: ['E-Discovery & CLM tools', 'Case volume & filing speed', 'Notary / NALA creds'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#334155',
      summaryLabel: 'Legal Support & Contract Operations Summary',
      skillsLabel: 'Legal Research, E-Discovery, CLM & Court Filings',
      experienceLabel: 'Paralegal & Legal Operations Experience',
      projectsLabel: 'Major Trials, Closings & Compliance Audits',
      certsLabel: 'Paralegal Certifications & Notary Commission',
      titlePlaceholder: 'Senior Litigation Paralegal & Legal Ops'
    }
  },
  {
    id: 'first-responder-law-enforcement',
    name: 'Public Safety, EMT & Law Enforcement',
    cat: 'Legal & Gov',
    tag: 'EMT / Paramedic / POST',
    score: '99% ATS Friendly',
    desc: 'High-clarity format for firefighters, paramedics, EMTs, and officers placing certifications, response records, and training first.',
    color: '#b91c1c',
    badge: 'Public Safety',
    features: ['EMT / POST certs upfront', 'Incident command ICS', 'Clean service record'],
    variantConfig: {
      layout: 'classic-bar',
      defaultAccent: '#b91c1c',
      summaryLabel: 'Public Safety & Emergency Response Summary',
      skillsLabel: 'Emergency Medicine, ICS, Tactics & Dispatch Systems',
      experienceLabel: 'Service & Emergency Response Experience',
      projectsLabel: 'Commendations, Drills & Community Programs',
      certsLabel: 'State Licensure, NREMT, POST & ACLS Certs',
      certsFirst: true,
      titlePlaceholder: 'Paramedic / Fire Captain (NREMT-P)'
    }
  },
  {
    id: 'event-planner-producer',
    name: 'Event Planner & Experiential Producer',
    cat: 'Business',
    tag: 'Conferences / Budgets / VIP',
    score: '98% ATS Friendly',
    desc: 'Organized high-impact format for corporate event planners and producers highlighting attendee scale, sponsor ROI, and budgets.',
    color: '#db2777',
    badge: 'Events & Live',
    features: ['Budget & attendee scale', 'Sponsor revenue metrics', 'Vendor & AV management'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#db2777',
      summaryLabel: 'Event Production & Experiential Strategy',
      skillsLabel: 'Logistics, Vendor Negotiation, Run-of-Show & Event Tech',
      experienceLabel: 'Event Management & Production Experience',
      projectsLabel: 'Flagship Summits, Launches & Live Experiences',
      certsLabel: 'CMP & Hospitality Credentials',
      titlePlaceholder: 'Senior Event Producer & Experience Lead'
    }
  },
  {
    id: 'fashion-stylist-merchandising',
    name: 'Fashion, Styling & Merchandising',
    cat: 'Design',
    tag: 'Buying / Editorial / Retail',
    score: '97% ATS Friendly',
    desc: 'Minimal, chic ATS-safe resume for fashion designers, buyers, and stylists balancing editorial taste with sell-through metrics.',
    color: '#18181b',
    badge: 'Fashion & Style',
    features: ['Sell-through & margin KPIs', 'Editorial lookbook links', 'PLM & buying fluency'],
    variantConfig: {
      layout: 'serif-prestige',
      defaultAccent: '#18181b',
      summaryLabel: 'Fashion Direction & Merchandising Profile',
      skillsLabel: 'Trend Forecasting, Assortment Planning, PLM & Styling',
      experienceLabel: 'Fashion Design, Buying & Editorial Experience',
      projectsLabel: 'Runway Collections, Lookbooks & Launches',
      certsLabel: 'Press Features & Industry Awards',
      titlePlaceholder: 'Fashion Buyer & Editorial Stylist'
    }
  },
  {
    id: 'flight-attendant-cabin-crew',
    name: 'Flight Attendant & Cabin Crew',
    cat: 'Trades & Ops',
    tag: 'FAA / Hospitality / Safety',
    score: '99% ATS Friendly',
    desc: 'Crisp airline-ready resume for flight attendants and cabin crew emphasizing safety training, languages, and guest hospitality.',
    color: '#0369a1',
    badge: 'Cabin Crew',
    features: ['Safety & FAA certs first', 'Language fluency callout', 'Service excellence focus'],
    variantConfig: {
      layout: 'dual-header',
      defaultAccent: '#0369a1',
      summaryLabel: 'Aviation Hospitality & Passenger Safety Profile',
      skillsLabel: 'Safety Procedures, Languages, De-Escalation & Service',
      experienceLabel: 'Cabin Crew & Guest Services Experience',
      projectsLabel: 'In-Flight Recognition & Safety Commendations',
      certsLabel: 'FAA Certification, CPR/AED & Passport Status',
      certsFirst: true,
      titlePlaceholder: 'International Flight Attendant / Purser'
    }
  },
  {
    id: 'high-school-first-job',
    name: 'First Job & High School Resume',
    cat: 'Academic',
    tag: 'No Experience Needed',
    score: '99% ATS Friendly',
    desc: 'Confidence-boosting layout for teens, students, and career starters highlighting school clubs, volunteer hours, and reliability.',
    color: '#10b981',
    badge: 'First Job',
    features: ['Education & activities first', 'Volunteer & sports leadership', 'Zero work history needed'],
    variantConfig: {
      layout: 'modern-accent',
      defaultAccent: '#10b981',
      summaryLabel: 'About Me & Career Goals',
      skillsLabel: 'Strengths, Tech Tools, Languages & Availability',
      experienceLabel: 'Volunteer Work, Babysitting & Part-Time Roles',
      projectsLabel: 'School Clubs, Sports & Class Projects',
      certsLabel: 'Honors, Awards & Certifications',
      educationFirst: true,
      titlePlaceholder: 'Student Applicant • Reliable & Fast Learner'
    }
  }
];
