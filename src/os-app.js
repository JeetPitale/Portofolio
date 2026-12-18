import { SITE_META, CARDS_DATA } from './data.js?v=12';

const CARDS = Object.fromEntries(CARDS_DATA.map((c) => [c.id, c]));

const esc = (str) =>
  String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/* ==========================================================================
   SVG Icons (Crisp PostHog-inspired Desktop Glyphs)
   ========================================================================== */
const ICONS = {
  home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F54E00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>`,
  about: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2F80FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
  skills: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B62AD9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
  projects: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EB9D2A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>`,
  experience: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#25BC95" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  certs: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F54E00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  contact: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2F80FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  terminal: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#35B14E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="7 9 11 12 7 15"/><line x1="13" y1="15" x2="17" y2="15"/></svg>`,
  github: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  linkedin: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#0A66C2"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
  instagram: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E1306C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#E1306C"/></svg>`,
  display: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6D4FFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  stage3d: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EB9D2A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>`,
  trash: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#73756B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
};

/* ==========================================================================
   Window Definitions & Desktop Icons
   ========================================================================== */
const WINDOW_META = {
  home: { title: 'JeetOS — home.mdx', path: 'jeet://home.mdx', w: 940, h: 610 },
  about: { title: 'about.md — Operator Dossier', path: 'jeet://about.md', w: 820, h: 560 },
  skills: { title: 'skills.json — Tech Stack', path: 'jeet://skills.json', w: 800, h: 540 },
  projects: { title: 'Projects Explorer (58)', path: 'jeet://projects/', w: 920, h: 590 },
  experience: { title: 'career.log — Work & Study', path: 'jeet://career.log', w: 820, h: 560 },
  certs: { title: 'honors.md — Awards & Work', path: 'jeet://honors.md', w: 800, h: 540 },
  contact: { title: 'dispatch.app — Contact', path: 'jeet://contact.app', w: 780, h: 510 },
  terminal: { title: 'bash — jeet@dau', path: '~/sketchingcode', w: 720, h: 460 },
  display: { title: 'Display & Wallpapers', path: 'jeet://settings/display', w: 680, h: 470 },
  trash: { title: 'Trash Bin (3 items)', path: 'jeet://trash/', w: 620, h: 420 },
};

const DESKTOP_ICONS_LEFT = [
  { id: 'home', label: 'Home', icon: ICONS.home, win: 'home' },
  { id: 'about', label: 'About.md', icon: ICONS.about, win: 'about' },
  { id: 'skills', label: 'Skills.json', icon: ICONS.skills, win: 'skills' },
  { id: 'projects', label: 'Projects/', icon: ICONS.projects, win: 'projects' },
  { id: 'experience', label: 'Career.log', icon: ICONS.experience, win: 'experience' },
  { id: 'certs', label: 'Honors.md', icon: ICONS.certs, win: 'certs' },
  { id: 'contact', label: 'Contact.app', icon: ICONS.contact, win: 'contact' },
  { id: 'terminal', label: 'Terminal', icon: ICONS.terminal, win: 'terminal' },
];

const DESKTOP_ICONS_RIGHT = [
  { id: 'github', label: 'GitHub (58)', icon: ICONS.github, href: SITE_META.links.github },
  { id: 'linkedin', label: 'LinkedIn', icon: ICONS.linkedin, href: SITE_META.links.linkedin },
  { id: 'instagram', label: '@sketchingcode', icon: ICONS.instagram, href: SITE_META.links.instagram },
  { id: 'stage3d', label: '3D Stage.app', icon: ICONS.stage3d, href: './marionette3d.html', sameTab: true },
  { id: 'display', label: 'Display', icon: ICONS.display, win: 'display' },
  { id: 'trash', label: 'Trash', icon: ICONS.trash, win: 'trash' },
];

/* ==========================================================================
   AI Assistant Knowledge Engine & Q&A Presets (Grounded in CARDS_DATA)
   ========================================================================== */
const AI_PRESETS = [
  'Tell me about AIR 59 & DA-IICT',
  'What is SecurArua?',
  'Which React or AI projects has Jeet built?',
  'Show QA & Cybersecurity experience',
  'What are Jeet’s freelance rates?',
  'How can I contact or hire Jeet?',
];

function buildAiKnowledgeIndex() {
  const chunks = [];
  const about = CARDS.about.panel;
  const skills = CARDS.skills.panel;
  const projects = CARDS.projects.panel;
  const certs = CARDS.certs.panel;
  const exp = CARDS.experience.panel;
  const contact = CARDS.contact.panel;

  chunks.push({
    topic: 'education_daiict',
    keywords: ['air', '59', 'daiict', 'da-iict', 'dau', 'dhirubhai', 'ambani', 'msc', 'm.sc', 'gandhinagar', 'entrance', 'rank', 'svgu', 'bca', 'cgpa', '8.61', 'scholarship', 'merit', 'education', 'degree', 'study', 'college', 'university', 'school', 'damubhai', 'hsc', 'ssc'],
    title: 'Education & Academic Standings',
    summary: 'Jeet secured All India Rank (AIR) 59 in the DA-IICT Entrance Examination and is pursuing M.Sc. IT at Dhirubhai Ambani University (formerly DA-IICT), Gandhinagar (Jul 2026 – Present). Previously, he graduated BCA from SVGU (Jul 2023 – Jul 2026) with 8.61 CGPA, University Rank 2, and a Merit Scholarship.',
    bullets: exp.education.map((ed) => `${ed.degree} — ${ed.institute} (${ed.period})`),
    links: [],
    jump: { label: 'View Education in Career.log', win: 'experience' },
  });

  chunks.push({
    topic: 'synapse_leadership',
    keywords: ['synapse', 'annual', 'festival', 'committee', 'representative', 'rep', 'campus', 'leadership', 'current', 'role', 'roles', 'sports'],
    title: 'Current Campus Role · Synapse Annual Festival Committee',
    summary: 'Jeet currently serves as M.Sc. IT Representative at the Synapse Annual Festival Committee (Dhirubhai Ambani University / DA-IICT), alongside previously designing for the DA-IICT Sports Committee.',
    bullets: [
      'M.Sc. IT Representative · Synapse Annual Festival Committee (Present)',
      'Founder · SecurArua (Jun 2026 — Present · Full-time)',
      'Campus Designer · Sports Committee, DA-IICT (Sep–Oct 2026)',
    ],
    links: [],
    jump: { label: 'Open Career.log', win: 'experience' },
  });

  chunks.push({
    topic: 'securarua',
    keywords: ['securarua', 'startup', 'founder', 'company', 'venture', 'appsec', 'application security'],
    title: 'SecurArua (Founded Jun 2026)',
    summary: 'Jeet founded SecurArua in June 2026 and leads it full-time, building security-first digital products and application security-driven solutions.',
    bullets: [
      'Role: Founder · Full-time (Jun 2026 — Present)',
      'Focus: Application Security, resilient web architecture & security tooling',
    ],
    links: [],
    jump: { label: 'Open Career.log', win: 'experience' },
  });

  chunks.push({
    topic: 'qa_cyber',
    keywords: ['qa', 'quality', 'assurance', 'tester', 'testing', 'keyanna', 'internship', 'intern', 'deloitte', 'forage', 'cyber', 'cybersecurity', 'security', 'breach', 'log', 'logs', 'ethical', 'hacking', 'forensics', 'web security'],
    title: 'Cybersecurity & QA Track Record',
    summary: 'Jeet pairs hands-on QA engineering (Keyanna Technology Pvt Ltd internship, May–Jul 2026, Ahmedabad) with forensic log investigation (Deloitte Australia Cyber Security Job Simulation) and Web/Application Security.',
    bullets: [
      'Quality Assurance Tester · Keyanna Technology Pvt Ltd (May–Jul 2026, On-site Ahmedabad — Test Assurance & Software Quality)',
      'Cyber Security Job Simulation · Deloitte Australia (Forage, 2025 — web activity log & breach investigation)',
      'Security & Log Analysis skill proficiency: 84%',
    ],
    links: [],
    jump: { label: 'Open Career & Education', win: 'experience' },
  });

  // Flagship & Archive Projects (individually searchable!)
  projects.items.forEach((p) => {
    chunks.push({
      topic: `proj_${p.title}`,
      isProject: true,
      projectData: p,
      keywords: [p.title.toLowerCase(), ...p.title.toLowerCase().split(/\s+/), ...p.chips.map((c) => c.toLowerCase()), ...p.tag.toLowerCase().split(/[\s·,/]+/), ...p.description.toLowerCase().split(/\W+/)],
      title: `${p.title} (${p.tag})`,
      summary: p.description,
      bullets: [`Stack: ${p.chips.join(', ')}`],
      links: [
        { label: 'GitHub ↗', href: p.github },
        ...(p.demo ? [{ label: 'Live Demo ↗', href: p.demo }] : []),
      ],
      jump: { label: 'Open Projects Explorer', win: 'projects' },
    });
  });

  projects.moreRepos.forEach((r) => {
    chunks.push({
      topic: `repo_${r.name}`,
      isProject: true,
      projectData: r,
      keywords: [r.name.toLowerCase(), ...r.name.toLowerCase().split(/[\s·()/-]+/), ...r.lang.toLowerCase().split(/[\s·,/]+/), ...r.desc.toLowerCase().split(/\W+/)],
      title: `${r.name} [${r.lang}]`,
      summary: r.desc,
      bullets: [],
      links: [
        { label: 'Source ↗', href: r.github },
        ...(r.demo ? [{ label: 'Live Demo ↗', href: r.demo }] : []),
      ],
      jump: { label: 'Browse All 58 Repos', win: 'projects' },
    });
  });

  chunks.push({
    topic: 'skills',
    keywords: ['skill', 'skills', 'stack', 'tech', 'technology', 'languages', 'framework', 'react', 'reactjs', 'php', 'mysql', 'mongodb', 'node', 'nodejs', 'python', 'java', 'firebase', 'azure', 'tailwind', 'figma', 'typescript', 'javascript', 'html', 'css', 'git', 'vscode', 'automation', 'ai', 'frontend', 'backend', 'database', 'cloud'],
    title: 'Technical Stack & Toolkit',
    summary: 'Jeet works end-to-end across React.js, Tailwind CSS, TypeScript/JavaScript, PHP, MySQL, MongoDB, Node.js, Python, Core Java, Firebase, Microsoft Azure, Figma, QA Test Assurance, and Cybersecurity.',
    bullets: [
      ...skills.groups.flatMap((g) => g.bars.map((b) => `${b.name}: ${b.pct}%`)),
      `Toolkit (${skills.toolkit.length}): ${skills.toolkit.join(', ')}`,
    ],
    links: [],
    jump: { label: 'Inspect Skills.json', win: 'skills' },
  });

  chunks.push({
    topic: 'achievements',
    keywords: ['achievement', 'achievements', 'award', 'awards', 'honor', 'honors', 'hackathon', 'hackathons', 'vcet', 'fantasia', 'front-end', 'hackovate', 'spark', 'quest', 'growthx', 'mumbai', 'metro', 'hacks', 'code', 'crafters', 'skh26', 'rank', 'winner', 'finalist', 'prize', 'podium'],
    title: 'Honors, Hackathons & Recognition',
    summary: 'Jeet has earned multiple national and regional hackathon podiums alongside university academic honors.',
    bullets: certs.certs.map((c) => `${c.title} — ${c.detail}`),
    links: [],
    jump: { label: 'View Honors.md', win: 'certs' },
  });

  chunks.push({
    topic: 'freelance',
    keywords: ['freelance', 'freelancing', 'price', 'pricing', 'cost', 'rate', 'rates', 'service', 'services', 'quote', 'budget', 'copywriting', 'writing', 'content', 'research', 'academic', 'website', 'web development'],
    title: 'Freelance Services & Pricing',
    summary: 'Jeet takes on select freelance web builds, technical copywriting, and academic research writing projects.',
    bullets: certs.services.map((s) => `${s.title} (${s.price}) — ${s.detail}`),
    links: [],
    jump: { label: 'Request Quote in Dispatch', win: 'contact' },
  });

  chunks.push({
    topic: 'contact_social',
    keywords: ['contact', 'hire', 'hiring', 'role', 'roles', 'job', 'open', 'work', 'available', 'availability', 'location', 'ahmedabad', 'onsite', 'on-site', 'hybrid', 'remote', 'email', 'mail', 'gmail', 'github', 'linkedin', 'instagram', 'insta', 'sketchingcode', 'social', 'reach', 'dm', 'message'],
    title: 'Contact & Hiring Availability',
    summary: `Jeet is open to Full-Stack Development & Application Security roles (Ahmedabad · On-site · Hybrid) and freelance collaborations. Email: ${SITE_META.links.emailLabel}.`,
    bullets: [
      `Email: ${SITE_META.links.emailLabel}`,
      'Instagram: @sketchingcode (coding, UI design & cybersecurity)',
      'GitHub: @JeetPitale (58 repositories) · LinkedIn: /in/jeet-pitale',
    ],
    links: [
      { label: 'Email Jeet', href: SITE_META.links.email },
      { label: 'GitHub ↗', href: SITE_META.links.github },
      { label: 'LinkedIn ↗', href: SITE_META.links.linkedin },
      { label: '@sketchingcode ↗', href: SITE_META.links.instagram },
    ],
    jump: { label: 'Open Dispatch Channel', win: 'contact' },
  });

  chunks.push({
    topic: 'about_bio',
    keywords: ['who', 'about', 'bio', 'biography', 'jeet', 'pitale', 'background', 'story', 'summary', 'overview', 'intro', 'introduce', 'sports', 'designer', 'campus', 'creator'],
    title: 'About Jeet Pitale (@sketchingcode)',
    summary: about.paragraphs[0],
    bullets: [
      ...about.highlights.slice(0, 4),
      'Campus Designer · Sports Committee, DA-IICT (Sep–Oct 2026)',
      'Tech Content Creator · Instagram (@sketchingcode)',
    ],
    links: [],
    jump: { label: 'Read Full About.md', win: 'about' },
  });

  return chunks;
}

const AI_CHUNKS = buildAiKnowledgeIndex();

const AI_STOP_WORDS = new Set([
  'tell', 'me', 'about', 'what', 'which', 'who', 'where', 'when', 'why', 'how',
  'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'could', 'has', 'have',
  'know', 'knows', 'the', 'a', 'an', 'of', 'in', 'on', 'to', 'for', 'and', 'or',
  'with', 'his', 'her', 'their', 'your', 'jeet', 'pitale', 'please', 'give', 'show',
]);

function answerJeetQuery(rawQuery) {
  const q = rawQuery.trim();
  const ql = q.toLowerCase();
  const allTokens = ql.split(/[^a-z0-9.+_-]+/).filter((t) => t.length >= 2);
  const tokens = allTokens.filter((t) => !AI_STOP_WORDS.has(t));

  // Greeting / Help
  if (/^(hi|hello|hey|yo|hola|namaste|sup|help|\?)+[\s!.]*$/i.test(q)) {
    return {
      q,
      a: `Hey! Ask me anything specific about Jeet Pitale — like "Tell me about Karvaan", "Does Jeet know Python or React?", "What is Keyanna QA internship?", "Freelance pricing", or "AIR 59".`,
      bullets: [
        '58 GitHub repos (ClassFlow LMS, Learniverse, Educater’s, GreenGo, Karvaan, COSMO, SUNO…)',
        'M.Sc. IT @ DA-IICT (AIR 59) · Founder @ SecurArua · QA Intern @ Keyanna Tech',
      ],
      links: [],
      jump: { label: 'Open Projects Explorer', win: 'projects' },
    };
  }

  // Direct "who is jeet / tell me about jeet" with no specific topic tokens
  if (tokens.length === 0 && /(who|about|bio|jeet|summary|intro)/.test(ql)) {
    const bio = AI_CHUNKS.find((c) => c.topic === 'about_bio');
    return { q, a: `${bio.title} — ${bio.summary}`, bullets: bio.bullets, links: [], jump: bio.jump };
  }

  // Broad "projects" / stack-filtered project queries
  const wantsProjects = /(project|projects|repo|repos|built|build|portfolio|app|apps|vercel)/.test(ql);
  if (wantsProjects) {
    const stackHits = AI_CHUNKS.filter(
      (c) =>
        c.isProject &&
        tokens.some(
          (t) =>
            c.title.toLowerCase().includes(t) ||
            c.summary.toLowerCase().includes(t) ||
            c.keywords.some((k) => k === t || k.includes(t)),
        ),
    );
    const matches = stackHits.length > 0 && stackHits.length <= 8
      ? stackHits
      : AI_CHUNKS.filter((c) => c.isProject).slice(0, 4);
    const links = matches.flatMap((m) => m.links.map((l) => ({ ...l, label: `${m.title.split('(')[0].split('[')[0].trim()} · ${l.label}` }))).slice(0, 6);
    return {
      q,
      a: stackHits.length > 0 && stackHits.length <= 8
        ? `Found ${stackHits.length} matching build${stackHits.length > 1 ? 's' : ''} across Jeet’s flagships & 58 GitHub repositories:`
        : 'Jeet has 4 LinkedIn flagship platforms plus 58 GitHub repositories across EdTech, AgriTech, AI & Civic Tech:',
      bullets: matches.map((m) => `${m.title}: ${m.summary}`),
      links,
      jump: { label: 'Open Projects Explorer', win: 'projects' },
    };
  }

  const askingSkillsIntent = /(know|skill|skills|stack|tech|technology|language|framework|tool|proficient|experience with)/.test(ql);

  // Score every knowledge chunk by meaningful token match
  const scored = AI_CHUNKS.map((chunk) => {
    let score = 0;
    const titleLow = chunk.title.toLowerCase();
    const baseTitle = titleLow.split('(')[0].split('[')[0].trim();
    const sumLow = chunk.summary.toLowerCase();

    if (baseTitle.length >= 3 && ql.includes(baseTitle)) score += 36;
    if (askingSkillsIntent && chunk.topic === 'skills') score += 14;

    tokens.forEach((t) => {
      if (baseTitle === t) score += 24;
      else if (titleLow.includes(t)) score += 10;
      if (chunk.keywords.includes(t)) score += 7;
      else if (chunk.keywords.some((k) => k.includes(t) && t.length >= 3)) score += 3;
      if (sumLow.includes(t)) score += 2;
    });

    return { chunk, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      q,
      a: `I didn't find an exact keyword match for "${q}" in Jeet's portfolio records. Try asking about a specific project (ClassFlow, GreenGo, Karvaan, COSMO, SUNO), skill (React, PHP, Python, Azure, Cybersecurity), experience (SecurArua, Keyanna, Deloitte, DA-IICT), honors, or freelance rates.`,
      bullets: [],
      links: [],
      jump: { label: 'Browse All Sections (⌘K)', action: 'cmdk' },
    };
  }

  const top = scored[0].chunk;
  const second = scored[1] && scored[1].score >= scored[0].score * 0.65 && scored[1].chunk.topic !== top.topic
    ? scored[1].chunk
    : null;

  const bullets = [...top.bullets];
  if (second && bullets.length < 4) {
    bullets.push(`${second.title}: ${second.summary}`);
  }

  return {
    q,
    a: `${top.title} — ${top.summary}`,
    bullets: bullets.slice(0, 5),
    links: top.links || [],
    jump: top.jump,
  };
}

/* ==========================================================================
   App State
   ========================================================================== */
const state = {
  openWindows: new Map(), // id -> { el, minimized, maximized, z, x, y, w, h }
  topZ: 20,
  activeWin: null,
  theme: 'light',
  wallpaper: 'workspace-art',
  homeTab: 'ai',
  aiConversation: [
    answerJeetQuery(AI_PRESETS[0]),
  ],
  projectFilter: 'all',
  projectQuery: '',
  terminalHistory: [
    { type: 'accent', text: 'JeetOS v2.6 — @sketchingcode shell (inspired by PostHog OS)' },
    { type: 'muted', text: 'Type "help" for commands, or try: whoami, open projects, ls, contact' },
  ],
  screensaverRaf: null,
};

const els = {
  desktopStage: document.getElementById('desktop-stage'),
  iconsLeft: document.getElementById('icons-left'),
  iconsRight: document.getElementById('icons-right'),
  windowsLayer: document.getElementById('windows-layer'),
  minimizedDock: document.getElementById('minimized-dock'),
  marqueeBox: document.getElementById('marquee-box'),
  toastStack: document.getElementById('toast-stack'),
  clock: document.getElementById('taskbar-clock'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  themeIcon: document.getElementById('theme-icon'),
  themeLabel: document.getElementById('theme-label'),
  cmdkBackdrop: document.getElementById('cmdk-backdrop'),
  cmdkInput: document.getElementById('cmdk-input'),
  cmdkResults: document.getElementById('cmdk-results'),
  screensaverOverlay: document.getElementById('screensaver-overlay'),
  screensaverCanvas: document.getElementById('screensaver-canvas'),
};

/* ==========================================================================
   Toast Notifications & Clipboard
   ========================================================================== */
function showToast(msg) {
  const div = document.createElement('div');
  div.className = 'os-toast';
  div.textContent = msg;
  els.toastStack.appendChild(div);
  setTimeout(() => {
    div.style.opacity = '0';
    div.style.transition = 'opacity 0.2s ease';
    setTimeout(() => div.remove(), 220);
  }, 2400);
}

function copyText(text, label = 'Copied to clipboard') {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`${label}: ${text}`)).catch(() => showToast(text));
  } else {
    showToast(text);
  }
}

/* ==========================================================================
   Theme & Wallpaper Switching
   ========================================================================== */
function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  els.themeIcon.textContent = theme === 'dark' ? '☾' : '☀';
  els.themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#1E1F23' : '#E5E7E0');
  if (state.openWindows.has('display')) renderWindowBody('display');
}

function setWallpaper(wp) {
  state.wallpaper = wp;
  document.documentElement.setAttribute('data-wallpaper', wp);
  const names = {
    'workspace-art': 'Sketching Hedgehog (Minimal)',
    'studio-grid': 'Studio Cream Grid',
    'keyboard-garden': 'Sage Dot Matrix',
    'startup-monopoly': 'Startup Checker',
  };
  showToast(`Wallpaper: ${names[wp] || wp}`);
  if (state.openWindows.has('display')) renderWindowBody('display');
}

/* ==========================================================================
   Desktop Icons Rendering & Marquee Drag Selection
   ========================================================================== */
function renderDesktopIcons() {
  const makeIconHtml = (item) => {
    if (item.href) {
      const targetAttr = item.sameTab ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `
        <a class="desktop-icon" href="${esc(item.href)}" ${targetAttr} data-icon-id="${esc(item.id)}">
          <span class="icon-glyph">${item.icon}</span>
          <span class="icon-label">${esc(item.label)}</span>
        </a>
      `;
    }
    return `
      <button class="desktop-icon" type="button" data-icon-id="${esc(item.id)}" data-open-win="${esc(item.win)}">
        <span class="icon-glyph">${item.icon}</span>
        <span class="icon-label">${esc(item.label)}</span>
      </button>
    `;
  };

  els.iconsLeft.innerHTML = DESKTOP_ICONS_LEFT.map(makeIconHtml).join('');
  els.iconsRight.innerHTML = DESKTOP_ICONS_RIGHT.map(makeIconHtml).join('');
}

function setupDesktopMarquee() {
  let dragStart = null;

  els.desktopStage.addEventListener('pointerdown', (e) => {
    if (e.target !== els.desktopStage && e.target !== els.desktopStage.querySelector('.desktop-icons-layer')) {
      return;
    }
    document.querySelectorAll('.desktop-icon.selected').forEach((el) => el.classList.remove('selected'));
    const rect = els.desktopStage.getBoundingClientRect();
    dragStart = { x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
    els.marqueeBox.style.left = `${dragStart.x}px`;
    els.marqueeBox.style.top = `${dragStart.y}px`;
    els.marqueeBox.style.width = '0px';
    els.marqueeBox.style.height = '0px';
    els.marqueeBox.style.display = 'block';
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragStart) return;
    const cx = Math.max(0, Math.min(dragStart.rect.width, e.clientX - dragStart.rect.left));
    const cy = Math.max(0, Math.min(dragStart.rect.height, e.clientY - dragStart.rect.top));
    const left = Math.min(dragStart.x, cx);
    const top = Math.min(dragStart.y, cy);
    const width = Math.abs(cx - dragStart.x);
    const height = Math.abs(cy - dragStart.y);

    els.marqueeBox.style.left = `${left}px`;
    els.marqueeBox.style.top = `${top}px`;
    els.marqueeBox.style.width = `${width}px`;
    els.marqueeBox.style.height = `${height}px`;

    const boxRect = {
      left: dragStart.rect.left + left,
      top: dragStart.rect.top + top,
      right: dragStart.rect.left + left + width,
      bottom: dragStart.rect.top + top + height,
    };

    document.querySelectorAll('.desktop-icon').forEach((iconEl) => {
      const r = iconEl.getBoundingClientRect();
      const overlaps = !(r.right < boxRect.left || r.left > boxRect.right || r.bottom < boxRect.top || r.top > boxRect.bottom);
      iconEl.classList.toggle('selected', overlaps);
    });
  });

  window.addEventListener('pointerup', () => {
    if (!dragStart) return;
    dragStart = null;
    els.marqueeBox.style.display = 'none';
  });
}

/* ==========================================================================
   Window Manager (Open, Focus, Drag, Resize, Minimize, Maximize, Close)
   ========================================================================== */
function syncMenubarActive() {
  document.querySelectorAll('.menubar .menu-btn[data-open-win]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.openWin === state.activeWin);
  });
}

function renderMinimizedDock() {
  const minimized = [...state.openWindows.entries()].filter(([, w]) => w.minimized);
  els.minimizedDock.innerHTML = minimized
    .map(([id]) => {
      const meta = WINDOW_META[id];
      const icon = ICONS[id] || ICONS.home;
      return `
        <button class="dock-pill" type="button" data-restore-win="${esc(id)}">
          <span style="display:inline-flex;transform:scale(0.68);transform-origin:center">${icon}</span>
          <span>${esc(meta.title.split('—')[0].trim())}</span>
        </button>
      `;
    })
    .join('');
}

function focusWindow(id) {
  const win = state.openWindows.get(id);
  if (!win) return;
  if (win.minimized) {
    win.minimized = false;
    win.el.classList.remove('is-minimized');
    renderMinimizedDock();
  }
  state.topZ += 1;
  win.z = state.topZ;
  win.el.style.zIndex = String(win.z);
  state.activeWin = id;
  state.openWindows.forEach((entry, key) => {
    entry.el.classList.toggle('is-focused', key === id);
  });
  syncMenubarActive();
}

function closeWindow(id) {
  const win = state.openWindows.get(id);
  if (!win) return;
  win.el.remove();
  state.openWindows.delete(id);
  if (state.activeWin === id) {
    const remaining = [...state.openWindows.entries()]
      .filter(([, w]) => !w.minimized)
      .sort((a, b) => b[1].z - a[1].z);
    state.activeWin = remaining.length ? remaining[0][0] : null;
    if (state.activeWin) focusWindow(state.activeWin);
    else syncMenubarActive();
  }
  renderMinimizedDock();
}

function minimizeWindow(id) {
  const win = state.openWindows.get(id);
  if (!win) return;
  win.minimized = true;
  win.el.classList.add('is-minimized');
  if (state.activeWin === id) {
    const remaining = [...state.openWindows.entries()]
      .filter(([, w]) => !w.minimized)
      .sort((a, b) => b[1].z - a[1].z);
    state.activeWin = remaining.length ? remaining[0][0] : null;
    if (state.activeWin) focusWindow(state.activeWin);
    else syncMenubarActive();
  }
  renderMinimizedDock();
}

function toggleMaximizeWindow(id) {
  const win = state.openWindows.get(id);
  if (!win) return;
  win.maximized = !win.maximized;
  win.el.classList.toggle('is-maximized', win.maximized);
  focusWindow(id);
}

function computeInitialWindowBounds(id) {
  const stageRect = els.desktopStage.getBoundingClientRect();
  const meta = WINDOW_META[id] || WINDOW_META.home;
  const openCount = state.openWindows.size;

  const maxAvailW = Math.max(320, stageRect.width - 24);
  const maxAvailH = Math.max(280, stageRect.height - 20);

  const targetW = id === 'home'
    ? Math.min(1040, Math.round(stageRect.width * 0.78), maxAvailW)
    : Math.min(meta.w, maxAvailW);
  const targetH = id === 'home'
    ? Math.min(680, Math.round(stageRect.height * 0.92), maxAvailH)
    : Math.min(meta.h, maxAvailH);

  const cascade = (openCount % 5) * 26;
  const x = Math.max(10, Math.min(stageRect.width - targetW - 10, Math.round((stageRect.width - targetW) / 2) + cascade));
  const y = Math.max(8, Math.min(stageRect.height - targetH - 8, Math.round((stageRect.height - targetH) / 2) + (openCount === 0 ? 0 : cascade - 16)));

  return { x, y, w: targetW, h: targetH };
}

function openWindow(id) {
  if (!WINDOW_META[id]) return;
  closeAllDropdowns();

  if (state.openWindows.has(id)) {
    focusWindow(id);
    if (id === 'terminal') {
      const inp = state.openWindows.get(id).el.querySelector('.term-input');
      inp?.focus();
    }
    return;
  }

  const meta = WINDOW_META[id];
  const bounds = computeInitialWindowBounds(id);
  state.topZ += 1;

  const winEl = document.createElement('section');
  winEl.className = 'app-window is-focused';
  winEl.dataset.winId = id;
  winEl.setAttribute('data-app', 'AppWindow');
  winEl.setAttribute('aria-label', meta.title);
  winEl.style.left = `${bounds.x}px`;
  winEl.style.top = `${bounds.y}px`;
  winEl.style.width = `${bounds.w}px`;
  winEl.style.height = `${bounds.h}px`;
  winEl.style.zIndex = String(state.topZ);

  const iconSvg = ICONS[id] || ICONS.home;
  winEl.innerHTML = `
    <div class="window-titlebar" data-drag-handle="true">
      <div class="window-title-left">
        <div class="window-address-pill">
          <span style="display:inline-flex;transform:scale(0.68);transform-origin:center">${iconSvg}</span>
          <span>${esc(meta.title)}</span>
          <span class="window-address-path">· ${esc(meta.path)}</span>
        </div>
      </div>
      <div class="window-controls">
        <button class="win-ctrl-btn" type="button" data-win-action="min" title="Minimize">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <button class="win-ctrl-btn" type="button" data-win-action="max" title="Maximize / Restore">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
        </button>
        <button class="win-ctrl-btn close" type="button" data-win-action="close" title="Close">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="window-body" data-win-body="${esc(id)}"></div>
    <div class="window-resize-handle" data-resize-handle="true" title="Resize window"></div>
  `;

  els.windowsLayer.appendChild(winEl);
  state.openWindows.set(id, {
    el: winEl,
    minimized: false,
    maximized: false,
    z: state.topZ,
    ...bounds,
  });

  attachWindowInteractions(id, winEl);
  renderWindowBody(id);
  focusWindow(id);
}

function attachWindowInteractions(id, winEl) {
  winEl.addEventListener('pointerdown', () => focusWindow(id));

  winEl.querySelectorAll('[data-win-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const act = btn.dataset.winAction;
      if (act === 'close') closeWindow(id);
      if (act === 'min') minimizeWindow(id);
      if (act === 'max') toggleMaximizeWindow(id);
    });
  });

  const titlebar = winEl.querySelector('[data-drag-handle]');
  titlebar.addEventListener('dblclick', (e) => {
    if (!e.target.closest('button')) toggleMaximizeWindow(id);
  });

  let dragState = null;
  titlebar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || window.innerWidth <= 768) return;
    const win = state.openWindows.get(id);
    if (!win || win.maximized) return;
    dragState = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
    winEl.classList.add('is-dragging');
    titlebar.setPointerCapture(e.pointerId);
  });
  titlebar.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const win = state.openWindows.get(id);
    if (!win) return;
    const stageRect = els.desktopStage.getBoundingClientRect();
    const nx = Math.max(-win.w + 140, Math.min(stageRect.width - 140, dragState.origX + (e.clientX - dragState.startX)));
    const ny = Math.max(0, Math.min(stageRect.height - 46, dragState.origY + (e.clientY - dragState.startY)));
    win.x = nx;
    win.y = ny;
    winEl.style.left = `${nx}px`;
    winEl.style.top = `${ny}px`;
  });
  titlebar.addEventListener('pointerup', () => {
    if (!dragState) return;
    dragState = null;
    winEl.classList.remove('is-dragging');
  });

  const resizeHandle = winEl.querySelector('[data-resize-handle]');
  let resizeState = null;
  resizeHandle.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (window.innerWidth <= 768) return;
    const win = state.openWindows.get(id);
    if (!win || win.maximized) return;
    resizeState = {
      startX: e.clientX,
      startY: e.clientY,
      origW: win.w,
      origH: win.h,
    };
    winEl.classList.add('is-resizing');
    resizeHandle.setPointerCapture(e.pointerId);
  });
  resizeHandle.addEventListener('pointermove', (e) => {
    if (!resizeState) return;
    const win = state.openWindows.get(id);
    if (!win) return;
    const stageRect = els.desktopStage.getBoundingClientRect();
    const nw = Math.max(360, Math.min(stageRect.width - win.x - 6, resizeState.origW + (e.clientX - resizeState.startX)));
    const nh = Math.max(280, Math.min(stageRect.height - win.y - 6, resizeState.origH + (e.clientY - resizeState.startY)));
    win.w = nw;
    win.h = nh;
    winEl.style.width = `${nw}px`;
    winEl.style.height = `${nh}px`;
  });
  resizeHandle.addEventListener('pointerup', () => {
    if (!resizeState) return;
    resizeState = null;
    winEl.classList.remove('is-resizing');
  });
}

/* ==========================================================================
   Render Individual Window Views
   ========================================================================== */
function renderWindowBody(id) {
  const win = state.openWindows.get(id);
  if (!win) return;
  const body = win.el.querySelector(`[data-win-body="${id}"]`);
  if (!body) return;

  switch (id) {
    case 'home':
      body.innerHTML = buildHomeHtml();
      bindHomeEvents(body);
      break;
    case 'about':
      body.innerHTML = buildAboutHtml();
      break;
    case 'skills':
      body.innerHTML = buildSkillsHtml();
      break;
    case 'projects':
      body.innerHTML = buildProjectsHtml();
      bindProjectsEvents(body);
      break;
    case 'experience':
      body.innerHTML = buildExperienceHtml();
      break;
    case 'certs':
      body.innerHTML = buildAchievementsHtml();
      break;
    case 'contact':
      body.innerHTML = buildContactHtml();
      bindContactEvents(body);
      break;
    case 'terminal':
      body.innerHTML = buildTerminalHtml();
      bindTerminalEvents(body);
      break;
    case 'display':
      body.innerHTML = buildDisplayHtml();
      bindDisplayEvents(body);
      break;
    case 'trash':
      body.innerHTML = buildTrashHtml();
      break;
  }
}

/* --------------------------------------------------------------------------
   1. Home Window (PostHog-Inspired Hero + Sidebar + Interactive Tabs)
   -------------------------------------------------------------------------- */
function renderAiMessagesHtml() {
  return state.aiConversation
    .map((m) => {
      const bulletsHtml = m.bullets?.length
        ? `<ul class="ai-msg-bullets">${m.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '';
      const linksHtml = m.links?.length
        ? m.links
          .map(
            (l) =>
              `<a class="mini-link-btn" href="${esc(l.href)}" ${l.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.label)}</a>`,
          )
          .join('')
        : '';
      const jumpHtml = m.jump?.win
        ? `<button class="mini-link-btn primary" type="button" data-open-win="${esc(m.jump.win)}">${esc(m.jump.label)} →</button>`
        : m.jump?.action
          ? `<button class="mini-link-btn primary" type="button" data-action="${esc(m.jump.action)}">${esc(m.jump.label)} →</button>`
          : '';
      return `
        <div class="ai-msg-user">${esc(m.q)}</div>
        <div class="ai-msg-bot">
          <div>${esc(m.a)}</div>
          ${bulletsHtml}
          ${jumpHtml || linksHtml ? `<div class="ai-msg-actions">${jumpHtml}${linksHtml}</div>` : ''}
        </div>
      `;
    })
    .join('');
}

function buildHomeHtml() {
  const home = CARDS.home.panel;
  const about = CARDS.about.panel;
  const projects = CARDS.projects.panel;
  const certs = CARDS.certs.panel;

  let tabContent = '';
  if (state.homeTab === 'ai') {
    const msgsHtml = renderAiMessagesHtml();

    tabContent = `
      <div class="ai-console-box">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <span class="ph-badge orange">ASK JEET AI · PORTFOLIO CONTEXT ENGINE</span>
          <button class="mini-link-btn" type="button" id="ai-clear-btn" style="padding:3px 9px;font-size:11.5px;">Clear Chat</button>
        </div>
        <div class="ai-prompt-chips">
          ${AI_PRESETS.map(
      (q, idx) =>
        `<button class="ai-chip-btn" type="button" data-ai-preset="${idx}">${esc(q)}</button>`,
    ).join('')}
        </div>
        <div class="ai-transcript" id="home-ai-transcript">${msgsHtml}</div>
        <form class="ai-input-row" id="home-ai-form">
          <input type="text" id="home-ai-input" placeholder="Ask anything: e.g. 'Tell me about Karvaan', 'Python skills', 'Freelance pricing', 'Keyanna QA'…" autocomplete="off">
          <button class="ph-btn-orange" type="submit">Ask →</button>
        </form>
      </div>
    `;
  } else if (state.homeTab === 'code') {
    tabContent = `
      <div class="pr-feed">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:4px;">
          <span class="ph-badge green">LIVE ENGINEERING LOG · 58 REPOS</span>
          <button class="mini-link-btn" type="button" data-open-win="projects">Browse All 58 Repos →</button>
        </div>
        <div class="pr-row">
          <div>
            <h4>feat(lms): ship ClassFlow course management &amp; analytics</h4>
            <p>React.js + PHP + MySQL LMS streamlining educational workflows and secure auth (Nov 2025 – Jan 2026).</p>
          </div>
          <a class="mini-link-btn" href="https://class-flow-two.vercel.app" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
        </div>
        <div class="pr-row">
          <div>
            <h4>feat(agritech): launch GreenGo Crop Helper AI insights</h4>
            <p>Soil health analysis, weather recommendations, and crop planning for sustainable farming.</p>
          </div>
          <a class="mini-link-btn" href="https://green-go-crop-helper-delta.vercel.app/" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
        </div>
        <div class="pr-row">
          <div>
            <h4>sec(forensics): Deloitte Cyber Security log breach investigation</h4>
            <p>Web activity log analysis to surface anomalous user behavior and incident root cause.</p>
          </div>
          <button class="mini-link-btn" type="button" data-open-win="experience">Career.log →</button>
        </div>
        <div class="pr-row">
          <div>
            <h4>qa(assurance): Keyanna Technology Pvt Ltd internship completion</h4>
            <p>Software testing, defect triage, test assurance, and quality sign-off (May–Jul 2026, Ahmedabad).</p>
          </div>
          <button class="mini-link-btn" type="button" data-open-win="experience">Read More →</button>
        </div>
      </div>
    `;
  } else {
    tabContent = `
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <span class="ph-badge orange">OPEN TO WORK · AHMEDABAD (ON-SITE · HYBRID) &amp; FREELANCE</span>
          <button class="mini-link-btn primary" type="button" data-open-win="contact">Send Direct Message →</button>
        </div>
        <div class="bento-grid-3">
          ${certs.services
        .map(
          (s) => `
            <div class="ph-card">
              <span class="ph-badge">${esc(s.price)}</span>
              <h3>${esc(s.title)}</h3>
              <p>${esc(s.detail)}</p>
              <div class="card-actions-row">
                <button class="mini-link-btn" type="button" data-open-win="contact">Book Slot →</button>
              </div>
            </div>
          `,
        )
        .join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="home-shell">
      <aside class="home-sidebar" aria-label="Window navigation">
        <div>
          <div class="sidebar-group-title">JeetOS Explorer</div>
          <div class="sidebar-nav">
            <button class="sidebar-link active" type="button" data-open-win="home">
              <span>home.mdx</span>
              <span class="ph-badge orange" style="padding:1px 5px;font-size:10px">YOU</span>
            </button>
            <button class="sidebar-link" type="button" data-open-win="about">about.md</button>
            <button class="sidebar-link" type="button" data-open-win="skills">skills.json</button>
            <button class="sidebar-link" type="button" data-open-win="projects">projects/ (58)</button>
            <button class="sidebar-link" type="button" data-open-win="experience">career.log</button>
            <button class="sidebar-link" type="button" data-open-win="certs">honors.md</button>
            <button class="sidebar-link" type="button" data-open-win="contact">dispatch.app</button>
            <button class="sidebar-link" type="button" data-open-win="terminal">bash ~/shell</button>
          </div>
        </div>

        <div>
          <div class="sidebar-group-title">Socials &amp; Labs</div>
          <div class="sidebar-nav">
            <a class="sidebar-link" href="${esc(SITE_META.links.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a class="sidebar-link" href="${esc(SITE_META.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a class="sidebar-link" href="${esc(SITE_META.links.instagram)}" target="_blank" rel="noopener noreferrer">@sketchingcode ↗</a>
            <a class="sidebar-link" href="./marionette3d.html">3D Puppet Stage ↗</a>
          </div>
        </div>

        <div class="sidebar-status-card">
          <div class="status-live-row">
            <span class="live-pulse"></span>
            <span>Founder @ SecurArua</span>
          </div>
          <div style="color:var(--text-secondary)">M.Sc. IT Rep · Synapse Committee<br>DAU (DA-IICT) · AIR 59</div>
        </div>
      </aside>

      <div class="home-main">
        <!-- Hero -->
        <section class="ph-hero">
          <div>
            <div class="hero-eyebrow">
              <span>●</span>
              <span>INNOVATE · DEVELOP · SECURE · @SKETCHINGCODE</span>
            </div>
            <h1 class="hero-title">Your engineering <span class="highlight">context layer.</span></h1>
            <p class="hero-subtitle">
              <strong>Jeet Pitale</strong> — M.Sc. IT @ DAU (<strong>AIR 59 – DA-IICT</strong>), M.Sc. IT Representative @ <strong>Synapse Annual Festival Committee</strong>, Founder @ <strong>SecurArua</strong>, Full-Stack &amp; AppSec builder.
            </p>
            <div class="hero-cta-row">
              <button class="ph-btn-primary" type="button" data-open-win="projects">Explore 58 Projects</button>
              <button class="ph-btn-secondary" type="button" data-open-win="contact">Talk to Jeet</button>
              <button class="ph-btn-secondary" type="button" data-open-win="terminal">Open Terminal</button>
            </div>
            <div class="hero-cli-box">
              <span class="hero-cli-prefix">$</span>
              <span>npx @sketchingcode/whoami --verify-air59</span>
              <button class="hero-cli-copy" type="button" id="copy-cli-btn">Copy</button>
            </div>
          </div>

          <div class="hero-side-card">
            <div class="mascot-row">
              <img class="mascot-avatar" src="./assets/bg-portrait.jpg" alt="Jeet Pitale portrait">
              <div class="mascot-meta">
                <h3>Jeet Pitale</h3>
                <p>M.Sc. IT @ DAU · He/Him</p>
                <span class="ph-badge green" style="margin-top:5px;">Open to Work · On-site / Hybrid</span>
              </div>
            </div>
            <div class="mini-metrics-grid">
              ${about.stats
      .map(
        (s) => `
                <div class="mini-metric">
                  <div class="val">${esc(s.value)}</div>
                  <div class="lbl">${esc(s.label)}</div>
                </div>
              `,
      )
      .join('')}
            </div>
            <div style="font-size:12px;color:var(--text-secondary);">
              Tip: Drag any window titlebar, press <strong>⌘K</strong> to jump anywhere, or click desktop icons.
            </div>
          </div>
        </section>

        <!-- PostHog-Style 3-Tab Showcase -->
        <section>
          <div class="showcase-tabs-wrap">
            <div class="showcase-tablist" role="tablist">
              <button class="showcase-tab-btn ${state.homeTab === 'ai' ? 'active' : ''}" type="button" data-home-tab="ai">Ask Jeet AI</button>
              <button class="showcase-tab-btn ${state.homeTab === 'code' ? 'active' : ''}" type="button" data-home-tab="code">Product &amp; Code Layer</button>
              <button class="showcase-tab-btn ${state.homeTab === 'ship' ? 'active' : ''}" type="button" data-home-tab="ship">Hire &amp; Services</button>
            </div>
            <div class="showcase-panel">${tabContent}</div>
          </div>
        </section>

        <!-- Featured Builds Bento -->
        <section>
          <div class="section-header-row">
            <div>
              <h2 class="section-h2">Flagship Builds</h2>
              <p class="section-sub">LinkedIn featured systems paired with live Vercel deployments.</p>
            </div>
            <button class="mini-link-btn primary" type="button" data-open-win="projects">Open Projects Explorer →</button>
          </div>
          <div class="bento-grid-2">
            ${projects.items
      .map(
        (item) => `
              <article class="ph-card clickable">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <span class="ph-badge">${esc(item.tag)}</span>
                </div>
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.description)}</p>
                <div class="chip-list">
                  ${item.chips.map((c) => `<span class="tech-chip">${esc(c)}</span>`).join('')}
                </div>
                <div class="card-actions-row">
                  <a class="mini-link-btn" href="${esc(item.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                  ${item.demo ? `<a class="mini-link-btn primary" href="${esc(item.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
                </div>
              </article>
            `,
      )
      .join('')}
          </div>
        </section>

        <!-- Hall of Fame Strip -->
        <section>
          <div class="section-header-row">
            <div>
              <h2 class="section-h2">Hall of Fame &amp; Affiliations</h2>
              <p class="section-sub">${esc(home.terminal[1].out)} · ${esc(home.terminal[2].out)}</p>
            </div>
            <button class="mini-link-btn" type="button" data-open-win="certs">View All Honors →</button>
          </div>
          <div class="bento-grid-4">
            ${certs.certs
      .slice(0, 4)
      .map(
        (c) => `
              <div class="ph-card">
                <span class="ph-badge orange">${esc(c.code)}</span>
                <h3 style="font-size:14px;">${esc(c.title)}</h3>
                <p style="font-size:12px;">${esc(c.detail)}</p>
              </div>
            `,
      )
      .join('')}
          </div>
        </section>

        <!-- In-Window Footer -->
        <footer class="home-win-footer">
          <span>&copy; ${new Date().getFullYear()} Jeet Pitale (@sketchingcode) · All rights reserved.</span>
          <div class="home-win-footer-links">
            <a href="${esc(SITE_META.links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${esc(SITE_META.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="${esc(SITE_META.links.instagram)}" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="${esc(SITE_META.links.email)}">Email</a>
          </div>
        </footer>
      </div>
    </div>
  `;
}

function bindHomeEvents(body) {
  body.querySelector('#copy-cli-btn')?.addEventListener('click', () => {
    copyText('npx @sketchingcode/whoami --verify-air59', 'Copied command');
  });

  body.querySelectorAll('[data-home-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.homeTab = btn.dataset.homeTab;
      renderWindowBody('home');
    });
  });

  const updateAiTranscript = (focusInput = false) => {
    const tr = body.querySelector('#home-ai-transcript');
    if (tr) {
      tr.innerHTML = renderAiMessagesHtml();
      tr.scrollTo({ top: tr.scrollHeight, behavior: 'auto' });
    }
    if (focusInput) body.querySelector('#home-ai-input')?.focus();
  };

  body.querySelector('#ai-clear-btn')?.addEventListener('click', () => {
    state.aiConversation = [
      {
        q: 'Reset chat',
        a: 'Conversation cleared! Ask anything about Jeet’s projects (ClassFlow, GreenGo, Karvaan, SUNO), skills, internships, DA-IICT AIR 59, or freelance rates.',
        bullets: [],
        links: [],
        jump: null,
      },
    ];
    updateAiTranscript(true);
  });

  body.querySelectorAll('[data-ai-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = AI_PRESETS[Number(btn.dataset.aiPreset)];
      if (!q) return;
      state.aiConversation.push(answerJeetQuery(q));
      updateAiTranscript(true);
    });
  });

  const aiForm = body.querySelector('#home-ai-form');
  aiForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = body.querySelector('#home-ai-input');
    const q = input?.value.trim();
    if (!q) return;
    state.aiConversation.push(answerJeetQuery(q));
    input.value = '';
    updateAiTranscript(true);
  });
}

/* --------------------------------------------------------------------------
   2. About Window
   -------------------------------------------------------------------------- */
function buildAboutHtml() {
  const about = CARDS.about.panel;
  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">${esc(about.eyebrow)}</span>
          <h1>${esc(about.headline)}</h1>
          <p>${esc(SITE_META.role)} · Ahmedabad, Gujarat, India</p>
        </div>
        <button class="ph-btn-primary" type="button" data-open-win="contact">Connect With Jeet →</button>
      </div>

      <div class="bento-grid-4">
        ${about.stats
      .map(
        (s) => `
          <div class="ph-card">
            <div style="font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--ph-orange)">${esc(s.value)}</div>
            <div style="font-size:12.5px;color:var(--text-secondary);font-weight:600">${esc(s.label)}</div>
          </div>
        `,
      )
      .join('')}
      </div>

      <div class="ph-card" style="gap:12px;">
        <span class="ph-badge">BIOGRAPHY</span>
        ${about.paragraphs.map((p) => `<p style="font-size:14px;color:var(--text-primary);line-height:1.65;">${esc(p)}</p>`).join('')}
      </div>

      <div class="bento-grid-2">
        <div class="ph-card">
          <span class="ph-badge green">KEY HIGHLIGHTS</span>
          <ul style="margin:4px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:7px;font-size:13px;color:var(--text-secondary);">
            ${about.highlights.map((h) => `<li><strong style="color:var(--text-primary)">${esc(h)}</strong></li>`).join('')}
          </ul>
        </div>
        <div class="ph-card">
          <span class="ph-badge orange">CORE FOCUS AREAS</span>
          <div class="chip-list" style="margin-top:6px;">
            ${about.interests.map((i) => `<span class="tech-chip" style="font-size:12.5px;padding:5px 10px;">${esc(i)}</span>`).join('')}
          </div>
          <div class="card-actions-row">
            <button class="mini-link-btn" type="button" data-open-win="skills">Inspect Tech Stack →</button>
            <button class="mini-link-btn primary" type="button" data-open-win="projects">View Builds →</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   3. Skills Window
   -------------------------------------------------------------------------- */
function buildSkillsHtml() {
  const skills = CARDS.skills.panel;
  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">${esc(skills.eyebrow)}</span>
          <h1>${esc(skills.headline)}</h1>
          <p>Frontend engineering, full-stack PHP/Node/SQL/MongoDB systems, cloud platforms, QA assurance &amp; application security.</p>
        </div>
        <button class="ph-btn-secondary" type="button" data-open-win="projects">See In Production →</button>
      </div>

      <div class="bento-grid-2">
        ${skills.groups
      .map(
        (g) => `
          <div class="ph-card" style="gap:12px;">
            <span class="ph-badge">${esc(g.tag)}</span>
            <h3>${esc(g.title)}</h3>
            ${g.bars
            .map(
              (b) => `
              <div class="skill-bar-row">
                <div class="skill-bar-top">
                  <span>${esc(b.name)}</span>
                  <span style="font-family:var(--font-mono);color:var(--ph-orange)">${esc(b.pct)}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-fill" style="width:${Number(b.pct)}%"></div>
                </div>
              </div>
            `,
            )
            .join('')}
          </div>
        `,
      )
      .join('')}
      </div>

      <div class="ph-card">
        <span class="ph-badge green">COMPLETE TOOLKIT (${skills.toolkit.length} MODULES)</span>
        <div class="chip-list" style="margin-top:6px;gap:7px;">
          ${skills.toolkit.map((t) => `<span class="tech-chip" style="font-size:12px;padding:5px 10px;">${esc(t)}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   4. Projects Window (Flagships + Searchable GitHub Archive)
   -------------------------------------------------------------------------- */
function buildProjectsHtml() {
  const proj = CARDS.projects.panel;
  const q = state.projectQuery.toLowerCase();

  const matchesFilter = (text, tag = '') => {
    const combined = `${text} ${tag}`.toLowerCase();
    if (q && !combined.includes(q)) return false;
    if (state.projectFilter === 'all') return true;
    if (state.projectFilter === 'edtech') return /\blms\b|edtech|learniverse|classflow|educater|publication/.test(combined);
    if (state.projectFilter === 'ai') return /\bai\b|agritech|greengo|cosmo|karvaan|python|sat-sa/.test(combined);
    if (state.projectFilter === 'web') return /typescript|javascript|kotlin|hack|civic|suno|reware|cardzo|queue/.test(combined);
    return true;
  };

  const flagships = proj.items.filter((i) => matchesFilter(`${i.title} ${i.description} ${i.chips.join(' ')}`, i.tag));
  const archive = proj.moreRepos.filter((r) => matchesFilter(`${r.name} ${r.desc} ${r.lang}`));

  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">${esc(proj.eyebrow)}</span>
          <h1>${esc(proj.headline)}</h1>
          <p>${proj.items.length} featured flagship platforms plus ${proj.moreRepos.length} selected builds from Jeet's 58 GitHub repositories.</p>
        </div>
        <a class="ph-btn-primary" href="${esc(proj.githubAllUrl)}" target="_blank" rel="noopener noreferrer">View All 58 Repos on GitHub ↗</a>
      </div>

      <div class="projects-toolbar">
        <input class="projects-search" id="proj-search-input" type="search" value="${esc(state.projectQuery)}" placeholder="Filter builds by name, stack (React, PHP, Python, AI)…" autocomplete="off">
        <div class="filter-pills">
          ${[
      ['all', 'All Builds'],
      ['edtech', 'EdTech & LMS'],
      ['ai', 'AI & AgriTech'],
      ['web', 'Web & Hackathons'],
    ]
      .map(
        ([k, lbl]) =>
          `<button class="filter-pill ${state.projectFilter === k ? 'active' : ''}" type="button" data-proj-filter="${k}">${lbl}</button>`,
      )
      .join('')}
        </div>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">Flagship Platforms (${flagships.length})</h2>
        </div>
        <div class="bento-grid-2">
          ${flagships.length
      ? flagships
        .map(
          (item) => `
              <article class="ph-card clickable">
                <span class="ph-badge">${esc(item.tag)}</span>
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.description)}</p>
                <div class="chip-list">
                  ${item.chips.map((c) => `<span class="tech-chip">${esc(c)}</span>`).join('')}
                </div>
                <div class="card-actions-row">
                  <a class="mini-link-btn" href="${esc(item.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                  ${item.demo ? `<a class="mini-link-btn primary" href="${esc(item.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
                </div>
              </article>
            `,
        )
        .join('')
      : `<div class="ph-card"><p>No flagship projects match "${esc(state.projectQuery)}".</p></div>`
    }
        </div>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">GitHub &amp; Hackathon Archive (${archive.length})</h2>
        </div>
        <div class="bento-grid-3">
          ${archive.length
      ? archive
        .map(
          (r) => `
              <article class="ph-card clickable">
                <span class="ph-badge">${esc(r.lang)}</span>
                <h3 style="font-size:14.5px">${esc(r.name)}</h3>
                <p style="font-size:12.5px">${esc(r.desc)}</p>
                <div class="card-actions-row">
                  <a class="mini-link-btn" href="${esc(r.github)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
                  ${r.demo ? `<a class="mini-link-btn primary" href="${esc(r.demo)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>` : ''}
                </div>
              </article>
            `,
        )
        .join('')
      : `<div class="ph-card"><p>No archive builds match that filter.</p></div>`
    }
        </div>
      </div>
    </div>
  `;
}

function bindProjectsEvents(body) {
  const inp = body.querySelector('#proj-search-input');
  inp?.addEventListener('input', () => {
    state.projectQuery = inp.value;
    const caret = inp.selectionStart;
    renderWindowBody('projects');
    const nextInp = state.openWindows.get('projects')?.el.querySelector('#proj-search-input');
    if (nextInp) {
      nextInp.focus();
      nextInp.setSelectionRange(caret, caret);
    }
  });

  body.querySelectorAll('[data-proj-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectFilter = btn.dataset.projFilter;
      renderWindowBody('projects');
    });
  });
}

/* --------------------------------------------------------------------------
   5. Experience & Education Window
   -------------------------------------------------------------------------- */
function buildExperienceHtml() {
  const exp = CARDS.experience.panel;
  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">${esc(exp.eyebrow)}</span>
          <h1>${esc(exp.headline)}</h1>
          <p>Leadership at SecurArua, DA-IICT Campus Design, Keyanna QA Internship, Deloitte Cyber Simulation &amp; Academic Track.</p>
        </div>
        <a class="ph-btn-secondary" href="${esc(SITE_META.links.linkedin)}" target="_blank" rel="noopener noreferrer">View LinkedIn ↗</a>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">Work &amp; Leadership Timeline</h2>
        </div>
        <div class="timeline-list">
          ${exp.timeline
      .map(
        (t) => `
            <div class="timeline-item">
              <div class="timeline-period">${esc(t.period)}</div>
              <h3 class="timeline-role">${esc(t.role)}</h3>
              <p class="timeline-desc">${esc(t.summary)}</p>
            </div>
          `,
      )
      .join('')}
        </div>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">Education</h2>
        </div>
        <div class="bento-grid-3">
          ${exp.education
      .map(
        (ed) => `
            <div class="ph-card">
              <span class="ph-badge green">${esc(ed.period)}</span>
              <h3>${esc(ed.degree)}</h3>
              <div style="font-size:12.5px;font-weight:700;color:var(--text-primary)">${esc(ed.institute)}</div>
              <p>${esc(ed.detail)}</p>
            </div>
          `,
      )
      .join('')}
        </div>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   6. Achievements & Freelance Services Window
   -------------------------------------------------------------------------- */
function buildAchievementsHtml() {
  const certs = CARDS.certs.panel;
  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">${esc(certs.eyebrow)}</span>
          <h1>${esc(certs.headline)}</h1>
          <p>Competition podiums, academic merit scholarships, community events, and freelance offerings.</p>
        </div>
        <button class="ph-btn-primary" type="button" data-open-win="contact">Hire for Freelance →</button>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">Honors &amp; Hackathons</h2>
        </div>
        <div class="bento-grid-2">
          ${certs.certs
      .map(
        (c) => `
            <div class="ph-card">
              <span class="ph-badge orange">${esc(c.code)}</span>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.detail)}</p>
            </div>
          `,
      )
      .join('')}
        </div>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">Freelance Services</h2>
        </div>
        <div class="bento-grid-3">
          ${certs.services
      .map(
        (s) => `
            <div class="ph-card">
              <span class="ph-badge green">${esc(s.price)}</span>
              <h3>${esc(s.title)}</h3>
              <p>${esc(s.detail)}</p>
              <div class="card-actions-row">
                <button class="mini-link-btn primary" type="button" data-open-win="contact">Request Quote →</button>
              </div>
            </div>
          `,
      )
      .join('')}
        </div>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   7. Contact / Dispatch Window
   -------------------------------------------------------------------------- */
function buildContactHtml() {
  const contact = CARDS.contact.panel;
  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">${esc(contact.eyebrow)}</span>
          <h1>${esc(contact.headline)}</h1>
          <p>${esc(contact.lead)}</p>
        </div>
      </div>

      <div class="contact-grid">
        <form class="ph-card" id="contact-dispatch-form">
          <h3>Send Direct Message</h3>
          <div class="form-field">
            <label for="c-name">Your Name</label>
            <input id="c-name" type="text" required placeholder="e.g. Recruiter / Founder / Collaborator">
          </div>
          <div class="form-field">
            <label for="c-email">Email Address</label>
            <input id="c-email" type="email" required placeholder="you@company.com">
          </div>
          <div class="form-field">
            <label for="c-msg">Message</label>
            <textarea id="c-msg" rows="4" required placeholder="Project scope, full-stack / AppSec role, or hackathon invite…"></textarea>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <button class="ph-btn-orange" type="submit">Dispatch Message →</button>
            <span id="contact-status" style="font-size:12.5px;font-weight:600;color:var(--ph-emerald);"></span>
          </div>
        </form>

        <div class="ph-card">
          <span class="ph-badge green">DIRECT CHANNELS</span>
          <h3>Verified Links</h3>
          <p>Fastest response via email or LinkedIn. Follow UI, coding &amp; cybersecurity posts on Instagram <strong>@sketchingcode</strong>.</p>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
            ${contact.socials
      .map(
        (s) => `
              <a class="mini-link-btn" style="justify-content:space-between;padding:9px 12px;" href="${esc(s.href)}" ${s.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                <span>${esc(s.label)}</span>
                <span>↗</span>
              </a>
            `,
      )
      .join('')}
            <button class="mini-link-btn" id="copy-email-btn" style="justify-content:space-between;padding:9px 12px;" type="button">
              <span>Copy Email Address</span>
              <span>⌘C</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindContactEvents(body) {
  body.querySelector('#copy-email-btn')?.addEventListener('click', () => {
    copyText(SITE_META.links.emailLabel, 'Copied email');
  });

  body.querySelector('#contact-dispatch-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = body.querySelector('#c-name').value.trim();
    const status = body.querySelector('#contact-status');
    status.textContent = `Message queued for Jeet Pitale, ${name}! ✓`;
    showToast(`Dispatched message from ${name}`);
    e.target.reset();
  });
}

/* --------------------------------------------------------------------------
   8. Interactive Terminal Window
   -------------------------------------------------------------------------- */
function buildTerminalHtml() {
  return `
    <div class="terminal-window-body" id="term-output">
      ${state.terminalHistory
      .map((l) => `<div class="term-line term-${esc(l.type)}">${esc(l.text)}</div>`)
      .join('')}
      <form class="term-input-form" id="term-form">
        <span class="term-prompt">jeet@dau:~/sketchingcode$</span>
        <input class="term-input" id="term-input" type="text" autocomplete="off" spellcheck="false" placeholder="type 'help'…">
      </form>
    </div>
  `;
}

function runTerminalCommand(raw) {
  const cmd = raw.trim();
  state.terminalHistory.push({ type: 'cmd', text: `jeet@dau:~/sketchingcode$ ${cmd}` });
  const parts = cmd.toLowerCase().split(/\s+/);
  const head = parts[0];
  const arg = parts[1] || '';

  if (!cmd) return;
  if (head === 'clear') {
    state.terminalHistory = [];
    return;
  }
  if (head === 'help') {
    state.terminalHistory.push(
      { type: 'success', text: 'Available commands:' },
      { type: 'muted', text: '  whoami           Show operator bio & rank (AIR 59)' },
      { type: 'muted', text: '  ls               List JeetOS desktop apps & files' },
      { type: 'muted', text: '  open <app>       Open home|about|skills|projects|experience|certs|contact|trash' },
      { type: 'muted', text: '  theme <mode>     Switch light / dark' },
      { type: 'muted', text: '  screensaver      Start retro JeetOS screensaver' },
      { type: 'muted', text: '  bios / reboot    Replay JeetOS BIOS boot sequence' },
      { type: 'muted', text: '  3d               Launch 3D Puppet Hand stage' },
      { type: 'muted', text: '  clear            Clear terminal output' },
    );
    return;
  }
  if (head === 'whoami') {
    state.terminalHistory.push(
      { type: 'success', text: 'Jeet Pitale (He/Him) — @sketchingcode' },
      { type: 'muted', text: 'M.Sc. IT @ Dhirubhai Ambani University (DA-IICT) | AIR 59' },
      { type: 'muted', text: 'Founder @ SecurArua · 58 GitHub Repos · Ahmedabad, Gujarat, India' },
    );
    return;
  }
  if (head === 'ls') {
    state.terminalHistory.push({
      type: 'muted',
      text: 'home.mdx  about.md  skills.json  projects/  career.log  honors.md  dispatch.app  3D_Stage.app  Trash/',
    });
    return;
  }
  if (head === 'open') {
    if (WINDOW_META[arg]) {
      openWindow(arg);
      state.terminalHistory.push({ type: 'success', text: `Opened window: ${WINDOW_META[arg].title}` });
    } else {
      state.terminalHistory.push({ type: 'accent', text: `Unknown window "${arg}". Try: about, skills, projects, experience, certs, contact` });
    }
    return;
  }
  if (head === 'theme') {
    const next = arg === 'dark' || arg === 'light' ? arg : state.theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    state.terminalHistory.push({ type: 'success', text: `Theme set to ${next}` });
    return;
  }
  if (head === 'screensaver') {
    startScreensaver();
    state.terminalHistory.push({ type: 'success', text: 'Launching screensaver…' });
    return;
  }
  if (head === 'bios' || head === 'reboot') {
    runBiosSequence();
    state.terminalHistory.push({ type: 'success', text: 'Rebooting JeetOS BIOS…' });
    return;
  }
  if (head === '3d') {
    window.location.href = './marionette3d.html';
    return;
  }
  state.terminalHistory.push({ type: 'accent', text: `bash: ${cmd}: command not found (try "help")` });
}

function bindTerminalEvents(body) {
  const form = body.querySelector('#term-form');
  const inp = body.querySelector('#term-input');
  body.querySelector('#term-output')?.addEventListener('click', () => inp?.focus());
  inp?.focus();

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    runTerminalCommand(inp.value);
    renderWindowBody('terminal');
    const out = state.openWindows.get('terminal')?.el.querySelector('.window-body');
    if (out) out.scrollTop = out.scrollHeight;
  });
}

/* --------------------------------------------------------------------------
   9. Display & Wallpaper Settings Window
   -------------------------------------------------------------------------- */
function buildDisplayHtml() {
  const wallpapers = [
    { id: 'workspace-art', name: 'Sketching Hedgehog (Minimal)', desc: 'Calm cream stationery canvas with a bespectacled hedgehog sketching code & shield.' },
    { id: 'studio-grid', name: 'Studio Cream Grid', desc: 'Clean PostHog-inspired warm technical paper grid.' },
    { id: 'keyboard-garden', name: 'Sage Dot Matrix', desc: 'Minimal botanical sage surface with subtle dotted canvas.' },
    { id: 'startup-monopoly', name: 'Startup Checker', desc: 'Warm retro board-game sand check pattern.' },
  ];

  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge orange">DISPLAY PREFERENCES</span>
          <h1>Theme &amp; Wallpapers</h1>
          <p>Switch between PostHog Warm Cream (Light) and Dark Graphite, choose your desktop backdrop, or test the retro screensaver.</p>
        </div>
      </div>

      <div class="ph-card">
        <span class="ph-badge">COLOR MODE</span>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
          <button class="${state.theme === 'light' ? 'ph-btn-primary' : 'ph-btn-secondary'}" type="button" data-set-theme="light">☀ Light Cream (PostHog)</button>
          <button class="${state.theme === 'dark' ? 'ph-btn-primary' : 'ph-btn-secondary'}" type="button" data-set-theme="dark">☾ Dark Graphite</button>
          <button class="ph-btn-secondary" type="button" id="launch-screensaver-btn">Launch Screensaver</button>
        </div>
      </div>

      <div>
        <div class="section-header-row">
          <h2 class="section-h2">Desktop Wallpapers</h2>
        </div>
        <div class="bento-grid-2">
          ${wallpapers
      .map(
        (wp) => `
            <button class="ph-card clickable" type="button" data-set-wallpaper="${wp.id}" style="text-align:left;${state.wallpaper === wp.id ? 'border-color:var(--ph-orange);box-shadow:0 3px 0 var(--ph-orange);' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <h3 style="font-size:15px;">${esc(wp.name)}</h3>
                ${state.wallpaper === wp.id ? '<span class="ph-badge orange">ACTIVE</span>' : ''}
              </div>
              <p>${esc(wp.desc)}</p>
            </button>
          `,
      )
      .join('')}
        </div>
      </div>
    </div>
  `;
}

function bindDisplayEvents(body) {
  body.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => setTheme(btn.dataset.setTheme));
  });
  body.querySelectorAll('[data-set-wallpaper]').forEach((btn) => {
    btn.addEventListener('click', () => setWallpaper(btn.dataset.setWallpaper));
  });
  body.querySelector('#launch-screensaver-btn')?.addEventListener('click', startScreensaver);
}

/* --------------------------------------------------------------------------
   10. Trash Easter-Egg Window
   -------------------------------------------------------------------------- */
function buildTrashHtml() {
  return `
    <div class="win-pad">
      <div class="win-hero-banner">
        <div>
          <span class="ph-badge">TRASH BIN · 3 ITEMS</span>
          <h1>Discarded Prototypes</h1>
          <p>Things Jeet left behind on the road to cleaner engineering.</p>
        </div>
      </div>

      <div class="pr-feed">
        <div class="pr-row">
          <div>
            <h4>generic_neon_purple_saas_hero.css</h4>
            <p>Deleted because every developer site shouldn't look like the exact same dark purple gradient template.</p>
          </div>
          <span class="ph-badge">42 KB</span>
        </div>
        <div class="pr-row">
          <div>
            <h4>sleep_schedule_during_hackathons.ics</h4>
            <p>Archived at VCET Hackathon '24 &amp; HackOut'26. Replaced with caffeine and clean shipping.</p>
          </div>
          <span class="ph-badge">0 KB</span>
        </div>
        <div class="pr-row">
          <div>
            <h4>spicy_easter_egg.txt</h4>
            <p>Curiosity rewarded. Want to see the experimental interactive WebGL 3D Puppet Hand stage too?</p>
          </div>
          <a class="mini-link-btn primary" href="./marionette3d.html">Open 3D Stage ↗</a>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Command Palette (⌘K)
   ========================================================================== */
function getCmdkItems() {
  return [
    ...Object.entries(WINDOW_META).map(([id, m]) => ({
      title: `Open ${m.title}`,
      tag: 'Window',
      action: () => openWindow(id),
    })),
    ...CARDS.projects.panel.items.map((p) => ({
      title: `Project: ${p.title} (${p.chips.join(', ')})`,
      tag: 'Flagship',
      action: () => openWindow('projects'),
    })),
    {
      title: 'Switch Light / Dark Theme',
      tag: 'Display',
      action: () => setTheme(state.theme === 'light' ? 'dark' : 'light'),
    },
    {
      title: 'Launch Screensaver',
      tag: 'Fun',
      action: startScreensaver,
    },
    {
      title: 'Launch 3D Puppet Stage (hand.glb)',
      tag: 'App',
      action: () => { window.location.href = './marionette3d.html'; },
    },
    {
      title: 'Visit GitHub (@JeetPitale — 58 Repos)',
      tag: 'Link',
      action: () => window.open(SITE_META.links.github, '_blank', 'noopener'),
    },
    {
      title: 'Visit Instagram (@sketchingcode)',
      tag: 'Link',
      action: () => window.open(SITE_META.links.instagram, '_blank', 'noopener'),
    },
  ];
}

function openCmdk() {
  closeAllDropdowns();
  els.cmdkBackdrop.classList.add('open');
  els.cmdkInput.value = '';
  renderCmdkResults('');
  setTimeout(() => els.cmdkInput.focus(), 20);
}

function closeCmdk() {
  els.cmdkBackdrop.classList.remove('open');
}

function renderCmdkResults(query) {
  const q = query.trim().toLowerCase();
  const list = getCmdkItems().filter((it) => !q || `${it.title} ${it.tag}`.toLowerCase().includes(q));
  els.cmdkResults.innerHTML = list.length
    ? list
      .map(
        (it, idx) => `
        <button class="cmdk-item" type="button" data-cmdk-idx="${idx}">
          <span>${esc(it.title)}</span>
          <span class="dropdown-kbd">${esc(it.tag)}</span>
        </button>
      `,
      )
      .join('')
    : `<div style="padding:14px;font-size:13px;color:var(--text-muted);">No matches for "${esc(query)}".</div>`;

  els.cmdkResults.querySelectorAll('[data-cmdk-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.cmdkIdx);
      closeCmdk();
      list[idx]?.action();
    });
  });
}

/* ==========================================================================
   Screensaver (Retro Bouncing Badge)
   ========================================================================== */
function startScreensaver() {
  closeAllDropdowns();
  els.screensaverOverlay.classList.add('open');
  const canvas = els.screensaverCanvas;
  const ctx = canvas.getContext('2d');
  let x = 120;
  let y = 120;
  let vx = 2.6;
  let vy = 2.1;
  const colors = ['#F54E00', '#EB9D2A', '#2F80FA', '#47C861', '#B62AD9'];
  let cIdx = 0;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();

  const frame = () => {
    if (!els.screensaverOverlay.classList.contains('open')) return;
    ctx.fillStyle = 'rgba(20, 21, 25, 0.28)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const bw = 210;
    const bh = 68;
    x += vx;
    y += vy;
    if (x <= 0 || x + bw >= canvas.width) {
      vx *= -1;
      cIdx = (cIdx + 1) % colors.length;
    }
    if (y <= 0 || y + bh >= canvas.height) {
      vy *= -1;
      cIdx = (cIdx + 1) % colors.length;
    }

    ctx.fillStyle = colors[cIdx];
    ctx.strokeStyle = '#FAFAFA';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, bw, bh, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = '800 18px "Bricolage Grotesque", sans-serif';
    ctx.fillText('<JeetPitale/>', x + 22, y + 32);
    ctx.font = '600 12px "Source Code Pro", monospace';
    ctx.fillText('@sketchingcode · AIR 59', x + 22, y + 52);

    state.screensaverRaf = requestAnimationFrame(frame);
  };
  state.screensaverRaf = requestAnimationFrame(frame);
}

function stopScreensaver() {
  els.screensaverOverlay.classList.remove('open');
  if (state.screensaverRaf) cancelAnimationFrame(state.screensaverRaf);
}

/* ==========================================================================
   Taskbar Dropdowns, Global Delegation & Clock
   ========================================================================== */
function closeAllDropdowns() {
  document.querySelectorAll('.os-dropdown.open').forEach((d) => d.classList.remove('open'));
  document.querySelectorAll('[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}

function toggleDropdown(btnId, menuId) {
  const btn = document.getElementById(btnId);
  const menu = document.getElementById(menuId);
  if (!btn || !menu) return;
  const willOpen = !menu.classList.contains('open');
  closeAllDropdowns();
  if (willOpen) {
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

function updateClock() {
  const now = new Date();
  els.clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function handleActions(action) {
  closeAllDropdowns();
  if (action === 'cmdk') openCmdk();
  if (action === 'screensaver') startScreensaver();
  if (action === 'bios') runBiosSequence();
  if (action === 'minimize-all') {
    [...state.openWindows.keys()].forEach((id) => minimizeWindow(id));
  }
  if (action === 'tile-windows') {
    let idx = 0;
    const stageRect = els.desktopStage.getBoundingClientRect();
    state.openWindows.forEach((win, id) => {
      win.minimized = false;
      win.maximized = false;
      win.el.classList.remove('is-minimized', 'is-maximized');
      const nx = Math.min(stageRect.width - 360, 40 + idx * 34);
      const ny = Math.min(stageRect.height - 280, 22 + idx * 30);
      win.x = nx;
      win.y = ny;
      win.el.style.left = `${nx}px`;
      win.el.style.top = `${ny}px`;
      focusWindow(id);
      idx += 1;
    });
    renderMinimizedDock();
  }
}

/* ==========================================================================
   BIOS / POST Boot Sequence
   ========================================================================== */
const BIOS_STEPS = [
  { text: 'Checking DAU (DA-IICT) M.Sc. IT Kernel [AIR 59]', status: '[ OK ]', pct: 22, label: 'Verifying academic kernel…' },
  { text: 'Mounting 58 GitHub Repositories & Vercel Demos',   status: '[ OK ]', pct: 46, label: 'Indexing Flagships & Archive…' },
  { text: 'Loading SecurArua & Synapse Committee Profiles',   status: '[ OK ]', pct: 68, label: 'Initializing active operator roles…' },
  { text: 'Calibrating PostHog OS Theme & SVG Wallpapers',  status: '[ OK ]', pct: 86, label: 'Applying display preferences…' },
  { text: 'Starting JeetOS Window Manager & Ask Jeet AI',   status: '[READY]', pct: 100, label: 'Boot complete. Launching desktop…' },
];

let biosTimers = [];

function dismissBiosPreloader() {
  const el = document.getElementById('bios-preloader');
  if (!el || el.classList.contains('is-hiding') || el.classList.contains('is-hidden')) return;
  biosTimers.forEach((t) => clearTimeout(t));
  biosTimers = [];
  el.classList.add('is-hiding');
  setTimeout(() => {
    el.classList.add('is-hidden');
  }, 360);
}

function runBiosSequence() {
  const el = document.getElementById('bios-preloader');
  const log = document.getElementById('bios-log');
  const fill = document.getElementById('bios-progress-fill');
  const pctEl = document.getElementById('bios-pct');
  const lblEl = document.getElementById('bios-stage-label');
  if (!el || !log || !fill || !pctEl || !lblEl) return;

  biosTimers.forEach((t) => clearTimeout(t));
  biosTimers = [];
  log.innerHTML = '';
  fill.style.width = '0%';
  pctEl.textContent = '0%';
  lblEl.textContent = 'Initializing POST diagnostics…';
  el.classList.remove('is-hidden', 'is-hiding');

  BIOS_STEPS.forEach((step, idx) => {
    const t = setTimeout(() => {
      const row = document.createElement('div');
      row.className = 'bios-line';
      row.innerHTML = `<span class="bios-line-text">&gt; ${esc(step.text)}</span><span class="bios-line-status">${esc(step.status)}</span>`;
      log.appendChild(row);
      fill.style.width = `${step.pct}%`;
      pctEl.textContent = `${step.pct}%`;
      lblEl.textContent = step.label;
    }, 110 + idx * 230);
    biosTimers.push(t);
  });

  const doneTimer = setTimeout(dismissBiosPreloader, 110 + BIOS_STEPS.length * 230 + 260);
  biosTimers.push(doneTimer);
}

/* ==========================================================================
   Boot
   ========================================================================== */
function boot() {
  const biosEl = document.getElementById('bios-preloader');
  biosEl?.addEventListener('click', dismissBiosPreloader);
  document.getElementById('bios-skip-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    dismissBiosPreloader();
  });
  runBiosSequence();
  const yrEl = document.getElementById('copyright-year');
  if (yrEl) yrEl.textContent = String(new Date().getFullYear());
  renderDesktopIcons();
  setupDesktopMarquee();
  updateClock();
  setInterval(updateClock, 15000);

  document.getElementById('os-menu-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown('os-menu-btn', 'os-menu-dropdown');
  });
  document.getElementById('more-menu-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown('more-menu-btn', 'more-menu-dropdown');
  });
  document.getElementById('display-menu-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown('display-menu-btn', 'display-dropdown');
  });

  els.themeToggleBtn?.addEventListener('click', () => {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  document.getElementById('cmdk-trigger')?.addEventListener('click', openCmdk);
  els.cmdkBackdrop?.addEventListener('click', (e) => {
    if (e.target === els.cmdkBackdrop) closeCmdk();
  });
  els.cmdkInput?.addEventListener('input', () => renderCmdkResults(els.cmdkInput.value));

  els.screensaverOverlay?.addEventListener('click', stopScreensaver);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-item-wrap')) {
      closeAllDropdowns();
    }
    const openTarget = e.target.closest('[data-open-win]');
    if (openTarget) {
      openWindow(openTarget.dataset.openWin);
      return;
    }
    const restoreTarget = e.target.closest('[data-restore-win]');
    if (restoreTarget) {
      openWindow(restoreTarget.dataset.restoreWin);
      return;
    }
    const actionTarget = e.target.closest('[data-action]');
    if (actionTarget) {
      handleActions(actionTarget.dataset.action);
      return;
    }
    const wpTarget = e.target.closest('[data-desktop-wallpaper]');
    if (wpTarget) {
      setWallpaper(wpTarget.dataset.desktopWallpaper);
      closeAllDropdowns();
    }
  });

  window.addEventListener('keydown', (e) => {
    const biosEl = document.getElementById('bios-preloader');
    if (biosEl && !biosEl.classList.contains('is-hiding') && !biosEl.classList.contains('is-hidden')) {
      dismissBiosPreloader();
      return;
    }
    if (els.screensaverOverlay.classList.contains('open')) {
      stopScreensaver();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (els.cmdkBackdrop.classList.contains('open')) closeCmdk();
      else openCmdk();
      return;
    }
    if (e.key === 'Escape' && els.cmdkBackdrop.classList.contains('open')) {
      closeCmdk();
    }
  });

  openWindow('home');
}

boot();
