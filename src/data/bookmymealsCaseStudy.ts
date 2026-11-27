import type { CaseStudy } from '@/types'

/* Public-safe case study. Follows the portfolio safety rules: no secrets,
   no real user data, no security internals, model names only. */
export const bookmymeals: CaseStudy = {
  slug: 'bookmymeals',
  title: 'BookMyMeals',
  subtitle: 'Monthly meal subscriptions from local mess and tiffin kitchens',
  period: 'Oct – Nov 2026',
  role: 'Full-Stack Developer',
  category: 'Full-Stack',
  stack: [
    'React 19',
    'TypeScript',
    'Vite 8',
    'TanStack Query',
    'Tailwind CSS 4',
    'Node.js',
    'Express 5',
    'Prisma 7',
    'PostgreSQL',
    'Zod',
  ],

  overview:
    'BookMyMeals is a marketplace that connects customers with local home-style kitchens — mess and tiffin services. Customers search kitchens by area and food type and request a monthly plan (Lunch, Dinner or Both), or order single plates of a kitchen’s meal for the day. Kitchen owners list their kitchen, accept customers, run a daily meal sheet and track what each customer owes. An admin team approves kitchens, moderates reviews and helps settle disagreements. It is built mobile-first for students and working people who depend on tiffin services.',

  theProblem:
    'Monthly tiffin arrangements usually run on paper or over chat. It is hard to find a good kitchen, to keep track of skipped meals, and to agree on what is owed at the end of the month. Customers and kitchens often disagree about how many meals were eaten and whether a payment was made, and neither side has a shared record.',

  whyIBuiltIt:
    'The main goal is that both sides see the same numbers: the app works out meals eaten × price per meal and keeps a tamper-proof history of every money and delivery step. Version 1 deliberately has no payment gateway — customers and kitchens pay each other directly, as they already do, and both sides confirm the payment in the app. The system is designed to run reliably on lightweight cloud hosting.',

  technicalRequirements: [
    'Email/phone + password sign-in with email verification and password reset',
    'Three roles — Customer, Kitchen Owner and Admin — with approval required before kitchens go live',
    'Kitchen search with filters, “nearest” sorting and kitchen detail pages',
    'Monthly subscription lifecycle: request → accept → deposit → active → end',
    'Per-meal on/off switching by customers or kitchens, plus kitchen holiday closures',
    'Automatic 30-day statements, with payments confirmed by both sides and numbered receipts',
    'One-time meal orders with limited plates and distance-based delivery charges',
    'Saved delivery addresses with map pins',
    'Photo uploads for kitchens and profile pictures',
    'Ratings and reviews with reporting and moderation',
    'Live in-app notifications and live support chat with typing indicators',
    'Dispute handling backed by an immutable activity history',
    'An admin console for approvals, moderation and support',
    'Transactional emails, light/dark theme and an installable web app',
  ],

  technologySelection: [
    { tech: 'React 19 + TypeScript', reason: 'Type-safe single-page frontend with separate screens per role.' },
    { tech: 'Vite 8', reason: 'Fast development server and optimised production build.' },
    { tech: 'React Router', reason: 'Client-side routing with role-protected sections.' },
    { tech: 'TanStack Query 5 + Axios', reason: 'Server data caching, refetching and optimistic updates, with shared request and error handling.' },
    { tech: 'Tailwind CSS 4', reason: 'Mobile-first styling with light and dark themes.' },
    { tech: 'Leaflet + OpenStreetMap', reason: 'Map pin pickers for kitchen and delivery locations.' },
    { tech: 'Node.js + Express 5 + TypeScript', reason: 'A typed REST API with a layered structure.' },
    { tech: 'Prisma 7 + PostgreSQL', reason: 'Relational data with typed queries, transactions, migrations and database-level constraints.' },
    { tech: 'Zod 4', reason: 'Validates and normalises every request.' },
    { tech: 'JWT + bcrypt', reason: 'Authentication and password hashing.' },
    { tech: 'Helmet, CORS, express-rate-limit', reason: 'API hardening.' },
    { tech: 'Multer + Cloudinary', reason: 'Image uploads with automatic resizing and storage.' },
    { tech: 'Resend', reason: 'Transactional email.' },
    { tech: 'Node test runner', reason: 'Unit tests for business rules and validators.' },
    { tech: 'Vercel, Render, Neon, Cloudinary', reason: 'Frontend, API, database and image hosting.' },
  ],

  architecture: {
    overview:
      'The React app calls a JSON REST API (about 95 endpoints) with token-based authentication. The API validates each request, applies its business rules and reads and writes PostgreSQL through Prisma; it also stores images on Cloudinary and sends email through Resend. A lightweight Server-Sent Events connection tells the browser when something has changed, and the browser then refetches the latest data.',
    layers: [
      { layer: '01 · UI', component: 'React 19, React Router, Tailwind', role: 'Role-based screens, lazy-loaded per role' },
      { layer: '02 · Client data', component: 'TanStack Query + Axios', role: 'Caching, refetching, optimistic updates, error handling' },
      { layer: '03 · Realtime', component: 'Server-Sent Events', role: 'Live notifications and chat' },
      { layer: '04 · API', component: 'Express 5 routers + controllers', role: 'Routing, access control, business actions' },
      { layer: '05 · Validation', component: 'Zod', role: 'Validating and cleaning every request' },
      { layer: '06 · Domain logic', component: 'Billing, meals, delivery and dispute modules', role: 'Business rules, many as pure, tested functions' },
      { layer: '07 · Data access', component: 'Prisma 7', role: 'Typed queries, transactions, migrations' },
      { layer: '08 · Database', component: 'PostgreSQL', role: 'Data, constraints, indexes, audit protection' },
      { layer: '09 · External', component: 'Cloudinary, Resend', role: 'Images and email' },
    ],
  },

  databaseDesign: {
    description:
      'A relational PostgreSQL schema managed with Prisma. Unique constraints stop duplicates at the database level (one review per customer per kitchen, one meal record per plan, date and meal), and the activity history is protected by the database itself.',
    collections: [
      { name: 'User', purpose: 'Customers, kitchen owners and admins — one account per email', fields: [] },
      { name: 'Service', purpose: 'A kitchen listing owned by an owner', fields: [] },
      { name: 'Subscription', purpose: 'A customer’s monthly plan at a kitchen', fields: [] },
      { name: 'MealOff / MealDelivery', purpose: 'Per-meal skips and delivery confirmations', fields: [] },
      { name: 'KitchenClosure', purpose: 'A kitchen holiday affecting all its customers', fields: [] },
      { name: 'Bill / Payment', purpose: 'Monthly statements and recorded payments with receipt numbers', fields: [] },
      { name: 'Review / ReviewReport', purpose: 'Kitchen reviews and reports against them', fields: [] },
      { name: 'OneTimeOffer / OneTimeOrder', purpose: 'A kitchen’s plates for a specific meal and the orders against them', fields: [] },
      { name: 'Notification', purpose: 'In-app notifications', fields: [] },
      { name: 'SupportTicket / SupportMessage', purpose: 'Help-chat conversations', fields: [] },
      { name: 'Dispute', purpose: 'A disagreement linked to its own support conversation', fields: [] },
      { name: 'ActivityEvent', purpose: 'Tamper-proof history of money and delivery steps', fields: [] },
      { name: 'DeliveryAddress', purpose: 'Saved addresses with map pins', fields: [] },
      { name: 'Auth support tables', purpose: 'Sessions, verification codes and sign-in protection', fields: [] },
    ],
  },

  frontendArchitecture: {
    summary:
      'A React 19 SPA built with Vite: React Router for routing, Context for auth, theme and toasts, TanStack Query for server data and Tailwind CSS 4 for styling. Main pages: Home/search, Kitchen details, Sign up / Log in, Password reset, Email verification, My subscriptions, Subscription detail, Profile, Help & support chat, Owner dashboard, Kitchen daily sheet, Listing editor, Owner subscribers and the Admin console.',
    keyPatterns: [
      'Protected routes by role, with a redirect back to the page the user wanted after login',
      'Route-level code splitting, so each role downloads only its own screens',
      'Centralised query keys and custom data hooks',
      'Optimistic updates for instant toggles, rolled back if the server refuses',
      'A shared API error parser that maps validation errors to form fields',
      'Live update stream with automatic reconnect and backoff',
      'Skeleton loaders, URL-synced filters and theme switching',
    ],
  },

  backendArchitecture: {
    summary: 'A layered Express 5 + TypeScript API: routes → middleware → controllers → domain modules → Prisma.',
    keyPatterns: [
      'A middleware chain covering security headers, CORS, body limits, caching rules and throttling',
      'Composable access guards (signed in, role, verified email, approved owner)',
      'A Zod validation layer on every write',
      'Centralised error handling with one consistent error format and machine-readable error codes',
      'Pure business rules kept separate from database code and unit-tested',
      'Transactions and database locking for actions that can happen at the same time',
      'Idempotent billing that runs on a schedule and on demand',
      'Graceful shutdown',
    ],
  },

  apiDesign: [
    {
      method: 'POST',
      endpoint: '/api/auth/signup',
      description: 'Create a customer or kitchen-owner account',
      auth: false,
      bodySample: '{ "name": "Asha Rao", "email": "asha@example.com", "password": "••••••••", "role": "CUSTOMER" }',
      responseSample: '{ "success": true, "data": { "token": "<token>", "user": { "id": "<id>", "role": "CUSTOMER" } } }',
    },
    {
      method: 'GET',
      endpoint: '/api/services?area=Patia&foodType=VEG',
      description: 'Search kitchens by area and food type',
      auth: false,
      responseSample:
        '{ "success": true, "data": { "services": [{ "id": "<id>", "name": "Sample Kitchen", "foodType": "VEG" }], "pagination": { "page": 1, "totalPages": 3 } } }',
    },
    {
      method: 'POST',
      endpoint: '/api/subscriptions',
      description: 'Request a monthly plan at a kitchen',
      auth: true,
      bodySample: '{ "serviceId": "<id>", "plan": "BOTH", "startDate": "2026-12-01" }',
      responseSample: '{ "success": true, "data": { "id": "<id>", "status": "PENDING" } }',
    },
    {
      method: 'PUT',
      endpoint: '/api/subscriptions/:id/meals',
      description: 'Switch a single meal off (or back on)',
      auth: true,
      bodySample: '{ "date": "2026-12-05", "meal": "DINNER", "on": false }',
      responseSample: '{ "success": true, "data": {} }',
    },
  ],

  authAndSecurity: {
    approach:
      'Token-based authentication backed by server-side sessions, so logging out or changing a password ends access immediately. Role-based access control is enforced on both the API and the frontend.',
    measures: [
      'Passwords hashed with bcrypt and never returned by the API',
      'Email verification and secure password reset with single-use, expiring codes',
      'Rate limiting and brute-force protection on sensitive actions',
      'Sign-in and password-reset responses that don’t reveal whether an account exists',
      'Validation of every input, plus upload type and size checks',
      'Security headers and a strict Content Security Policy',
      'CORS restricted to the app’s own frontend',
      'A tamper-proof audit history enforced at the database level',
      'Generic error messages in production',
    ],
  },

  implementationDecisions: [
    {
      title: 'Revocable sessions behind tokens',
      rationale: 'Logging out or changing a password should end access immediately.',
      alternativeConsidered: 'Short-lived stateless tokens with refresh tokens.',
    },
    {
      title: 'Recording payments instead of processing them (v1)',
      rationale: 'Local kitchens already take cash or UPI, so the real need was agreement on what is owed and what was paid.',
      alternativeConsidered: 'Integrating a payment gateway.',
    },
    {
      title: 'Server-Sent Events for realtime',
      rationale: 'Updates only flow from server to browser, and SSE works over plain HTTP.',
      alternativeConsidered: 'WebSockets / Socket.IO.',
    },
    {
      title: 'An audit log protected by the database',
      rationale: 'Disputes are settled from records that nobody can rewrite — not even the app.',
      alternativeConsidered: 'An application-level audit table.',
    },
    {
      title: 'TanStack Query as the single server-state layer',
      rationale: 'One cache per resource, shared across pages, with targeted refreshes and optimistic UI.',
      alternativeConsidered: 'Redux Toolkit / RTK Query.',
    },
  ],

  challengesAndDebugging: [
    {
      issue: 'Overselling limited plates',
      symptom: 'Two kitchen accepts at the same moment could claim the same last plates.',
      investigation: 'Reviewed the order flow for timing issues between concurrent requests.',
      resolution: 'Fixed with a single atomic database update that succeeds only if enough plates remain, run inside a transaction.',
    },
    {
      issue: 'Pending requests blocking real customers',
      symptom: 'Pending requests reserved plates even if they were later withdrawn.',
      investigation: 'Analysed how plates were counted across the order lifecycle.',
      resolution: 'Fixed so only accepted orders reserve plates, with existing counts recalculated by a data migration.',
    },
    {
      issue: 'Duplicate orders from double taps',
      symptom: 'Fast repeated taps could create two orders for the same meal.',
      investigation: 'Traced to two requests passing the duplicate check before either was saved.',
      resolution: 'Fixed with a short-lived database lock per customer and meal, with the duplicate check repeated inside it.',
    },
    {
      issue: 'Billing while the server sleeps',
      symptom: 'A timer-only billing job could miss statements during idle periods.',
      investigation: 'Scheduled jobs only run while the server is awake.',
      resolution: 'Fixed with idempotent statement creation that also runs whenever the relevant screens load.',
    },
  ],

  performanceConsiderations: [
    'Route-level code splitting per role',
    'Client-side caching and shared queries with TanStack Query',
    'Short HTTP caching on public kitchen data, with revalidation; long-term caching for static assets',
    'Automatic image resizing and compression on upload',
    'Small field selections for list views',
    'Database indexes for common queries and text search',
    'Connection pooling and parallel database queries where they are independent',
    'Push-style live updates instead of polling',
  ],

  lessonsLearned: [
    'Concurrency matters as soon as stock is limited, and database-level guarantees are the simplest fix.',
    'A shared source of truth prevents disputes better than resolving them afterwards.',
    'Keeping business rules as pure functions made them easy to test.',
    'Hosting constraints should shape design early: idempotent jobs and graceful cold starts.',
    'Designing role-based products means thinking through every user’s view of the same data.',
  ],

  futureImprovements: [
    'An integrated online payment gateway',
    'Horizontal scaling with Redis',
    'Web push notifications and offline support',
    'Expansion to more cities with richer geo search',
    'End-to-end tests in CI',
  ],
}
