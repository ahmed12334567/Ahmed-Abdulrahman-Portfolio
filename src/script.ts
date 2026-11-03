import './style.css';

/* =========================================================
   Site-wide configuration — single source of truth
   ========================================================= */

/** Centralized social / contact links. Update here ONLY. */
const SITE_CONFIG = {
  name: 'Ahmed Abdulrahman',
  title: 'Backend Developer',
  email: 'ahmedqabdulrahman123@gmail.com',
  github: 'https://github.com/ahmed12334567',
  linkedin: 'https://www.linkedin.com/in/ahmed-abdulrahman-aa04493a1/',
  location: 'Egypt',
  availability: 'Open to remote & relocation',
  /** TODO: Drop your CV file at /public/Ahmed-Abdulrahman-CV.pdf */
  cvPath: '/Ahmed-Abdulrahman-CV.pdf',
  /** TODO: Replace with your actual deployed URL for OG tags */
  siteUrl: 'https://ahmed-abdulrahman-portfolio-6ozg.vercel.app',
} as const;

/* =========================================================
   Data types
   ========================================================= */
type TechItem = { name: string; icon: string };
type TechGroup = { label: string; items: TechItem[] };
type LearningItem = { name: string; icon: string; progress: number };

interface ProjectDecision {
  decision: string;
  why: string;
  tradeoff: string;
}

interface Project {
  title: string;
  oneLiner: string;
  audience: string;
  description: string;
  tags: string[];
  decisions: ProjectDecision[];
  repoUrl: string;
  liveUrl?: string;
  docsUrl?: string;
  glyph: string;
}

type WhyItem = { title: string; description: string; svg: string };

interface StatItem {
  /** The numeric value to display */
  value: number;
  /** Optional suffix like "+" or "%" */
  suffix?: string;
  /** Label shown below the number */
  label: string;
}

/* =========================================================
   Stats — proof-based, editable
   TODO: Replace placeholder values with your real numbers
   ========================================================= */
const stats: StatItem[] = [
  // TODO: Count the total REST endpoints across your projects
  { value: 25, suffix: '+', label: 'REST endpoints built' },
  // TODO: Count the total DB tables you designed
  { value: 15, suffix: '+', label: 'DB tables designed' },
  // TODO: Count real-time events (Socket.IO events) you handle
  { value: 10, suffix: '+', label: 'Real-time events handled' },
];

/* =========================================================
   Tech Stack — split into "Daily drivers" and "Familiar with"
   ========================================================= */

const dailyDrivers: TechGroup[] = [
  {
    label: 'Languages',
    items: [
      { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
      { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/339933' },
      { name: 'Express', icon: 'https://cdn.simpleicons.org/express/000000' },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
      { name: 'MySQL', icon: 'https://cdn.simpleicons.org/mysql/4479A1' },
    ],
  },
  {
    label: 'Real-time',
    items: [
      { name: 'Socket.IO', icon: 'https://cdn.simpleicons.org/socketdotio/010101' },
    ],
  },
  {
    label: 'Tools / DevOps',
    items: [
      { name: 'Git', icon: 'https://cdn.simpleicons.org/git/F05032' },
      { name: 'GitHub', icon: 'https://cdn.simpleicons.org/github/181717' },
      { name: 'Postman', icon: 'https://cdn.simpleicons.org/postman/FF6C37' },
      { name: 'REST API', icon: 'https://cdn.simpleicons.org/openapiinitiative/6BA539' },
    ],
  },
];

const familiarWith: TechGroup[] = [
  {
    label: 'Languages',
    items: [
      { name: 'HTML5', icon: 'https://cdn.simpleicons.org/html5/E34F26' },
      { name: 'CSS3', icon: 'https://cdn.simpleicons.org/css/1572B6' },
    ],
  },
];

const learningStack: LearningItem[] = [
  { name: 'Nest.js', icon: 'https://cdn.simpleicons.org/nestjs/E0234E', progress: 55 },
  { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker/2496ED', progress: 40 },
  { name: 'GraphQL', icon: 'https://cdn.simpleicons.org/graphql/E10098', progress: 45 },
  { name: 'System Design', icon: 'https://cdn.simpleicons.org/diagramsdotnet/F08705', progress: 40 },
  { name: 'AWS', icon: 'https://api.iconify.design/logos:aws.svg', progress: 35 },
  { name: 'CI/CD', icon: 'https://cdn.simpleicons.org/githubactions/2088FF', progress: 50 },
  { name: 'OAuth2', icon: 'https://cdn.simpleicons.org/auth0/EB5424', progress: 60 },
];

/* =========================================================
   Projects — mini case studies, strongest first
   Only show top 3-4 strongest backend projects.
   To add a project, add one object to this array.
   ========================================================= */
const projects: Project[] = [
  {
    title: 'RealtimeChat',
    oneLiner: 'WebSocket-based messaging backend with presence, typing indicators, and rooms',
    audience: 'Teams needing real-time communication features in their apps',
    description:
      'Real-time messaging server built on Socket.IO with room-based conversations, typing indicators, and online presence tracking.',
    tags: ['Socket.IO', 'Node.js', 'TypeScript', 'Express'],
    decisions: [
      {
        decision: 'Socket.IO rooms for channel isolation',
        why: 'Each conversation gets its own room so events only broadcast to participants',
        tradeoff: 'Adds per-room bookkeeping vs. simpler global broadcast',
      },
      {
        decision: 'JWT-based socket authentication middleware',
        why: 'Validates tokens on connection handshake, not per-message, to reduce overhead',
        tradeoff: 'Tokens can expire mid-session — added periodic re-auth ping',
      },
      {
        decision: 'In-memory presence store (Map)',
        why: 'Fast lookups for small-scale deployments; avoids external dependency',
        tradeoff: 'Would need Redis pub/sub for horizontal scaling across instances',
      },
    ],
    repoUrl: 'https://github.com/ahmed12334567/Real-time-chat',
    glyph: 'chat',
  },
  {
    title: 'Library Management API',
    oneLiner: 'RESTful API for library operations with JWT auth and role-based access',
    audience: 'Libraries and educational institutions managing book inventories and loans',
    description:
      'Full-featured library management system with JWT access/refresh token auth, role-based access control, book CRUD, borrowing workflows, and email verification.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
    decisions: [
      {
        decision: 'JWT access + refresh token rotation',
        why: 'Short-lived access tokens (15 min) limit damage from token theft; refresh tokens allow seamless re-auth',
        tradeoff: 'More complex client flow vs. single long-lived token',
      },
      {
        decision: 'Role-based middleware (admin / librarian / member)',
        why: 'Granular permissions — members browse, librarians manage books, admins manage users',
        tradeoff: 'Extra middleware layer on every protected route adds small overhead',
      },
      {
        decision: 'Database-level constraints for borrowing limits',
        why: 'CHECK constraints ensure a member can\'t exceed max borrows even under race conditions',
        tradeoff: 'Harder to change limits dynamically vs. app-level checks alone',
      },
    ],
    repoUrl: 'https://github.com/ahmed12334567/Library-Management',
    glyph: 'lock',
  },
  {
    title: 'CommerceCore',
    oneLiner: 'E-commerce REST API with product catalog, cart, orders, and checkout flow',
    audience: 'B2B stores needing a backend for product management and order processing',
    description:
      'REST API powering an e-commerce platform: product catalog with categories, shopping cart, order lifecycle, and checkout integration. Schema designed for inventory tracking and audit trails.',
    tags: ['TypeScript', 'Express', 'MySQL', 'REST'],
    decisions: [
      {
        decision: 'Database transactions for order placement',
        why: 'Wrapping cart → order → inventory update in a transaction prevents partial writes',
        tradeoff: 'Longer lock times on inventory rows under high concurrency',
      },
      {
        decision: 'Input validation layer (express-validator)',
        why: 'Validates and sanitizes every request body before it reaches business logic',
        tradeoff: 'Adds boilerplate per route vs. trusting client input',
      },
      {
        decision: 'Composite indexes on (category_id, created_at)',
        why: 'Most product queries filter by category and sort by date — index covers both',
        tradeoff: 'Slower writes due to index maintenance on inserts/updates',
      },
    ],
    repoUrl: 'https://github.com/ahmed12334567/B2B-Store',
    glyph: 'cart',
  },
];

const whyItems: WhyItem[] = [
  {
    title: 'API Design & Structure',
    description:
      'I build REST APIs with clear resource naming, consistent error responses, and input validation — designed to be straightforward for frontend teams to integrate.',
    svg: 'layers',
  },
  {
    title: 'Auth & Security',
    description:
      'Strong foundation in JWT-based auth flows, refresh token rotation, role-based access control, and password hashing. I follow OWASP guidelines and apply least-privilege defaults.',
    svg: 'shield',
  },
  {
    title: 'Database Thinking',
    description:
      'I design normalized schemas, write targeted indexes, and use constraints and transactions to keep data consistent as features grow.',
    svg: 'database',
  },
  {
    title: 'Quick to Learn, Honest About Gaps',
    description:
      'I pick up new tools fast and ship working code, but I\'m transparent about what I know well and what I\'m still learning. No bluffing.',
    svg: 'rocket',
  },
];

/* =========================================================
   Inline SVG icon sets
   ========================================================= */
const projectGlyphs: Record<string, string> = {
  lock: '<svg fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  cart: '<svg fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.5 12h11l2-8H6"/></svg>',
  chat: '<svg fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-9 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>',
  queue: '<svg fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="20" cy="18" r="2"/></svg>',
  chart: '<svg fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-7"/></svg>',
  link: '<svg fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
};

const whySvgs: Record<string, string> = {
  layers:
    '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2l10 6-10 6L2 8l10-6zM2 16l10 6 10-6M2 12l10 6 10-6"/></svg>',
  shield:
    '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4"/></svg>',
  database:
    '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  rocket:
    '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
};

/* =========================================================
   SVG icon helpers (reusable across hero, contact, footer)
   ========================================================= */
const ICONS = {
  github: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.73 18.27.5 12 .5z"/></svg>',
  linkedin: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
  email: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/></svg>',
  download: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M5 12l7 7 7-7"/></svg>',
  copy: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>',
  arrow: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
  external: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>',
  location: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>',
} as const;

/* =========================================================
   Renderers
   ========================================================= */

function renderTechStackGrouped(groups: TechGroup[], containerId: string): void {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = groups
    .map(
      (g) => `
      <div class="tech-group mb-6 last:mb-0">
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">${g.label}</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          ${g.items
            .map(
              (t) => `
            <div class="tech-card tilt-card shine-card">
              <img src="${t.icon}" alt="${t.name} logo" loading="lazy" width="48" height="48" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-200">${t.name}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>`
    )
    .join('');
}

function renderLearning(): void {
  const grid = document.getElementById('learning-grid');
  if (!grid) return;
  grid.innerHTML = learningStack
    .map(
      (l) => `
      <div class="learning-card tilt-card shine-card">
        <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div class="flex items-center gap-3">
            <img src="${l.icon}" alt="${l.name} logo" loading="lazy" class="w-8 h-8" width="32" height="32" />
            <span class="font-semibold text-slate-800 dark:text-slate-100">${l.name}</span>
          </div>
          <span class="learning-badge">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L9 9l-7 .75L7.5 14 6 21l6-3.5L18 21l-1.5-7L22 9.75 15 9z"/></svg>
            Learning
          </span>
        </div>
        <div>
          <div class="progress-track" role="progressbar" aria-valuenow="${l.progress}" aria-valuemin="0" aria-valuemax="100" aria-label="${l.name} progress"><div class="progress-fill" data-progress="${l.progress}"></div></div>
          <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400">${l.progress}% explored</p>
        </div>
      </div>`
    )
    .join('');
}

function renderProjects(): void {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = projects
    .map(
      (p, i) => `
      <article class="project-card tilt-card shine-card">
        <div class="project-thumb">
          <span class="project-index">0${i + 1}</span>
          ${projectGlyphs[p.glyph] ?? ''}
        </div>
        <div class="p-6 flex flex-col flex-1">
          <h3 class="text-lg font-display font-bold text-slate-900 dark:text-white">${p.title}</h3>
          <p class="mt-1 text-xs text-accent-500 font-medium">${p.oneLiner}</p>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400 italic">For: ${p.audience}</p>
          <p class="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${p.description}</p>

          <!-- Key engineering decisions -->
          <div class="mt-4">
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Key Engineering Decisions</p>
            <ul class="space-y-2">
              ${p.decisions
                .map(
                  (d) => `
                <li class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <span class="font-semibold text-slate-800 dark:text-slate-200">${d.decision}</span>
                  <span class="text-slate-400 dark:text-slate-500"> → </span>${d.why}
                  <br/><span class="text-slate-400 dark:text-slate-500 italic">Trade-off: ${d.tradeoff}</span>
                </li>`
                )
                .join('')}
            </ul>
          </div>

          <div class="mt-4 flex flex-wrap gap-2">
            ${p.tags.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
          <div class="mt-5 flex flex-wrap gap-3">
            <a href="${p.repoUrl}" target="_blank" rel="noopener" aria-label="${p.title} GitHub repository" class="project-link group flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-accent-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
              <svg class="w-4 h-4 transition-transform group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.73 18.27.5 12 .5z"/></svg>
              View Code
            </a>
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" aria-label="${p.title} live demo" class="project-link group flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors">Live Demo ${ICONS.external}</a>` : ''}
            ${p.docsUrl ? `<a href="${p.docsUrl}" target="_blank" rel="noopener" aria-label="${p.title} API docs" class="project-link group flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-accent-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">API Docs ${ICONS.external}</a>` : ''}
          </div>
        </div>
      </article>`
    )
    .join('');
}

function renderWhy(): void {
  const grid = document.getElementById('why-grid');
  if (!grid) return;
  grid.innerHTML = whyItems
    .map(
      (w) => `
      <div class="why-card tilt-card">
        <div class="why-icon-wrap">${whySvgs[w.svg] ?? ''}</div>
        <h3 class="text-base font-display font-bold text-slate-900 dark:text-white">${w.title}</h3>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${w.description}</p>
      </div>`
    )
    .join('');
}

function renderStats(): void {
  const grid = document.getElementById('stats-grid');
  if (!grid) return;
  grid.innerHTML = stats
    .map(
      (s) => `
      <div class="stat-card tilt-card">
        <p class="text-4xl font-display font-bold text-accent-500">
          <span class="stat-counter" data-target="${s.value}" data-suffix="${s.suffix ?? ''}">${s.value}${s.suffix ?? ''}</span>
        </p>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">${s.label}</p>
      </div>`
    )
    .join('');
}

/** Render social icons from SITE_CONFIG — used in hero, footer */
function socialIconsHTML(): string {
  return `
    <a href="${SITE_CONFIG.github}" target="_blank" rel="noopener" aria-label="GitHub profile"
       class="social-icon">${ICONS.github}</a>
    <a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn profile"
       class="social-icon">${ICONS.linkedin}</a>
    <a href="mailto:${SITE_CONFIG.email}" aria-label="Send email"
       class="social-icon">${ICONS.email}</a>`;
}

function renderHeroSocials(): void {
  const container = document.getElementById('hero-socials');
  if (container) container.innerHTML = socialIconsHTML();
}

function renderFooterSocials(): void {
  const container = document.getElementById('footer-socials');
  if (container) container.innerHTML = socialIconsHTML();
}

function renderContactLinks(): void {
  const container = document.getElementById('contact-links');
  if (!container) return;

  container.innerHTML = `
    <a href="mailto:${SITE_CONFIG.email}" class="contact-link">
      <span class="contact-icon-wrap">${ICONS.email}</span>
      <span class="min-w-0">
        <span class="block text-xs text-slate-500 dark:text-slate-400">Email</span>
        <span class="break-all text-sm sm:text-base">${SITE_CONFIG.email}</span>
      </span>
    </a>
    <a href="${SITE_CONFIG.github}" target="_blank" rel="noopener" class="contact-link">
      <span class="contact-icon-wrap">${ICONS.github}</span>
      <span class="min-w-0">
        <span class="block text-xs text-slate-500 dark:text-slate-400">GitHub</span>
        <span class="break-all text-sm sm:text-base">${SITE_CONFIG.github.replace('https://', '')}</span>
      </span>
    </a>
    <a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener" class="contact-link">
      <span class="contact-icon-wrap">${ICONS.linkedin}</span>
      <span class="min-w-0">
        <span class="block text-xs text-slate-500 dark:text-slate-400">LinkedIn</span>
        <span class="break-all text-sm sm:text-base">${SITE_CONFIG.linkedin.replace('https://www.', '')}</span>
      </span>
    </a>
    <!-- Download CV in contact section -->
    <a href="${SITE_CONFIG.cvPath}" download class="contact-link">
      <span class="contact-icon-wrap">${ICONS.download}</span>
      <span class="min-w-0">
        <span class="block text-xs text-slate-500 dark:text-slate-400">Resume</span>
        <span class="break-all text-sm sm:text-base">Download CV (PDF)</span>
      </span>
    </a>`;
}

/* =========================================================
   Theme toggle (dark by default, persisted)
   ========================================================= */
function initTheme(): void {
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if (stored === 'light') {
    document.documentElement.classList.remove('dark');
  }
  toggle?.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

/* =========================================================
   Mobile menu
   ========================================================= */
function initMobileMenu(): void {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('hidden') === false;
    menu.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('.mobile-link').forEach((link) =>
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    })
  );
}

/* =========================================================
   Navbar scroll state
   ========================================================= */
function initNavbarScroll(): void {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => {
    if (window.scrollY > 24) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* =========================================================
   Smooth scroll for in-page anchors (offset for sticky nav)
   ========================================================= */
function initSmoothScroll(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight ?? 64;
      const y = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

/* =========================================================
   Scroll reveal via Intersection Observer
   ========================================================= */
function initReveal(): void {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );
  els.forEach((el) => observer.observe(el));
}

/* =========================================================
   Animate learning progress bars when visible
   ========================================================= */
function initProgressBars(): void {
  const fills = document.querySelectorAll<HTMLElement>('.progress-fill');
  if (!fills.length || !('IntersectionObserver' in window)) {
    fills.forEach((f) => {
      f.style.width = f.dataset.progress + '%';
      f.classList.add('animated');
    });
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.style.width = (el.dataset.progress ?? '0') + '%';
          window.setTimeout(() => el.classList.add('animated'), 1200);
          obs.unobserve(el);
        }
      });
    },
    { threshold: 0.3 }
  );
  fills.forEach((f) => observer.observe(f));
}

/* =========================================================
   Animated stat counters — respects prefers-reduced-motion
   Initial HTML shows final value (no "0" flash for crawlers).
   ========================================================= */
function initStatCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>('.stat-counter');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // If reduced motion, leave the server-rendered values as-is
  if (prefersReducedMotion) return;

  const animate = (el: HTMLElement): void => {
    const target = Number(el.dataset.target ?? '0');
    const suffix = el.dataset.suffix ?? '';
    const duration = 1600;
    const start = performance.now();

    const step = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };

    // Reset to 0 only when we're about to animate
    el.textContent = '0' + suffix;
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target as HTMLElement);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));
}

/* =========================================================
   Hero role text rotation
   ========================================================= */
function initHeroRoleTicker(): void {
  const el = document.getElementById('hero-role');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const roles = [
    'Node.js & TypeScript',
    'REST API Design',
    'Database Architecture',
    'Secure Authentication',
    'Real-time with Socket.IO',
  ];
  let index = 0;

  window.setInterval(() => {
    index = (index + 1) % roles.length;
    el.classList.add('role-fade-out');
    window.setTimeout(() => {
      el.textContent = roles[index];
      el.classList.remove('role-fade-out');
      el.classList.add('role-fade-in');
      window.setTimeout(() => el.classList.remove('role-fade-in'), 400);
    }, 400);
  }, 3200);
}

/* =========================================================
   Scroll progress bar
   ========================================================= */
function initScrollProgress(): void {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  const update = (): void => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* =========================================================
   Back to top button
   ========================================================= */
function initBackToTop(): void {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =========================================================
   Subtle 3D tilt on interactive cards
   ========================================================= */
function initCardTilt(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(max-width: 1023px)').matches) return;

  document.querySelectorAll<HTMLElement>('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${(y * -6).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

/* =========================================================
   Hero entrance animations
   ========================================================= */
function initHeroReveal(): void {
  const heroEls = document.querySelectorAll('.hero-text-reveal, .hero-image-reveal, .hero-scroll-reveal');
  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      heroEls.forEach((el) => el.classList.add('visible'));
    }, 100);
  });
}

/* =========================================================
   Subtle parallax on hero profile photo
   ========================================================= */
function initHeroParallax(): void {
  const profile = document.getElementById('hero-profile');
  const hero = document.getElementById('hero');
  if (!profile || !hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const img = profile.querySelector<HTMLElement>('.hero-profile-img');
  if (!img) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = x * 10;
    targetY = y * 10;
  });

  hero.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
  });

  const tick = (): void => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    img.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(tick);
  };
  tick();
}

/* =========================================================
   Floating particles in hero
   ========================================================= */
function initHeroParticles(): void {
  const container = document.getElementById('hero-particles');
  if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const isMobile = window.matchMedia('(max-width: 639px)').matches;
  const count = isMobile ? 10 : 24;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('hero-particle');
    const size = Math.random() * 5 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.setProperty('--drift', (Math.random() * 80 - 40).toFixed(1) + 'px');
    particle.style.animationDuration = Math.random() * 12 + 14 + 's';
    particle.style.animationDelay = Math.random() * 12 + 's';
    particle.style.opacity = (Math.random() * 0.5 + 0.15).toString();
    container.appendChild(particle);
  }
}

/* =========================================================
   Active nav link tracking on scroll
   ========================================================= */
function initActiveNav(): void {
  const sections = document.querySelectorAll<HTMLElement>('section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
  );
  sections.forEach((s) => observer.observe(s));
}

/* =========================================================
   Copy email to clipboard
   ========================================================= */
function initCopyEmail(): void {
  const btn = document.getElementById('copy-email-btn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      btn.innerHTML = `${ICONS.check} <span>Copied!</span>`;
      btn.classList.add('copied');
      window.setTimeout(() => {
        btn.innerHTML = `${ICONS.copy} <span>Copy</span>`;
        btn.classList.remove('copied');
      }, 2000);
    } catch {
      // Fallback: select text
      const input = document.createElement('input');
      input.value = SITE_CONFIG.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      btn.innerHTML = `${ICONS.check} <span>Copied!</span>`;
      window.setTimeout(() => {
        btn.innerHTML = `${ICONS.copy} <span>Copy</span>`;
      }, 2000);
    }
  });
}

/* =========================================================
   Contact form — EmailJS integration with honeypot + rate limit
   ========================================================= */
function initContactForm(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const success = document.getElementById('form-success');
  const errorMsg = document.getElementById('form-error');
  const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement | null;
  if (!form || !submitBtn) return;

  let isSending = false;
  let lastSubmitTime = 0;
  const RATE_LIMIT_MS = 30_000; // 30 seconds between submissions
  const originalBtnText = submitBtn.textContent ?? 'Send Message';

  const showError = (field: string, msg: string): void => {
    const el = form.querySelector<HTMLInputElement>(`#${field}`);
    const err = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
    if (el) el.classList.add('invalid');
    if (err) err.textContent = msg;
  };
  const clearError = (field: string): void => {
    const el = form.querySelector<HTMLInputElement>(`#${field}`);
    const err = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
    if (el) el.classList.remove('invalid');
    if (err) err.textContent = '';
  };

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSending) return;

    // Honeypot check — if the hidden field has a value, it's a bot
    const honeypot = form.querySelector<HTMLInputElement>('#website');
    if (honeypot && honeypot.value) return;

    // Rate limit
    const now = Date.now();
    if (now - lastSubmitTime < RATE_LIMIT_MS) {
      errorMsg?.classList.remove('hidden');
      const errEl = errorMsg;
      if (errEl) errEl.textContent = 'Please wait a moment before sending another message.';
      window.setTimeout(() => errorMsg?.classList.add('hidden'), 4000);
      return;
    }

    // Hide previous feedback
    success?.classList.add('hidden');
    errorMsg?.classList.add('hidden');
    if (errorMsg) errorMsg.textContent = 'Something went wrong. Please try again later.';

    let valid = true;
    ['name', 'email', 'message'].forEach(clearError);

    const name = (form.querySelector('#name') as HTMLInputElement).value.trim();
    const email = (form.querySelector('#email') as HTMLInputElement).value.trim();
    const message = (form.querySelector('#message') as HTMLTextAreaElement).value.trim();

    if (name.length < 2) {
      showError('name', 'Please enter your name.');
      valid = false;
    }
    if (!emailRe.test(email)) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }
    if (message.length < 10) {
      showError('message', 'Message should be at least 10 characters.');
      valid = false;
    }

    if (!valid) return;

    // Loading state
    isSending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

    try {
      const emailjs = await import('@emailjs/browser');

      const serviceId = import.meta.env.VITE_service_27e817g;
      const templateId = import.meta.env.VITE_template_9stpdwi;
      const publicKey = import.meta.env.VITE_sFVIWSevJiTAalYxk;

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          message: message,
          reply_to: email,
        },
        { publicKey },
      );

      lastSubmitTime = Date.now();
      form.reset();
      success?.classList.remove('hidden');
      window.setTimeout(() => success?.classList.add('hidden'), 5000);
    } catch {
      errorMsg?.classList.remove('hidden');
      window.setTimeout(() => errorMsg?.classList.add('hidden'), 5000);
    } finally {
      isSending = false;
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
      submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
    }
  });
}


/* =========================================================
   Footer year
   ========================================================= */
function initYear(): void {
  const el = document.getElementById('year');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* =========================================================
   Boot
   ========================================================= */
function boot(): void {
  // Renderers
  renderTechStackGrouped(dailyDrivers, 'daily-drivers-grid');
  renderTechStackGrouped(familiarWith, 'familiar-grid');
  renderLearning();
  renderProjects();
  renderWhy();
  renderStats();
  renderHeroSocials();
  renderFooterSocials();
  renderContactLinks();

  // Interactive
  initTheme();
  initMobileMenu();
  initNavbarScroll();
  initSmoothScroll();
  initReveal();
  initStatCounters();
  initHeroRoleTicker();
  initScrollProgress();
  initBackToTop();
  initHeroParallax();
  initHeroParticles();
  initProgressBars();
  initCardTilt();
  initActiveNav();
  initContactForm();
  initCopyEmail();
  initYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
