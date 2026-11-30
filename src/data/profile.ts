/* Everything the home page shows that isn't already in site.ts lives here.
   Edit freely — add socials, swap roles, change images. */

export const profile = {
  /* Drop your own files into /public/images with these names.
     Until they exist, a neutral banner and your initials are shown. */
  /* Hero banner: an image (.jpg/.png/.webp) or a looping video (.mp4/.webm, plays muted).
     Leave '' for the animated code-editor banner. */
  banner: '/images/gif.mp4',
  /* Which part of the banner stays visible when it is cropped (CSS object-position). */
  bannerPosition: 'center 40%',
  /* First frame of the banner video, shown until the video starts playing. */
  bannerPoster: '/images/gif-poster.webp',
  avatar: '/images/avatar.webp',
  initials: 'OJP',

  displayName: 'Om Jyoti Prakash',
  status: 'Open to work',
  primaryRole: 'Full Stack Developer',
  /* The word that cycles after "&" in the hero. */
  rotatingRoles: ['Software Engineer', 'AI Integrator', 'Problem Solver', 'MERN Builder'],
  tagline: 'I build software that makes complex things feel simple.',

  /* Quote cards — one per page. Change any text/author freely. */
  quotes: {
    projects: { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
    contact: { text: 'Alone we can do so little; together we can do so much.', author: 'Helen Keller' },
  },

  githubUsername: 'omjyotiprakash',

  /* Résumé menu in the hero. Drop the PDFs into /public with these names.
     While the list is empty, the button is hidden. */
  resumes: [
    { label: 'Full Stack', href: '/resume-fullstack.pdf' },
    { label: 'Frontend', href: '/resume-frontend.pdf' },
    { label: 'Backend', href: '/resume-backend.pdf' },
  ] as { label: string; href: string }[],

  /* Icon row under the hero + "Find me on" in the footer.
     Supported `icon` values: github, linkedin, x, youtube, instagram, medium, email. */
  socials: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/omjyotiprakash' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/omjyotiprakash' },
    { label: 'Email', icon: 'email', href: 'mailto:omjyotiprakash4@gmail.com' },
  ] as { label: string; icon: SocialIcon; href: string }[],

  /* Scrolling "Stack I Trust" strip. `slug` is a https://simpleicons.org slug;
     `color` is the pill's glow, `invertInDark` flips black logos to white on the dark theme,
     and `logoColor` recolours a logo that is too dim, and `note` is shown in the popup. */
  techStack: [
    { name: 'React', slug: 'react', note: 'Hooks, Context, custom hooks and performance memoization', color: '#61DAFB' },
    { name: 'TypeScript', slug: 'typescript', note: 'Type safety, interfaces, utility types and generic components', color: '#3178C6' },
    { name: 'JavaScript', slug: 'javascript', note: 'Closures, async/await, the event loop and array transformations', color: '#F7DF1E' },
    { name: 'Node.js', slug: 'nodedotjs', note: 'Event-driven I/O, asynchronous processing and file streams', color: '#5FA04E' },
    { name: 'Express.js', slug: 'express', note: 'Router architecture, custom middleware and error handling', color: '#A3A3A3', invertInDark: true },
    { name: 'MongoDB', slug: 'mongodb', note: 'Document databases, aggregation pipelines and replica sets', color: '#47A248' },
    { name: 'Tailwind CSS', slug: 'tailwindcss', note: 'Design tokens, responsive design and custom variants', color: '#06B6D4' },
    { name: 'MySQL', slug: 'mysql', note: 'Relational schemas, joins, normalization and ACID properties', color: '#38BDF8', logoColor: '38BDF8' },
    { name: 'Git', slug: 'git', note: 'Branching, pull requests, semantic commits and code reviews', color: '#F05032' },
    { name: 'Vite', slug: 'vite', note: 'Module bundling, fast HMR and asset optimization', color: '#9135FF' },
  ],

  /* "Daily Drivers": app-icon tiles.
     `slug` is a https://simpleicons.org slug, `bg` the tile colour, `fg` the logo colour.
     For full-colour logos use `src` instead of `slug`/`fg`: a file in /public.
     `glow` is the light around the tile, and `move` picks the logo's animation
     (a `tool-…` keyframe in index.css). */
  tools: [
    { name: 'VS Code', src: '/images/logos/vscode.svg', bg: '#ffffff', glow: '#22A7F2', move: 'flip' },
    { name: 'GitHub', slug: 'github', bg: '#181717', glow: '#8B949E', move: 'wave', fg: '#ffffff' },
    { name: 'Git', slug: 'git', bg: '#F05032', glow: '#F05032', move: 'quarter', fg: '#ffffff' },
    { name: 'Postman', slug: 'postman', bg: '#FF6C37', glow: '#FF6C37', move: 'launch', fg: '#ffffff' },
    { name: 'Vercel', slug: 'vercel', bg: '#000000', glow: '#A3A3A3', move: 'rise', fg: '#ffffff' },
    { name: 'Render', slug: 'render', bg: '#ffffff', glow: '#46E3B7', move: 'slide', fg: '#000000' },
    { name: 'MongoDB Atlas', slug: 'mongodb', bg: '#001E2B', glow: '#00ED64', move: 'sway', fg: '#00ED64' },
    { name: 'Vite', slug: 'vite', bg: '#646CFF', glow: '#646CFF', move: 'zap', fg: '#ffffff' },
    { name: 'Notion', slug: 'notion', bg: '#ffffff', glow: '#A3A3A3', move: 'page', fg: '#000000' },
    { name: 'Chrome DevTools', src: '/images/logos/chrome.svg', bg: '#ffffff', glow: '#4285F4', move: 'spin' },
    { name: 'npm', slug: 'npm', bg: '#CB3837', glow: '#CB3837', move: 'hop', fg: '#ffffff' },
    { name: 'ESLint', slug: 'eslint', bg: '#4B32C3', glow: '#7C5CFF', move: 'tick', fg: '#ffffff' },
    { name: 'Claude Code', slug: 'claude', bg: '#D97757', glow: '#D97757', move: 'burst', fg: '#ffffff' },
    { name: 'Gemini', src: '/images/logos/gemini.svg', bg: '#ffffff', glow: '#3186FF', move: 'twinkle' },
  ] as { name: string; slug?: string; src?: string; bg: string; fg?: string; glow: string; move: string }[],

  /* Link-card groups near the bottom of the home page. */
  linkGroups: [
    {
      title: 'Behind the Code',
      links: [
        { title: 'Engineering', description: 'How I think about architecture, trade-offs and systems.', to: '/engineering' },
        { title: 'Lab', description: 'Interactive tools and experiments built along the way.', to: '/lab' },
        { title: 'Uses', description: 'Editor, hardware and software I use to get work done.', to: '/uses' },
      ],
    },
    {
      title: 'Beyond the Code',
      links: [
        { title: 'About', description: 'The longer story — education, journey and values.', to: '/about' },
        { title: 'Now', description: 'What I am learning, reading and exploring right now.', to: '/now' },
      ],
    },
  ],
}

export type SocialIcon = 'github' | 'linkedin' | 'x' | 'youtube' | 'instagram' | 'medium' | 'email'

export const simpleIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`
