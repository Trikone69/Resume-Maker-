import { ResumeData, ATSCheckResult } from '../types/resume';

export type CoverLetterTone = 'confident' | 'executive' | 'startup' | 'academic';

export interface CoverLetterInput {
  company: string;
  targetRole: string;
  hiringManager: string;
  tone: CoverLetterTone;
  jobDescription?: string;
}

export interface InterviewQuestion {
  category: 'Behavioral (STAR)' | 'Role & Impact' | 'Skills Deep Dive' | 'Closing Question';
  question: string;
  tip: string;
}

export interface RoastItem {
  level: 'fire' | 'mid' | 'fix';
  badge: string;
  title: string;
  detail: string;
}

export interface ResumeStats {
  wordCount: number;
  readTimeSeconds: number;
  bulletCount: number;
  metricRatio: number;
  pageEstimate: '1 Page (Ideal)' | '1 Page (Full)' | '2 Pages' | '2+ Pages';
  pageFillPercent: number;
}

export function computeResumeStats(data: ResumeData): ResumeStats {
  const parts: string[] = [
    data.personalInfo.fullName,
    data.personalInfo.jobTitle,
    data.personalInfo.summary,
    ...data.experiences.flatMap((e) => [e.jobTitle, e.company, ...e.bullets]),
    ...data.projects.flatMap((p) => [p.title, p.subtitle, ...p.bullets, ...p.techStack]),
    ...data.skills.flatMap((s) => [s.category, ...s.skills]),
    ...data.education.flatMap((e) => [e.degree, e.fieldOfStudy, e.institution, e.honors]),
    ...data.certifications.flatMap((c) => [c.name, c.issuer]),
    ...data.customSections.flatMap((s) => [
      s.title,
      ...s.items.flatMap((i) => [i.title, i.subtitle, i.description])
    ])
  ];

  const text = parts.filter(Boolean).join(' ').trim();
  const wordCount = text ? text.split(/\s+/).length : 0;
  const readTimeSeconds = Math.max(6, Math.round((wordCount / 220) * 60));

  const bullets = data.experiences
    .flatMap((e) => e.bullets)
    .filter((b) => b.trim().length > 0);
  const metricRegex = /(\d+[\d,.]*|\$\d+|\d+%|\b\d+x\b|\b\d+[kKmMbB]\b|\b\d+\+)/i;
  const withMetrics = bullets.filter((b) => metricRegex.test(b)).length;
  const metricRatio = bullets.length > 0 ? Math.round((withMetrics / bullets.length) * 100) : 0;

  let pageEstimate: ResumeStats['pageEstimate'] = '1 Page (Ideal)';
  if (wordCount > 820) pageEstimate = '2+ Pages';
  else if (wordCount > 560) pageEstimate = '2 Pages';
  else if (wordCount > 430) pageEstimate = '1 Page (Full)';

  const pageFillPercent = Math.min(100, Math.round((wordCount / 520) * 100));

  return {
    wordCount,
    readTimeSeconds,
    bulletCount: bullets.length,
    metricRatio,
    pageEstimate,
    pageFillPercent
  };
}

export function generateCoverLetter(data: ResumeData, input: CoverLetterInput): string {
  const name = data.personalInfo.fullName.trim() || 'Your Name';
  const email = data.personalInfo.email.trim();
  const phone = data.personalInfo.phone.trim();
  const location = data.personalInfo.location.trim();
  const links = [data.personalInfo.linkedin, data.personalInfo.github, data.personalInfo.website]
    .filter(Boolean)
    .join(' | ');

  const role = input.targetRole.trim() || data.personalInfo.jobTitle.trim() || 'this role';
  const company = input.company.trim() || '[Company Name]';
  const greeting = input.hiringManager.trim()
    ? `Dear ${input.hiringManager.trim()},`
    : `Dear Hiring Team at ${company},`;

  const topSkills = data.skills
    .flatMap((s) => s.skills)
    .filter(Boolean)
    .slice(0, 6);

  const recentExp = data.experiences[0];
  const secondExp = data.experiences[1];
  const highlightBullets = [
    ...(recentExp?.bullets.filter((b) => b.trim().length > 10).slice(0, 2) || []),
    ...(secondExp?.bullets.filter((b) => b.trim().length > 10).slice(0, 1) || [])
  ];

  const jdSnippet = (input.jobDescription || '').trim();
  const jdFocus = jdSnippet
    ? `After carefully reading the ${role} description at ${company}, your focus on high-impact execution stood out immediately—and it aligns directly with what I have built.`
    : '';

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const contactHeader = [
    name,
    [location, phone, email].filter(Boolean).join(' • '),
    links
  ]
    .filter(Boolean)
    .join('\n');

  const openingByTone: Record<CoverLetterTone, string> = {
    confident: `I am excited to apply for the ${role} position at ${company}. I bring a track record of turning ambitious goals into measurable outcomes, backed by hands-on strength in ${topSkills.slice(0, 4).join(', ') || 'cross-functional execution'}. ${jdFocus}`,
    executive: `I am writing to express my strong interest in the ${role} opportunity at ${company}. Throughout my career—most recently as ${recentExp?.jobTitle || data.personalInfo.jobTitle || 'a senior leader'}${recentExp?.company ? ` at ${recentExp.company}` : ''}—I have consistently delivered strategic, P&L-relevant results across complex initiatives. ${jdFocus}`,
    startup: `Big fan of what ${company} is building—I'd love to jump in as your next ${role}. I thrive in fast-moving teams where ownership matters, shipping quickly with ${topSkills.slice(0, 4).join(', ') || 'modern workflows'} and measuring everything that moves the needle. ${jdFocus}`,
    academic: `Please accept this letter and my enclosed curriculum vitae in application for the ${role} position at ${company}. My background combines rigorous analytical training${data.education[0]?.degree ? ` (${data.education[0].degree}${data.education[0].fieldOfStudy ? ` in ${data.education[0].fieldOfStudy}` : ''})` : ''} with sustained contributions in research, execution, and mentorship. ${jdFocus}`
  };

  const proofSection =
    highlightBullets.length > 0
      ? `Here are a few highlights of the impact I would bring to ${company}:\n${highlightBullets
          .map((b) => `• ${b.trim()}`)
          .join('\n')}`
      : `In my recent work${recentExp?.company ? ` at ${recentExp.company}` : ''}, I focused on raising quality, improving speed, and partnering closely with stakeholders to deliver measurable business results.`;

  const skillsLine =
    topSkills.length > 0
      ? `My core toolkit includes ${topSkills.join(', ')}, enabling me to ramp up fast and contribute meaningfully from week one.`
      : `I adapt quickly to new tools, teams, and workflows, enabling me to contribute meaningfully from week one.`;

  const closingByTone: Record<CoverLetterTone, string> = {
    confident: `I would welcome the chance to walk through how my experience maps directly to ${company}'s priorities for the ${role} role. Thank you for your time and consideration.\n\nBest regards,\n${name}`,
    executive: `I would value the opportunity to discuss how my leadership background can support ${company}'s upcoming roadmap. Thank you for considering my application.\n\nSincerely,\n${name}`,
    startup: `Would love to chat for 15 minutes about what you're tackling next and share a few ideas I'd test in my first 30 days. Thanks for reading!\n\nCheers,\n${name}`,
    academic: `Thank you for your time and consideration. I would be honored to discuss my qualifications and vision further at your convenience.\n\nRespectfully,\n${name}`
  };

  return [
    contactHeader,
    '',
    today,
    '',
    `Re: Application for ${role} — ${company}`,
    '',
    greeting,
    '',
    openingByTone[input.tone].trim(),
    '',
    proofSection,
    '',
    skillsLine,
    '',
    closingByTone[input.tone]
  ].join('\n');
}

export function generateInterviewQuestions(data: ResumeData, targetRole?: string): InterviewQuestion[] {
  const role = targetRole?.trim() || data.personalInfo.jobTitle.trim() || 'this role';
  const topSkills = data.skills.flatMap((s) => s.skills).filter(Boolean);
  const exp1 = data.experiences[0];
  const proj1 = data.projects[0];

  const questions: InterviewQuestion[] = [
    {
      category: 'Role & Impact',
      question: `Walk me through your journey into ${role}—what makes you the standout pick for this team right now?`,
      tip: 'Use Present → Past → Future in under 90 seconds. End with 1 quantified win and why this exact company excites you.'
    }
  ];

  if (exp1) {
    questions.push({
      category: 'Behavioral (STAR)',
      question: `At ${exp1.company || 'your latest role'} as ${exp1.jobTitle || role}, tell me about the hardest challenge you solved and the exact metric you moved.`,
      tip: 'Structure: Situation (15s) → Task (10s) → Your specific Action (45s) → Quantified Result (20s).'
    });
  } else {
    questions.push({
      category: 'Behavioral (STAR)',
      question: 'Tell me about a time you stepped up to solve an ambiguous problem with tight deadlines.',
      tip: 'Even school, volunteer, or personal projects count! Highlight ownership and what changed because of your work.'
    });
  }

  if (topSkills.length > 0) {
    const pair = topSkills.slice(0, 2).join(' and ');
    questions.push({
      category: 'Skills Deep Dive',
      question: `You list ${pair} on your resume. Describe a real production decision or trade-off you made using them.`,
      tip: 'Mention alternatives you considered, why you chose your approach, and what you would improve today.'
    });
  }

  if (topSkills.length > 2) {
    questions.push({
      category: 'Skills Deep Dive',
      question: `How do you measure success when working with ${topSkills[2]}? Give an example where a metric surprised you.`,
      tip: 'Hiring managers love candidates who pair technical/domain skills with business KPIs.'
    });
  }

  if (proj1) {
    questions.push({
      category: 'Role & Impact',
      question: `Tell me about "${proj1.title}". If you had 2 extra weeks to rebuild it from scratch, what would you change first?`,
      tip: 'Show product taste, prioritization, and awareness of edge cases or scale limits.'
    });
  }

  questions.push(
    {
      category: 'Behavioral (STAR)',
      question: 'Describe a disagreement with a teammate, stakeholder, or manager. How did you keep momentum without burning trust?',
      tip: 'Focus on curiosity, shared data/evidence, and how you documented the final decision cleanly.'
    },
    {
      category: 'Closing Question',
      question: `Smart question to ask them: "What does a truly standout first 90 days look like for this ${role} hire?"`,
      tip: 'Always ask 2 tailored questions back—it signals senior judgment and genuine interest.'
    }
  );

  return questions;
}

export function generateResumeRoast(data: ResumeData, atsResult: ATSCheckResult): RoastItem[] {
  const stats = computeResumeStats(data);
  const items: RoastItem[] = [];

  if (atsResult.overallScore >= 88) {
    items.push({
      level: 'fire',
      badge: 'COOKED & SERVED',
      title: `ATS Score ${atsResult.overallScore}/100 — Main Character Energy`,
      detail: 'No cap, this clears most automated screening bars cleanly. Tailor keywords for each JD and start firing applications.'
    });
  } else if (atsResult.overallScore >= 72) {
    items.push({
      level: 'mid',
      badge: 'SOLID — ALMOST LOCKED',
      title: `ATS Score ${atsResult.overallScore}/100 — Close to Top 10%`,
      detail: 'You are in good shape, just 2–3 tight tweaks away from an elite 90+ resume. Knock out the fixes below.'
    });
  } else {
    items.push({
      level: 'fix',
      badge: 'NEEDS A GLOW-UP',
      title: `ATS Score ${atsResult.overallScore}/100 — Leaving Interviews on the Table`,
      detail: 'Recruiters scan in ~6 seconds and bots filter even faster. Patch the missing fundamentals below for an instant boost.'
    });
  }

  if (stats.metricRatio >= 55) {
    items.push({
      level: 'fire',
      badge: '+999 AURA',
      title: `${stats.metricRatio}% of bullets bring receipts (numbers & impact)`,
      detail: 'Hiring managers love proof over vibes. Keep pairing every win with %, $, time saved, or scale.'
    });
  } else {
    items.push({
      level: 'fix',
      badge: 'MISSING RECEIPTS',
      title: `Only ${stats.metricRatio}% of bullets have measurable numbers`,
      detail: 'Add concrete metrics (e.g., "cut latency 35%", "managed $40K budget", "helped 120+ clients") to stand out immediately.'
    });
  }

  const weakPhrases = ['responsible for', 'duties included', 'worked on', 'helped with', 'assisted in', 'handled'];
  const allBullets = data.experiences.flatMap((e) => e.bullets).filter((b) => b.trim());
  const weakCount = allBullets.filter((b) =>
    weakPhrases.some((w) => b.trim().toLowerCase().startsWith(w))
  ).length;

  if (weakCount > 0) {
    items.push({
      level: 'fix',
      badge: 'NPC PHRASING',
      title: `${weakCount} bullet(s) start with passive filler`,
      detail: 'Swap "Responsible for" / "Worked on" with power verbs like Architected, Shipped, Slashed, Spearheaded, or Automated.'
    });
  } else if (allBullets.length > 0) {
    items.push({
      level: 'fire',
      badge: 'ZERO NPC ENERGY',
      title: 'Clean, active bullet openers detected',
      detail: 'No sleepy "Duties included" lines found—every bullet reads like someone who drives outcomes.'
    });
  }

  if (stats.wordCount > 700) {
    items.push({
      level: 'mid',
      badge: 'WALL OF TEXT',
      title: `${stats.wordCount} words (~${stats.pageEstimate})`,
      detail: 'Tighten older or redundant bullets so recruiters hit your biggest flexes fast. Under 550 words hits crisp for 1-page roles.'
    });
  } else if (stats.wordCount < 180) {
    items.push({
      level: 'fix',
      badge: 'TOO SHORT',
      title: `Only ${stats.wordCount} words total`,
      detail: 'ATS parsers need keyword depth. Expand your summary, skills, and project/experience bullets.'
    });
  } else {
    items.push({
      level: 'fire',
      badge: 'SWEET SPOT',
      title: `${stats.wordCount} words • ~${stats.readTimeSeconds}s skim time (${stats.pageEstimate})`,
      detail: 'Balanced density that reads clean on white PDF pages without overwhelming recruiters.'
    });
  }

  if (!data.personalInfo.linkedin && !data.personalInfo.github && !data.personalInfo.website) {
    items.push({
      level: 'mid',
      badge: 'DROP YOUR LINKS',
      title: 'No LinkedIn, GitHub, or Portfolio link',
      detail: 'Adding even one verified link boosts recruiter trust and gives hiring managers somewhere to see your work.'
    });
  }

  return items;
}
