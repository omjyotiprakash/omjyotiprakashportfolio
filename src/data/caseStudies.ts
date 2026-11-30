import type { CaseStudy } from '@/types'
import { amdoxErp } from './amdoxCaseStudy'
import { quicknote } from './quicknoteCaseStudy'

export const caseStudies: Record<string, CaseStudy> = {
  quicknote,
  cinequirk: {
    slug: 'cinequirk',
    title: 'Cinequirk',
    subtitle: 'Cinema & Television Metadata Discovery Engine',
    period: '2023',
    role: 'Full-Stack Developer',
    category: 'Full-Stack Media Application',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'CSS Modules'],
    liveUrl: 'https://cinequirk.vercel.app',
    githubUrl: 'https://github.com/omjyotiprakash/cinequirk',
    overview:
      'Cinequirk is a content management and discovery platform for cinema and television records. Built to replace static film blogs with a database-driven architecture, it allows storing, categorizing, querying, and reviewing film and television titles with structured metadata.',
    theProblem:
      'Many film enthusiast websites are static, requiring manual HTML edits whenever a new movie or review is published. They lack relational querying (filtering by director, genre, year, rating) and cannot easily support user interactions or watchlist tracking.',
    whyIBuiltIt:
      'Born out of my passion for cinema and storytelling combined with my drive to build full-stack web applications. I wanted to build a database model that could accurately reflect the richness of filmography — cast, crew, release dates, genres, and ratings.',
    technicalRequirements: [
      'Dynamic catalog querying with multi-criteria filtering (genre, release era, rating)',
      'Detailed title view with synopsis, director credits, cast, and runtime',
      'Administrative interface to add, edit, and archive title entries',
      'Search indexing across title names and director names',
      'Responsive film poster gallery with responsive typography',
    ],
    technologySelection: [
      {
        tech: 'React.js',
        reason:
          'Component hierarchy suited media cards, hero backdrops, and modal cast sheets.',
      },
      {
        tech: 'MongoDB',
        reason:
          'Film metadata frequently contains varying fields (e.g. episodic data for series vs runtime for feature films). Document models handle this variability gracefully.',
      },
      {
        tech: 'Node & Express',
        reason:
          'Provides clean RESTful endpoints for CRUD operations and query parameter parsing.',
      },
    ],
    architecture: {
      overview:
        'A single-page React app communicates with an Express API connected to MongoDB Atlas. Query parameters power server-side filtering, sorting, and pagination.',
      layers: [
        {
          layer: 'Client',
          component: 'React UI',
          role: 'Media gallery, search input, genre drawer, and title detail modal.',
        },
        {
          layer: 'API Server',
          component: 'Express Router',
          role: 'Processes filter parameters (e.g. `?genre=sci-fi&year=2023&sort=rating`) and queries MongoDB.',
        },
        {
          layer: 'Database',
          component: 'MongoDB Collection `titles`',
          role: 'Stores media records with text indexes on title and director fields.',
        },
      ],
    },
    databaseDesign: {
      description:
        'The `titles` collection models both feature films and episodic series with polymorphic schema fields.',
      collections: [
        {
          name: 'titles',
          purpose: 'Stores movie and TV show metadata records.',
          fields: [
            { name: '_id', type: 'ObjectId', description: 'Unique media identifier' },
            { name: 'title', type: 'String', description: 'Title name (e.g., Past Lives, Dune)' },
            { name: 'type', type: 'String', description: '"movie" | "series"' },
            { name: 'releaseYear', type: 'Number', description: 'Year of theatrical or OTT release' },
            { name: 'director', type: 'String', description: 'Primary director / creator' },
            { name: 'genres', type: 'Array<String>', description: 'List of genres (e.g., Drama, Sci-Fi)' },
            { name: 'synopsis', type: 'String', description: 'Editorial plot overview' },
            { name: 'rating', type: 'Number', description: 'Editorial rating (1 to 10 scale)' },
            { name: 'posterUrl', type: 'String', description: 'Poster image URL' },
            { name: 'runtimeMinutes', type: 'Number', description: 'Duration in minutes' },
          ],
          indexes: ['{ title: "text", director: "text" }', '{ genres: 1, releaseYear: -1 }'],
        },
      ],
    },
    frontendArchitecture: {
      summary:
        'React state handles active filters, search keywords, and modal views. Custom hook `useFetchTitles` coordinates fetching with abort controllers for request cancellation.',
      keyPatterns: [
        'Request Cancellation: Uses `AbortController` to cancel pending API requests when user types quickly in search.',
        'Fluid Media Grid: CSS Grid with `repeat(auto-fill, minmax(200px, 1fr))` for responsive poster layouts.',
      ],
    },
    backendArchitecture: {
      summary:
        'Express controllers dynamically construct MongoDB filter queries based on sanitized `req.query` arguments.',
      keyPatterns: [
        'Dynamic Filter Builder: Converts query parameters into MongoDB match stages cleanly without hardcoding.',
        'Text Search Integration: Utilizes MongoDB text index score for relevant search ranking.',
      ],
    },
    apiDesign: [
      {
        method: 'GET',
        endpoint: '/api/titles',
        description: 'Lists titles with query filters (`genre`, `year`, `search`, `limit`, `skip`).',
        auth: false,
      },
      {
        method: 'GET',
        endpoint: '/api/titles/:id',
        description: 'Returns complete metadata for a specific title.',
        auth: false,
      },
      {
        method: 'POST',
        endpoint: '/api/titles',
        description: 'Creates a new title entry in the catalog.',
        auth: true,
      },
      {
        method: 'PUT',
        endpoint: '/api/titles/:id',
        description: 'Updates existing title metadata.',
        auth: true,
      },
      {
        method: 'DELETE',
        endpoint: '/api/titles/:id',
        description: 'Deletes a title from the catalog.',
        auth: true,
      },
    ],
    authAndSecurity: {
      approach:
        'Admin modification routes are secured with basic bearer token validation.',
      measures: [
        'Sanitized input fields to prevent script injection in synopsis descriptions.',
        'Numeric bounds enforcement on ratings (1-10) and release years.',
      ],
    },
    implementationDecisions: [
      {
        title: 'Text Indexing vs Regex Search',
        rationale:
          'Using MongoDB text indexing (`$text: { $search: query }`) is drastically faster than running unanchored regular expressions (`$regex: /query/i`), which force full collection scans.',
        alternativeConsidered:
          'Case-insensitive regex search, which degraded performance as catalog grew.',
      },
    ],
    challengesAndDebugging: [
      {
        issue: 'Broken Image Links in Media Grid',
        symptom: 'Remote image URLs occasionally failed to load, leaving empty grey boxes in the grid.',
        investigation:
          'External CDN image links were intermittently unavailable or blocked by browser extensions.',
        resolution:
          'Implemented an `<ImageWithFallback>` React component that gracefully catches `onError` and renders a beautifully styled poster placeholder with the film title and director.',
      },
    ],
    performanceConsiderations: [
      'Image lazy loading using native `loading="lazy"` on all gallery cards.',
      'Pagination with limit/skip to prevent returning hundreds of documents on initial load.',
    ],
    lessonsLearned: [
      'Handling real-world media data requires resilient UI fallbacks for missing images, variable text lengths, and differing data shapes.',
      'Connecting personal creative passions (cinema) with software development produces higher quality, more thoughtful work.',
    ],
    futureImprovements: [
      'Add user watchlists and personal film rating profiles.',
      'Integrate TMDb (The Movie Database) API for automated poster and cast enrichment.',
    ],
  },

  eduquirk: {
    slug: 'eduquirk',
    title: 'EDUQUIRK',
    subtitle: 'Modular Learner Progression & Curriculum Interface Architecture',
    period: '2023',
    role: 'Product Designer & Frontend Architect',
    category: 'Product Concept & UI Architecture',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'State Machines'],
    githubUrl: 'https://github.com/omjyotiprakash/eduquirk',
    overview:
      'EDUQUIRK is an EdTech product concept and interactive interface that re-thinks online technical curriculum navigation. Instead of endless linear video lists, it models learning paths as dependency graphs with milestone checkpoints, practical challenges, and cognitive pacing.',
    theProblem:
      'Traditional online course platforms present flat, overwhelming lists of video links that induce cognitive overload and fail to convey prerequisite dependencies.',
    whyIBuiltIt:
      'Having navigated countless online programming tutorials, I observed that the primary reason learners drop out is lack of clear progression feedback and rigid linear structures. I wanted to design an interface that makes learning paths feel structured, modular, and achievable.',
    technicalRequirements: [
      'Hierarchical curriculum model (Course → Module → Lesson → Exercise)',
      'Prerequisite gating (subsequent modules unlock only after completing foundational steps)',
      'Visual progress visualization with completion percentage and milestone badges',
      'Distraction-free reading view with toggleable code sandbox previews',
    ],
    technologySelection: [
      {
        tech: 'TypeScript',
        reason:
          'Rigid typing for curriculum nodes, prerequisite IDs, and completion states prevented runtime invalid states.',
      },
      {
        tech: 'React Components',
        reason:
          'Allowed breaking complex visual hierarchy into reusable, testable UI nodes.',
      },
    ],
    architecture: {
      overview:
        'Client-side state architecture modeling curriculum modules as directed acyclic graph (DAG) nodes.',
      layers: [
        {
          layer: 'Graph Model',
          component: 'Curriculum Tree Definition',
          role: 'Declares modules, lesson IDs, and prerequisite dependencies.',
        },
        {
          layer: 'Progress Engine',
          component: 'State Machine Hook',
          role: 'Computes unlocked modules and completed milestones based on stored learner history.',
        },
        {
          layer: 'Presentation Layer',
          component: 'Modular Card UI',
          role: 'Renders accessible milestone cards, progress bars, and exercise launchpads.',
        },
      ],
    },
    databaseDesign: {
      description:
        'Conceptual document schema representing user course progress and curriculum structures.',
      collections: [
        {
          name: 'curricula',
          purpose: 'Stores structured modules, topics, and lessons.',
          fields: [
            { name: '_id', type: 'ObjectId', description: 'Curriculum identifier' },
            { name: 'title', type: 'String', description: 'Course name' },
            { name: 'modules', type: 'Array<Module>', description: 'Ordered modules with prerequisites' },
          ],
        },
      ],
    },
    frontendArchitecture: {
      summary:
        'Pure functional React architecture using declarative state transitions for module unlocking.',
      keyPatterns: [
        'Computed Progress Selectors: Calculates overall progress on the fly rather than storing redundant progress counters.',
        'Accessible Focus States: Full keyboard navigable module cards for seamless tab traversal.',
      ],
    },
    backendArchitecture: {
      summary:
        'Designed as a headless REST contract returning structured course graphs with minimal nested overhead.',
      keyPatterns: ['Normalized payload responses separating lesson content from progression metadata.'],
    },
    apiDesign: [
      {
        method: 'GET',
        endpoint: '/api/curriculum/:slug',
        description: 'Returns the full curriculum structure for a topic.',
        auth: false,
      },
      {
        method: 'POST',
        endpoint: '/api/progress/complete',
        description: 'Records lesson completion and returns newly unlocked nodes.',
        auth: true,
      },
    ],
    authAndSecurity: {
      approach: 'Client-side mock with verified token contract design.',
      measures: ['Deterministic validation preventing client spoofing of prerequisite requirements.'],
    },
    implementationDecisions: [
      {
        title: 'Modeling Prerequisites as Explicit ID Arrays',
        rationale:
          'Allows non-linear learning tracks (e.g. learning CSS Grid or Flexbox in either order before unlocking Layout Mastery).',
        alternativeConsidered:
          'Strict numerical sequence indexing, which forces learners into rigid one-size-fits-all pathways.',
      },
    ],
    challengesAndDebugging: [
      {
        issue: 'Circular Dependency Edge Cases in Curriculum Graphs',
        symptom: 'Accidentally assigning mutually dependent prerequisites caused infinite unlock locks.',
        investigation:
          'Identified that without graph validation, module A requiring module B which required module A rendered both permanently locked.',
        resolution:
          'Implemented a cycle-detection check (DFS graph traversal) in the data definition validator.',
      },
    ],
    performanceConsiderations: [
      'Pure memoized selectors to avoid re-rendering entire module trees on single checkbox toggles.',
    ],
    lessonsLearned: [
      'Good product design is deeply linked to data structures: modeling curricula as graphs made the UI intuitive and flexible.',
    ],
    futureImprovements: [
      'Build a live interactive browser code sandbox for inline exercise execution.',
      'Implement AI quiz generator tailored to the specific topics in each completed module.',
    ],
  },

  smartpark: {
    slug: 'smartpark',
    title: 'SmartPark',
    subtitle: 'Real-Time Parking Slot Allocation & Concurrency Simulator',
    period: '2023',
    role: 'Systems & Logic Developer',
    category: 'Simulation & Systems Logic',
    stack: ['TypeScript', 'React', 'Concurrency Logic', 'State Management'],
    githubUrl: 'https://github.com/omjyotiprakash/smartpark',
    overview:
      'SmartPark is an interactive software simulation investigating parking slot state transitions, hold timeouts, and concurrency conflict resolution. It demonstrates how finite physical resources are managed in real-time software systems without race conditions.',
    theProblem:
      'In high-demand reservation systems (parking facilities, event ticketing, ride booking), multiple users attempt to reserve the same resource simultaneously. Naive architectures lead to race conditions, double-bookings, or slots permanently locked by abandoned sessions.',
    whyIBuiltIt:
      'To build a practical, visual simulation of resource allocation algorithms, race conditions, and timeout expiration queues outside of abstract textbook theory.',
    technicalRequirements: [
      'Interactive visual slot grid showing real-time states (Available, Held, Occupied)',
      'Timed reservation locks with active countdown timers (e.g., 60-second checkout hold)',
      'Automatic state release upon hold expiration',
      'Simulated multi-vehicle booking requests to verify race condition avoidance',
      'Live metrics panel tracking occupancy rate, average hold duration, and turnover',
    ],
    technologySelection: [
      {
        tech: 'TypeScript',
        reason:
          'Strict discriminated union types (`type SlotState = "AVAILABLE" | "HELD" | "OCCUPIED"`) guarantee that invalid state transitions cannot compile.',
      },
      {
        tech: 'React & requestAnimationFrame / setInterval',
        reason:
          'High-precision timer management with predictable state updates.',
      },
    ],
    architecture: {
      overview:
        'A centralized state machine managing an array of slot objects with individual timers and status transitions.',
      layers: [
        {
          layer: 'Slot State Store',
          component: 'State Machine Reducer',
          role: 'Handles atomic actions: `HOLD_SLOT`, `CONFIRM_OCCUPANCY`, `RELEASE_SLOT`, `EXPIRE_HOLD`.',
        },
        {
          layer: 'Timer Engine',
          component: 'Clock Dispatcher',
          role: 'Monitors active hold countdowns and dispatches expiration events when hold periods end.',
        },
        {
          layer: 'Visualization Grid',
          component: 'Interactive React Canvas / Grid',
          role: 'Renders parking bays, status colors, remaining seconds, and action triggers.',
        },
      ],
    },
    databaseDesign: {
      description:
        'In-memory state schema representing parking slots and reservation sessions.',
      collections: [
        {
          name: 'parkingSlots',
          purpose: 'Represents physical parking spaces and their active status.',
          fields: [
            { name: 'id', type: 'String', description: 'Unique bay code (e.g., "A-01", "B-04")' },
            { name: 'zone', type: 'String', description: 'Zone tier ("Standard", "EV Charging", "Accessible")' },
            { name: 'status', type: 'Enum', description: '"AVAILABLE" | "HELD" | "OCCUPIED"' },
            { name: 'heldAt', type: 'Timestamp', description: 'Time reservation lock was placed' },
            { name: 'expiresAt', type: 'Timestamp', description: 'Time hold will automatically cancel' },
            { name: 'vehiclePlate', type: 'String', description: 'Simulated vehicle identifier' },
          ],
        },
      ],
    },
    frontendArchitecture: {
      summary:
        'Component grid with color-coded slots (Green: Available, Amber: Held with countdown, Slate: Occupied). Users can click slots to simulate reserving, occupying, or releasing them.',
      keyPatterns: [
        'Atomic Reducer Transitions: Prevents double-booking by verifying slot is AVAILABLE before setting to HELD.',
        'Visual Countdown Indicators: SVG circular progress bars displaying remaining hold seconds.',
      ],
    },
    backendArchitecture: {
      summary:
        'Simulated backend queue testing high-concurrency reservation attempts against the state engine.',
      keyPatterns: ['Optimistic locking pattern simulation.'],
    },
    apiDesign: [
      {
        method: 'POST',
        endpoint: '/api/slots/:id/hold',
        description: 'Attempts to acquire a temporary reservation hold on a slot.',
        auth: false,
      },
      {
        method: 'POST',
        endpoint: '/api/slots/:id/confirm',
        description: 'Transitions a held slot into occupied upon simulated payment.',
        auth: false,
      },
      {
        method: 'POST',
        endpoint: '/api/slots/:id/release',
        description: 'Releases an occupied slot back to available.',
        auth: false,
      },
    ],
    authAndSecurity: {
      approach: 'Idempotency and lock tokens preventing unauthorized release.',
      measures: ['Lock tokens: only the simulated user holding the lock can confirm occupancy.'],
    },
    implementationDecisions: [
      {
        title: 'Discriminated Unions for Slot State',
        rationale:
          'Guarantees that a slot in "AVAILABLE" status cannot have an `expiresAt` timestamp, and a slot in "HELD" status must have a valid expiration time.',
        alternativeConsidered:
          'Multiple loose boolean flags (`isHeld`, `isOccupied`), which frequently produce contradictory states (`isHeld: true, isOccupied: true`).',
      },
    ],
    challengesAndDebugging: [
      {
        issue: 'Timer Drift and Re-render Performance',
        symptom: 'Setting individual setInterval timers for 50 slots caused heavy CPU load and jerky animations.',
        investigation:
          'Dozens of independent timers were waking up JavaScript threads asynchronously and forcing multiple state updates per frame.',
        resolution:
          'Unified into a single centralized tick loop running once per second, calculating elapsed time against recorded epoch timestamps.',
      },
    ],
    performanceConsiderations: [
      'Single centralized tick loop instead of per-slot timers.',
      'Immutable state updates ensuring React only re-renders the specific slot whose state changed.',
    ],
    lessonsLearned: [
      'Handling concurrency and state timeouts requires clean mathematical models rather than ad-hoc flags.',
      'Simulations are one of the most effective ways to stress-test architectural decisions before committing to production infrastructure.',
    ],
    futureImprovements: [
      'Add simulated traffic surges to measure algorithmic throughput under peak loads.',
      'Implement dynamic surge pricing logic based on real-time occupancy percentages.',
    ],
  },
  'amdox-erp': amdoxErp,
}
