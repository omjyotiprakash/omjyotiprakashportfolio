import type { CaseStudy } from '@/types'

/* Public-safe case study. Follows the portfolio safety rules: no secrets,
   no real user data, no security internals, model names only. */
export const quicknote: CaseStudy = {
  slug: 'quicknote',
  title: 'QuickNote',
  subtitle: 'A social platform for movie, TV and book fans',
  period: 'May 2026 – present',
  role: 'Full-Stack Developer',
  category: 'Full-Stack',
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind CSS 4',
    'Node.js',
    'Express',
    'MongoDB',
    'Socket.IO',
    'WebRTC',
  ],
  liveUrl: 'https://quicknote.co.in',

  overview:
    'QuickNote is a social platform for movie, TV and book fans. Members post notes, rate and review movies, TV seasons and books, keep a watch/read diary and build ranked lists. They follow each other and chat in real time, with voice notes and voice calls. There is a curated catalogue of movies, people, studios and franchises, a news section with polls, clubs with live audio rooms, and a place for members to publish their own stories and poems — plus an AI assistant, a yearly “Wrapped” recap and a Premium plan.',

  theProblem:
    'Fans usually spread their activity across several apps: one to log what they watched, one for news and release dates, and general social networks to talk about it. QuickNote brings tracking, reviewing, discovery and discussion into one place, with a catalogue tuned to Indian cinema and streaming platforms.',

  whyIBuiltIt:
    'The design focuses on three things: running reliably on a small budget, strong SEO so public pages appear in search results, and security from day one.',

  technicalRequirements: [
    'Accounts: email sign-up with a verification code, Google sign-in, password reset and bot protection',
    'Roles: member, verified, Premium and admin, with Premium expiring on its own',
    'Privacy: public or private accounts, follow requests and blocking',
    'Notes: posts with images, likes, threaded comments, tags and saves',
    'Reviews: 1–10 ratings and reviews for movies, seasons, books and members’ writing',
    'Diary and lists: a watch/read diary, ranked lists and a Watch later list',
    'Messaging: real-time direct messages, voice notes and peer-to-peer voice calls',
    'Clubs with live audio rooms',
    'News with media, polls and comment threads',
    'Long-form writing with chapters, an approval flow and AI translation',
    'Typo-tolerant search across the whole site',
    'Recommendations for titles and people',
    'Push, email and in-app notifications',
    'Premium subscriptions with coupons',
    'Image and video uploads through a CDN',
    'Reporting tools and an admin dashboard for moderation',
    'SEO: sitemaps and search-engine pings',
    'Scheduled release alerts, birthday alerts and cleanup',
    'Installable PWA with offline support',
  ],

  technologySelection: [
    { tech: 'Next.js 16 + React 19 + TypeScript', reason: 'Server-rendered public pages for SEO and link previews, with app-like navigation in the browser.' },
    { tech: 'TanStack React Query + Zustand', reason: 'React Query caches server data; Zustand holds app state such as the auth store.' },
    { tech: 'Tailwind CSS 4 + Framer Motion', reason: 'Fast, consistent styling with light and true-black dark themes, plus smooth motion.' },
    { tech: 'Node.js + Express + Mongoose', reason: 'One modular REST API with routes, controllers and utilities, sharing a server with real-time features.' },
    { tech: 'MongoDB', reason: 'Flexible documents for a large catalogue and social data, with compound and auto-expiring (TTL) indexes.' },
    { tech: 'Socket.IO + WebRTC', reason: 'Socket.IO for live chat and events; WebRTC for peer-to-peer audio so no call audio passes through or is stored on the server.' },
    { tech: 'JWT in httpOnly cookies + bcrypt + Google Sign-In', reason: 'Sessions that page scripts can’t read, hashed passwords and one-tap Google login.' },
    { tech: 'Multer + Cloudinary', reason: 'Validated uploads delivered through an image and video CDN.' },
    { tech: 'Razorpay', reason: 'Premium subscriptions, verified on the server.' },
    { tech: 'Firebase Cloud Messaging + Resend', reason: 'Push notifications and transactional email.' },
    { tech: 'Google Gemini', reason: 'The AI assistant and AI translation of members’ stories.' },
    { tech: 'Sentry + Vercel Analytics', reason: 'Error reporting and usage insight in production.' },
    { tech: 'Vercel, Render, GitHub Actions', reason: 'Frontend and API hosting, with CI running type checks and integration tests.' },
  ],

  architecture: {
    overview:
      'Next.js renders public pages on the server with real titles, metadata and content for search engines and link previews; the React app then takes over in the browser for app-like navigation. It talks to an Express REST API (about 330 endpoints across 43 route modules) over HTTPS and keeps a Socket.IO connection for real-time features. The API stores data in MongoDB and connects to Cloudinary, Razorpay, Firebase, Resend and Gemini.',
    layers: [
      { layer: '01 · Client', component: 'React 19, Zustand, React Query', role: 'UI, state and caching' },
      { layer: '02 · Server rendering', component: 'Next.js on Vercel', role: 'SEO metadata and security headers' },
      { layer: '03 · Transport', component: 'HTTPS/JSON, Socket.IO, WebRTC', role: 'API calls and live features' },
      { layer: '04 · API', component: 'Express (43 route modules)', role: 'REST endpoints' },
      { layer: '05 · Middleware', component: 'Auth, role, rate-limit and sanitising layers', role: 'Security and access control' },
      { layer: '06 · Business logic', component: 'Controllers and utility modules', role: 'Feeds, recommendations, search, payments' },
      { layer: '07 · Database', component: 'MongoDB + Mongoose (35+ collections)', role: 'Persistence, indexes, auto-expiry' },
      { layer: '08 · Jobs', component: 'Scheduled jobs + GitHub Actions', role: 'Notifications and cleanup' },
    ],
  },

  databaseDesign: {
    description:
      'More than 35 collections. The main models are below. Compound indexes cover feeds, reviews, lists and notifications, and TTL indexes clear out short-lived data automatically.',
    collections: [
      { name: 'User', purpose: 'Profile, role badge, privacy settings, follow graph and notification preferences', fields: [] },
      { name: 'Movie', purpose: 'Title details, cast and crew, studios, streaming links, seasons, ratings and reviews', fields: [] },
      { name: 'Book', purpose: 'Book details, ratings and reviews', fields: [] },
      { name: 'Person', purpose: 'Biography, photos, awards and relations to other people', fields: [] },
      { name: 'ProductionHouse / Franchise', purpose: 'Studios and movie series, linked to movies', fields: [] },
      { name: 'Note', purpose: 'Member posts with images, likes, comments and tagged titles', fields: [] },
      { name: 'Conversation / Message', purpose: 'Direct messages with voice clips, shared items and read receipts', fields: [] },
      { name: 'Notification', purpose: 'In-app notifications that expire automatically', fields: [] },
      { name: 'Story', purpose: '24-hour stories that delete themselves', fields: [] },
      { name: 'DiaryEntry / MovieList', purpose: 'Watch diary and lists, with one Watch later list per member', fields: [] },
      { name: 'Club', purpose: 'Clubs, members and posts', fields: [] },
      { name: 'News', purpose: 'News posts with media, polls and threaded comments', fields: [] },
      { name: 'Writing / WritingReview', purpose: 'Members’ long-form work with chapters, approval status and ratings', fields: [] },
      { name: 'Payment / Coupon', purpose: 'Subscriptions and discount codes, each payment usable only once', fields: [] },
      { name: 'Report', purpose: 'Content reports, one per member per item', fields: [] },
      { name: 'Analytics', purpose: 'Daily usage stats that expire automatically', fields: [] },
    ],
  },

  frontendArchitecture: {
    summary:
      'Next.js App Router hosts a React single-page app. Public pages get server-rendered metadata and content; after load, navigation happens in the browser without full page reloads. Main screens: Home, Feed, Movie, Season, Person, Book, Studio, Franchise, Search, Schedule, News, Messages, Clubs, Lists, Diary, Writing editor and reader, Wrapped, Profile and Settings.',
    keyPatterns: [
      'Guest mode: visitors can browse, and any action asks them to log in',
      'A central auth store — the session token never touches JavaScript',
      'Optimistic updates, so likes and follows feel instant',
      'An Undo popup on every delete, sent to the server only after the popup closes',
      'Code splitting with React.lazy and loading skeletons drawn on the server',
      'Error boundary with Sentry reporting',
      'PWA with a service worker and an offline page',
      'Light and dark themes, with true-black dark mode',
    ],
  },

  backendArchitecture: {
    summary:
      'One Express server with modular routes, controllers and utilities, and Socket.IO on the same server.',
    keyPatterns: [
      'Layered middleware: compression → security headers → input sanitising → rate limiting → CORS → session → CSRF check → routes → error handler',
      'Role-based guards (member, Premium, admin) and ownership checks',
      'A central error handler that never sends internal errors to the user',
      'In-memory caches that clear themselves when data changes',
      'Recommendation and search algorithms written as pure, tested functions',
      'Soft delete with a restore window',
      '40+ automated tests, including integration tests against a real MongoDB in CI',
    ],
  },

  apiDesign: [
    {
      method: 'POST',
      endpoint: '/api/movie/:slug/rate',
      description: 'Rate and review a movie',
      auth: true,
      bodySample: '{ "value": 8, "review": "Great second half.", "spoiler": false }',
      responseSample: '{ "success": true, "rating": { "value": 8, "review": "Great second half." } }',
    },
    {
      method: 'POST',
      endpoint: '/api/notes/add',
      description: 'Create a note tagged with a movie',
      auth: true,
      bodySample: '{ "description": "Rewatched this today", "movies": ["<movieId>"], "spoiler": false }',
      responseSample: '{ "success": true, "note": { "_id": "<id>", "description": "Rewatched this today", "likes": [] } }',
    },
    {
      method: 'GET',
      endpoint: '/api/search?q=spider%20man',
      description: 'Typo-tolerant search across titles, books and members',
      auth: false,
      responseSample:
        '{ "success": true, "results": { "movies": [{ "item": { "title": "Spider-Man" }, "score": 0.94 }], "books": [], "users": [] } }',
    },
  ],

  authAndSecurity: {
    approach:
      'JWT sessions stored in httpOnly, Secure cookies, so page scripts can’t read the token, with a token version that makes “log out of all devices” and bans take effect instantly.',
    measures: [
      'Passwords hashed with bcrypt; verification codes hashed and attempt-limited',
      'CSRF protection, a CORS allow-list and rate limiting on sensitive actions',
      'Bot protection on sign-up and login, and account lockout after repeated failed logins',
      'NoSQL injection filtering on all input',
      'Security headers, including a content security policy with a fresh nonce for every page',
      'Role and ownership checks on every protected action',
      'Signed payment verification on the server, with prices set only by the server',
      'Private fields removed from public profile responses',
      'File-type and size limits on uploads',
    ],
  },

  implementationDecisions: [
    {
      title: 'httpOnly cookie sessions instead of localStorage tokens',
      rationale: 'An injected script can’t steal the session.',
      alternativeConsidered: 'A localStorage JWT, or Redis-backed sessions.',
    },
    {
      title: 'Wrapping the React app in Next.js instead of rewriting it',
      rationale: 'Real SEO and link previews without losing the app-like behaviour.',
      alternativeConsidered: 'A full rewrite.',
    },
    {
      title: 'In-memory caches that clear themselves when data changes',
      rationale: 'Fast lists and search on a single small server.',
      alternativeConsidered: 'Redis, or a hosted search service.',
    },
    {
      title: 'A token version in the JWT',
      rationale: 'Stateless tokens normally can’t be revoked; this makes logouts and bans take effect at once.',
      alternativeConsidered: 'Short-lived access tokens with refresh tokens.',
    },
    {
      title: 'Peer-to-peer WebRTC audio',
      rationale: 'No call audio is stored and the server stays light.',
      alternativeConsidered: 'A hosted media server.',
    },
  ],

  challengesAndDebugging: [
    {
      issue: 'Random 502 errors behind the load balancer',
      symptom: 'Occasional requests failed with 502 even though the API was healthy.',
      investigation: 'Node’s default keep-alive timeout was shorter than the load balancer’s, so idle connections were closed mid-request.',
      resolution: 'Fixed by raising the server’s keep-alive and header timeouts above the load balancer’s.',
    },
    {
      issue: 'Scheduled notifications missed while the server slept',
      symptom: 'Release and birthday alerts were skipped when the free-tier server was asleep at the scheduled time.',
      investigation: 'In-process schedules only run while the server is awake.',
      resolution:
        'Fixed with an hourly catch-up job that claims each item atomically (so nothing is sent twice), a run on start-up, and a scheduled GitHub Action that wakes the server.',
    },
    {
      issue: 'CI failing on install',
      symptom: 'The lock file looked out of sync in CI but not locally.',
      investigation: 'Traced to an npm version mismatch between CI and development.',
      resolution: 'Fixed by pinning CI to the same Node and npm versions as development.',
    },
    {
      issue: 'Moving live users from the old app to Next.js',
      symptom: 'Existing installs kept serving cached pages from the old app.',
      investigation: 'The old service worker controlled open tabs and their caches.',
      resolution:
        'Fixed with a new service worker that waits for old tabs to close, clears the old caches, then serves pages from the network with an offline fallback.',
    },
  ],

  performanceConsiderations: [
    'gzip compression — large list responses shrink 5–10×',
    'A tuned database connection pool with compressed traffic',
    'Compound indexes for feeds and reviews; TTL indexes for automatic cleanup',
    'In-memory caching that shares one query between concurrent requests and refreshes in the background',
    'Lean queries that select only the fields needed',
    'AI translations cached and reused',
    'Frontend: React Query caching, lazy-loaded components, server-drawn skeletons, a preloaded font and CDN images',
  ],

  lessonsLearned: [],

  futureImprovements: [
    'One shared validation layer for all endpoints (Zod)',
    'Redis and a Socket.IO adapter so the app can scale beyond one server',
    'A TURN server for calls on restrictive networks',
    'A README with setup and architecture notes',
  ],
}
