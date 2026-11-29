import type { Project, SkillCategory, ExperienceItem } from '@/types'

export const site = {
  name: 'OM JYOTI PRAKASH',
  shortName: 'Om',
  title: 'Full-Stack Developer · Software Engineer · AI Integration Enthusiast',
  headline: 'I build software that makes complex things feel simple.',
  supporting:
    'I’m a full-stack developer interested in thoughtful digital products, scalable web applications, and intelligent experiences. I enjoy turning ideas into functional software and continuously improving how things are built.',
  location: 'Odisha, India',
  email: 'omjyotiprakash4@gmail.com',
  github: 'https://github.com/omjyotiprakash',
  linkedin: 'https://linkedin.com/in/omjyotiprakash',
  availability: 'Available for full-time engineering roles, internships & builds',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  college: 'Biju Patnaik University of Technology (BPUT), Odisha',
  education: {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Biju Patnaik University of Technology (BPUT), Odisha',
    location: 'Bhubaneswar, Odisha',
    status: 'Graduated',
    focus: 'Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering',
  },
  philosophy: [
    {
      title: 'Simplicity as a Discipline',
      summary:
        'Complex software is often the result of premature abstraction. I prioritize clear data flow, readable logic, and straightforward architectural boundaries over cleverness.',
    },
    {
      title: 'Predictable State, Reliable Systems',
      summary:
        'Whether in a React component tree or an Express route handler, unpredictable state creates silent failures. Explicit validation and immutability yield confidence.',
    },
    {
      title: 'End-to-End Mental Model',
      summary:
        'Understanding how a button click transforms into a network request, passes through middleware, executes a database query, and returns creates better frontend and backend engineers alike.',
    },
    {
      title: 'Pragmatic AI Integration',
      summary:
        'AI is most valuable when integrated into the heart of application logic — augmenting user workflows, validating inputs, and accelerating decisions — not merely tacked on as a generic chat box.',
    },
    {
      title: 'Honest Craft & Continuous Learning',
      summary:
        'I build things end-to-end to truly understand where they break. I believe in documenting trade-offs, owning bugs, and improving every iteration.',
    },
  ],
} as const

export const projects: Project[] = [
  {
    slug: 'quicknote',
    title: 'QuickNote',
    tagline: 'A social platform for movie, TV and book fans',
    category: 'Full-Stack',
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    featured: true,
    year: '2026',
    status: 'Deployed & Active',
    summary:
      'A social platform for movie, TV and book fans: notes, ratings and reviews, a watch diary and ranked lists, real-time chat with voice notes and calls, clubs with live audio rooms, news, members’ writing, an AI assistant and Premium.',
    problem:
      'Fans spread their activity across several apps — one to log what they watched, one for news and release dates, and general social networks to talk about it.',
    solution:
      'One place for tracking, reviewing, discovery and discussion, with a catalogue tuned to Indian cinema and streaming platforms, an SEO-ready Next.js frontend and an Express + MongoDB API.',
    highlights: [
      'A full social platform for movie, TV and book fans, with about 330 API endpoints',
      'Real-time chat with voice notes, plus WebRTC voice calls and live audio rooms',
      'Personal recommendations from a taste profile, and “people you may know” scored from the follow graph',
      'Solid security: httpOnly sessions, instant revocation, CSRF protection, CSP nonces, rate limiting and bot checks',
      'Premium subscriptions with coupons, an AI assistant, and AI translation of members’ stories',
      'SEO-ready Next.js frontend, installable PWA, and CI with type checks and integration tests',
    ],
    architectureSummary:
      'Next.js on Vercel renders public pages and hosts the React app; an Express REST API with Socket.IO on Render stores data in MongoDB.',
    liveUrl: 'https://quicknote.co.in',
  },
  {
    slug: 'bookmymeals',
    title: 'BookMyMeals',
    tagline: 'Monthly meal subscriptions from local mess and tiffin kitchens',
    category: 'Full-Stack',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    featured: true,
    year: '2026',
    status: 'In Development',
    summary:
      'A three-sided marketplace connecting customers with local tiffin kitchens: monthly plans with per-meal tracking, automatic monthly statements, one-time plate orders, live support chat and a tamper-proof history for settling disputes.',
    problem:
      'Monthly tiffin arrangements run on paper or chat, so skipped meals and payments are hard to track and both sides disagree about what is owed.',
    solution:
      'A shared source of truth: the app computes meals eaten × price, both sides confirm payments, and every money and delivery step is recorded in a history nobody can rewrite.',
    highlights: [
      'Three-sided marketplace for customers, kitchen owners and admins',
      'Automated monthly billing from per-meal tracking',
      'Live notifications and support chat',
      'Race-condition-safe ordering using database transactions',
      'Tamper-proof activity history for dispute resolution',
      'Map-based addresses with server-calculated delivery charges',
    ],
    architectureSummary:
      'React 19 SPA on Vercel calling a layered Express 5 + TypeScript API on Render, with Prisma and PostgreSQL on Neon, Cloudinary for images and Server-Sent Events for live updates.',
  },
  {
    slug: 'amdox-erp',
    title: 'AMDox ERP',
    tagline: 'Finance, HR, supply chain and projects in one place',
    category: 'Full-Stack',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    featured: true,
    year: '2026',
    status: 'Deployed & Active',
    summary:
      'A full MERN ERP for small businesses: ledger, payables and receivables, HR and payroll, inventory and purchasing, and project management, all behind configurable role-based access control and covered by 120 automated tests.',
    problem:
      'Small businesses run finance, HR, stock and projects in separate spreadsheets, so data drifts apart and access is all-or-nothing.',
    solution:
      'One MERN application with a shared database, a service layer holding the business rules, and a 7-module × 4-action permission matrix enforced on every API call.',
    highlights: [
      'Configurable role-based access control (7 modules × 4 actions) with instant revocation via token versioning',
      'Leave approvals with overlap detection and no self-approval; race-safe purchase-order state machine',
      'Idempotent payroll generation with salary snapshots; resource allocation capped at 100% per person',
      'Security hardening: bcrypt, timing-safe login, rate limiting, helmet, CORS allow-list, Zod validation, audit trail',
      '120 automated tests (backend integration on in-memory MongoDB + frontend) running in GitHub Actions',
      'Mobile-first installable PWA: bottom tab bar, bottom-sheet dialogs, tables that become cards',
    ],
    architectureSummary:
      'React 19 SPA on Vercel calling an Express 5 REST API on Render (routes → controllers → services → Mongoose models), with MongoDB Atlas for storage.',
    githubUrl: 'https://github.com/omjyotiprakash/amdox-erp',
    liveUrl: 'https://amdox-erp-psi.vercel.app/',
  },
]

export const skills: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    description: 'Building accessible, responsive, and performant user interfaces with modern toolchains.',
    skills: [
      { name: 'React.js', level: 'Core', notes: 'Hooks, Context, Custom Hooks, Performance memoization' },
      { name: 'TypeScript', level: 'Core', notes: 'Type safety, interfaces, utility types, generic components' },
      { name: 'JavaScript (ES6+)', level: 'Core', notes: 'Closures, async/await, event loop, array transformations' },
      { name: 'Tailwind CSS', level: 'Core', notes: 'Design token architecture, responsive design, custom variants' },
      { name: 'HTML5 & CSS3', level: 'Core', notes: 'Semantic markup, accessibility (ARIA), flexbox, grid, animations' },
      { name: 'Vite', level: 'Core', notes: 'Module bundling, fast HMR, asset optimization' },
      { name: 'React Router', level: 'Core', notes: 'Nested routing, loaders, protected route guards' },
      { name: 'Axios', level: 'Core', notes: 'Interceptors, request cancellation, auth header injection' },
    ],
  },
  {
    title: 'Backend Engineering',
    description: 'Designing RESTful APIs, business logic, authentication guards, and middleware.',
    skills: [
      { name: 'Node.js', level: 'Core', notes: 'Event-driven I/O, asynchronous processing, file streams' },
      { name: 'Express.js', level: 'Core', notes: 'Router architecture, custom middleware, error handling pipelines' },
      { name: 'REST API Design', level: 'Core', notes: 'Resource naming, status codes, payload contracts, idempotency' },
      { name: 'JWT & Auth', level: 'Core', notes: 'Token generation, verification, httpOnly cookie sessions, bcrypt' },
      { name: 'Multer', level: 'Core', notes: 'Multipart form-data handling, disk storage, image validation' },
      { name: 'Zod', level: 'Proficient', notes: 'Schema validation for request payloads and environment variables' },
    ],
  },
  {
    title: 'Database Architecture',
    description: 'Data modeling, schema validation, querying, and index optimization.',
    skills: [
      { name: 'MongoDB', level: 'Core', notes: 'Document databases, aggregation pipelines, replica sets' },
      { name: 'Mongoose', level: 'Core', notes: 'Schema definitions, validations, pre/post middleware, virtuals' },
      { name: 'SQL & MySQL', level: 'Proficient', notes: 'Relational schemas, joins, normalization, ACID properties' },
      { name: 'MongoDB Atlas', level: 'Core', notes: 'Cloud clustering, connection pooling, monitoring' },
    ],
  },
  {
    title: 'Languages & Systems',
    description: 'Foundational computer science languages from academic coursework and systems study.',
    skills: [
      { name: 'JavaScript & TypeScript', level: 'Core', notes: 'Primary daily programming environment' },
      { name: 'Java', level: 'Proficient', notes: 'Object-oriented programming, data structures, JVM basics' },
      { name: 'Python', level: 'Proficient', notes: 'Scripting, algorithmic problem solving, basic data handling' },
      { name: 'C / C++', level: 'Proficient', notes: 'Memory management, pointers, foundational CS coursework' },
    ],
  },
  {
    title: 'Tools & Workflows',
    description: 'Version control, development environments, and deployment platforms.',
    skills: [
      { name: 'Git & GitHub', level: 'Core', notes: 'Branching, PRs, semantic commits, code reviews' },
      { name: 'Postman', level: 'Core', notes: 'API testing, environment variables, collection documentation' },
      { name: 'Vercel', level: 'Core', notes: 'Frontend continuous deployment, edge headers, preview URLs' },
      { name: 'Render', level: 'Core', notes: 'Web service hosting, environment configuration, build logs' },
      { name: 'VS Code', level: 'Core', notes: 'Configured workflows, ESLint, Prettier, Vim bindings' },
    ],
  },
]

export const experience: ExperienceItem[] = [
  {
    period: 'Oct 2025 – Nov 2025',
    role: 'Web Developer Intern',
    organization: 'Zidio Development',
    logo: '/images/logos/zidio.jpg',
    location: 'Remote',
    type: 'internship',
    summary:
      'Designed and developed AMDox, a full-stack MERN Enterprise Resource Planning (ERP) system, working across the entire application in a remote team.',
    responsibilities: [
      'Built responsive user interfaces in React for finance, HR, inventory and project modules.',
      'Developed RESTful APIs with Node.js and Express, and managed data with MongoDB.',
      'Delivered an end-to-end business application to industry standards while working remotely.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    period: 'Nov 2025 – Nov 2026',
    role: 'MERN Full Stack Development Course',
    organization: 'Qspiders',
    logo: '/images/logos/qspiders.webp',
    location: '',
    type: 'course',
    summary: 'Professional training in MERN full-stack development, along with TypeScript and SQL.',
    responsibilities: [],
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript', 'SQL'],
  },
  {
    period: '2021 – 2025',
    role: 'B.Tech in Computer Science and Engineering',
    organization: 'Biju Patnaik University of Technology (BPUT)',
    logo: '/images/logos/bput.webp',
    location: 'Odisha',
    type: 'education',
    summary:
      'Completed a four-year engineering degree with a focus on computing fundamentals, algorithmic thinking, software engineering methodologies, and database systems.',
    responsibilities: [
      'Studied core computer science subjects: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and Object-Oriented Software Design.',
      'Completed academic projects using Java, C++, MySQL, and web fundamentals.',
      'Developed strong problem-solving discipline through theoretical and lab coursework.',
    ],
    technologies: ['C++', 'Java', 'Python', 'SQL', 'MySQL', 'HTML/CSS', 'Data Structures', 'Algorithms'],
  },
]

export const requestPath = [
  { layer: '01 · Client', component: 'React 19 + TypeScript + Vite', role: 'State management, accessible DOM, optimistic UI updates' },
  { layer: '02 · Transport', component: 'Axios + HTTP/2 + JSON', role: 'Request serialization, auth token header attachment, interceptors' },
  { layer: '03 · Gateway & Routing', component: 'Node.js + Express.js Router', role: 'CORS policy verification, JSON body parsing, route matching' },
  { layer: '04 · Security & Guard', component: 'JWT + bcrypt + Middleware', role: 'Signature verification, payload decoding, user authentication' },
  { layer: '05 · Persistence', component: 'Mongoose + MongoDB Atlas', role: 'Schema validation, compound indexing, document persistence' },
  { layer: '06 · Edge & Hosting', component: 'Vercel (UI) + Render (API)', role: 'Global CDN distribution, HTTPS termination, container execution' },
] as const

export const currentlyExploring = [
  {
    title: 'AI Agent Architectures & Tool Use',
    area: 'AI Integration',
    summary:
      'Investigating structured JSON extraction, function calling, and schema validation with LLM backends to build dependable AI features rather than open-ended chat.',
    status: 'Active Experimentation',
  },
  {
    title: 'MongoDB Query Performance & Compound Indexing',
    area: 'Database Architecture',
    summary:
      'Analyzing query execution plans with `.explain("executionStats")` to eliminate collection scans and design efficient compound indexes.',
    status: 'In-Depth Study',
  },
  {
    title: 'Modern TypeScript System Design Patterns',
    area: 'Frontend Engineering',
    summary:
      'Applying discriminated unions, template literal types, and type guards to build bulletproof frontend state machines and form validations.',
    status: 'Practical Application',
  },
  {
    title: 'Web Performance & Layout Stability (CLS / INP)',
    area: 'Performance Engineering',
    summary:
      'Optimizing rendering cycles, eliminating layout shifts, and splitting bundles to keep mobile page loads under 1.5 seconds on slow 4G.',
    status: 'Continuous Refinement',
  },
]

export const readingList = [
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    topic: 'Reliability, Scalability, and Maintainability in distributed data systems',
    status: 'Currently Reading',
  },
  {
    title: 'You Don’t Know JS Yet: Scope & Closures',
    author: 'Kyle Simpson',
    topic: 'Deep dive into JavaScript lexical scope, hoisting, and closures',
    status: 'Completed / Reference',
  },
  {
    title: 'Refactoring: Improving the Design of Existing Code',
    author: 'Martin Fowler',
    topic: 'Code smells, catalog of refactorings, and test-driven architecture',
    status: 'Study & Practice',
  },
]
