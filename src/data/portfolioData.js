/**
 * CENTRALIZED PORTFOLIO DATA — PRAJAPATI JAINIL
 * ---------------------------------------------------------------------------
 * Single source of truth for all portfolio sections and editable placeholders.
 * Replace bracketed placeholders (e.g. [ADD YOUR EMAIL]) whenever ready.
 * Add new project objects to PROJECTS to scale the showcase without redesigning.
 */

export const SITE_META = {
  badgeText: 'PORTFOLIO · 2026',
  footerNote:
    'Built for internship applications · Diploma in Information Technology, RC Technical Institute (GTU).',
  resumePdfPath: '/Prajapati_Jainil_Resume.pdf',
  resumePdfFileName: 'Prajapati_Jainil_Resume.pdf',
  resumeDocxPath: '/Prajapati_Jainil_Resume.docx',
  resumeDocxFileName: 'Prajapati_Jainil_Resume.docx',
};

export const PROFILE = {
  initials: 'JP',
  fullName: 'Prajapati Jainil',
  firstName: 'Jainil',
  roleTitle: '6th Semester Diploma IT Student',
  institute: 'RC Technical Institute',
  university: 'Gujarat Technological University (GTU)',
  aspiration: 'Aspiring AI / Software Engineer',
  headline: 'Building my skills, exploring technology, and turning ideas into practical solutions.',
  shortBio:
    'I am a 6th-semester Diploma IT student at RC Technical Institute, interested in Artificial Intelligence and Software Development. I enjoy exploring new technologies, learning programming, and working on practical projects involving IoT, application development, and web technologies. Currently seeking an internship to gain real-world experience and learn from experienced developers.',
  availabilityBadge: 'Open to Internship · 2027',
  availabilityDetail: 'Preferred Mode: Remote / On-site / Hybrid (2027)',
  location: 'Ahmedabad, Gujarat',
  semester: '6th Semester',
  degreeShort: 'Diploma in IT',
  statusCode: 'DIPLOMA_IT // SEM_06 · GTU',
  // Replace with your real public email (leave as placeholder until you're ready to publish)
  email: 'jkprajapati2302@gmail.com',
  emailIsPlaceholder: false,
  phone: '', // Intentionally blank — keep private or add directly to your local resume
  socials: {
    github: 'https://github.com/Jainil2302',
    linkedin: 'https://www.linkedin.com/in/jainil-prajapati-b2a82538a/',
  },
};

export const NAV_LINKS = [
  { id: 'about', number: '01', label: 'About' },
  { id: 'projects', number: '02', label: 'Projects' },
  { id: 'experience', number: '03', label: 'Experience' },
  { id: 'education', number: '04', label: 'Education' },
  { id: 'contact', number: '05', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a Diploma Information Technology student at RC Technical Institute (affiliated with GTU) with an interest in AI and Software Engineering.',
    'I am currently improving my programming and development skills while exploring different technologies through practical projects. I enjoy learning through experimentation, using AI-assisted development tools, and understanding how applications work.',
    'My current goal is to secure an internship, gain real-world development experience, and continue growing as a software developer.',
  ],
  quickStats: [
    { label: 'Current Stage', value: '6th Sem', hint: 'Diploma IT · GTU' },
    { label: 'Completed Builds', value: '03', hint: 'Web Projects' },
    { label: 'Active Build', value: '01', hint: 'NexBand IoT' },
    { label: 'Internship Goal', value: '2027', hint: 'Remote / Hybrid' },
  ],
  // Honest skill levels — never represent beginner knowledge as advanced
  skillGroups: [
    {
      category: 'Programming Languages',
      items: [
        { name: 'Python', level: 'Beginner' },
        { name: 'JavaScript', level: 'Beginner' },
        { name: 'HTML', level: 'Basic' },
        { name: 'CSS', level: 'Basic' },
      ],
    },
    {
      category: 'App & Backend',
      items: [
        { name: 'Flutter', level: 'Project experience' },
        { name: 'Supabase', level: 'Project experience' },
      ],
    },
    {
      category: 'Tools & Workflow',
      items: [
        { name: 'VS Code', level: null },
        { name: 'GitHub', level: 'Learning' },
        { name: 'Figma', level: null },
        { name: 'Arduino IDE', level: null },
        { name: 'Antigravity', level: null },
        { name: 'ChatGPT & AI tools', level: null },
      ],
    },
    {
      category: 'Areas of Interest',
      items: [
        { name: 'Artificial Intelligence', level: null },
        { name: 'Software Development', level: null },
        { name: 'Web Development', level: null },
        { name: 'Internet of Things (IoT)', level: null },
      ],
    },
  ],
};

export const PROJECT_FILTERS = ['All', 'Completed', 'In Progress'];

/**
 * To add Project 5+ in the future, append a new object matching this shape.
 * Use imageKey: null for projects without a thumbnail image yet.
 */
export const PROJECTS = [
  {
    id: 'traveller',
    featured: true,
    number: '01',
    title: 'Traveller',
    subtitle: 'TripCraft 2.0 — India Travel Planning Platform',
    category: 'Web Development',
    status: 'Completed',
    year: 'Web App',
    description:
      'An all-in-one India travel-planning SPA combining 8 curated destination guides, a 32-city directory, and live Geoapify autocomplete with interactive Leaflet maps, day-wise itinerary building, and 5-category budget tracking.',
    highlights: [
      'Explore 8 curated Indian guides, 32-city India directory, and live Geoapify India autocomplete.',
      'Interactive Leaflet maps with Geoapify/OSM tiles, nearby hotels, restaurants, hospitals (112/108/100/101), transport & Google Maps directions.',
      'Full day-wise itinerary builder, 5-category INR budget planner (Stay, Food, Transport, Activities, Additional), and dedicated Wishlist / My Trips.',
      'Performance-optimized with 320ms debouncing, AbortController cancellation, 15-minute two-tier caching, and LocalStorage persistence.',
    ],
    facts: [
      { label: 'Status', value: 'Completed' },
      { label: 'Maps & API', value: 'Leaflet + Geoapify' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    tech: [
      'React 19',
      'React Router 7',
      'Tailwind CSS v4',
      'Vite 6',
      'Leaflet',
      'Geoapify API',
      'OpenStreetMap',
      'LocalStorage',
      'Vercel',
    ],
    imageKey: 'traveller',
    imageCaption: 'Concept visual — replace with actual screenshot anytime',
    githubUrl: 'https://github.com/Jainil2302/tripcraft',
    demoUrl: 'https://tripcraft-kohl.vercel.app',
    architecture: [
      'Presentation Layer: React 19, Tailwind CSS v4, Lucide React, and responsive 6-page SPA navigation via React Router 7.',
      'Location & Map Layer: Geoapify Geocoding & Places v2 APIs paired with interactive Leaflet maps and OpenStreetMap tile fallback.',
      'Service & Resilience Layer: Dedicated geoapify.js service with 320ms debounce, AbortController, and 15-min memory/session caching.',
      'Persistence & Hosting: Client-side LocalStorage with automatic v1-to-v2 trip schema migration, hosted on Vercel Edge CDN.',
    ],
  },
  {
    id: 'kitchenmate',
    featured: true,
    number: '02',
    title: 'KitchenMate',
    subtitle: 'Smart Vegetarian Recipe Discovery Platform',
    category: 'Web Development',
    status: 'Completed',
    year: 'Web App',
    description:
      'A zero-cost, responsive vegetarian recipe discovery SPA combining 27 curated dishes with live TheMealDB API results, local pantry ingredient matching, weekly meal planning, and full English / Hindi / Gujarati localization.',
    highlights: [
      'Unified catalog merging 27 curated veg dishes with live TheMealDB API results filtered strictly for vegetarian meals.',
      'Local JavaScript ingredient-matching engine with pantry shortcuts, 420ms debounced search, and multi-axis region/meal filters.',
      'Multilingual UI supporting English, Hindi, and Gujarati (222 translation keys each) with Devanagari & Gujarati fonts.',
      'Weekly meal planner, favourite recipes, cookbook, Kids Corner, and printable shopping list stored in browser LocalStorage.',
    ],
    facts: [
      { label: 'Status', value: 'Completed' },
      { label: 'Languages', value: 'EN · HI · GU' },
      { label: 'API', value: 'TheMealDB' },
    ],
    tech: [
      'React 18',
      'React Router 6',
      'Tailwind CSS v4',
      'Vite 6',
      'TheMealDB API',
      'i18n (EN/HI/GU)',
      'LocalStorage',
      'Vercel',
    ],
    imageKey: 'kitchenmate',
    imageCaption: 'Concept visual — replace with actual screenshot anytime',
    githubUrl: 'https://github.com/Jainil2302/kitchenmate',
    demoUrl: 'https://kitchenmate-five-lemon.vercel.app',
    architecture: [
      'Presentation Layer: 9 React Router 6 SPA routes built with Tailwind CSS v4 @theme tokens and Fraunces + Plus Jakarta Sans typography.',
      'State & i18n Layer: React Context providers managing recipes, favourites, pantry, planner, shopping list, and EN/HI/GU dictionaries.',
      'Domain & Service Layer: Strict vegetarian filter, local ingredientMatcher.js, recipeService.js with inflight dedup & caching.',
      'Offline & Free Hosting: 7 LocalStorage keys with graceful offline fallback to curated recipes; deployed on Vercel.',
    ],
  },
  {
    id: 'animeverse',
    featured: true,
    number: '03',
    title: 'AnimeVerse',
    subtitle: 'AnimeVerse 2.0 — AI-Enhanced Anime Discovery Platform',
    category: 'Web Development',
    status: 'Completed',
    year: 'Web App',
    description:
      'An AI-enhanced, dual-API anime discovery SPA rebuilt in React 19 and TypeScript featuring AniList GraphQL primary queries with automatic Jikan v4 failover, a live weekly simulcast airing schedule, and a built-in AI Anime Guide.',
    highlights: [
      'Dual-API resilience: batched keyless AniList GraphQL primary queries with automatic Jikan REST v4 fallback and 2-tier TTL caching (5–60 min).',
      'Live Monday–Sunday simulcast airing schedule (/schedule) with local timezone conversion and real-time episode countdowns.',
      'Hero carousel, global Ctrl+K search modal, Top Rated podium, 18 genre cards, JP voice-actor casts, and embedded YouTube trailers.',
      '5-tab status-tracked watchlist with episode progress controls, JSON Export/Import backup, dark/light theme, and interactive AI Anime Guide.',
    ],
    facts: [
      { label: 'Status', value: 'Completed' },
      { label: 'Primary API', value: 'AniList GraphQL' },
      { label: 'Fallback', value: 'Jikan v4' },
    ],
    tech: [
      'React 19',
      'TypeScript 5.8',
      'Tailwind CSS v4',
      'Vite 6',
      'React Router 7',
      'AniList GraphQL',
      'Jikan API v4',
      'LocalStorage',
      'Vercel',
    ],
    imageKey: 'animeverse',
    imageCaption: 'Concept visual — replace with actual screenshot anytime',
    githubUrl: 'https://github.com/Jainil2302/animeverse',
    demoUrl: 'https://animeverse-lime.vercel.app',
    architecture: [
      'Frontend Stack: React 19, TypeScript 5.8, Vite 6.4, Tailwind CSS v4, and React Router 7 across 9 client-side routes.',
      'Dual-API Data Pipeline: Cache-first animeApi.ts (in-memory Map + LocalStorage TTL) querying AniList GraphQL with Jikan v4 failover.',
      'AI Guide Module: Code-first intent engine (aiAssistant.ts + AiChatbot.tsx) returning clickable AniList cards with AI disclosure banner.',
      'Persistence & Build: LocalStorage watchlist/favorites with JSON backup export/import; code-split Vercel-ready production bundle.',
    ],
  },
  {
    id: 'nexband',
    featured: true,
    number: '04',
    title: 'NexBand',
    subtitle: 'IoT-Based Smart Safety Bracelet',
    category: 'IoT · Academic Minor Project',
    status: 'In Progress',
    year: 'Ongoing',
    description:
      'An IoT-based wearable safety bracelet (4-member academic minor project) aimed at helping people stay connected with guardians during emergency situations through a phone-independent alert device.',
    highlightsHeader: 'Planned Features (In Progress — Not Yet Completed)',
    highlights: [
      'Planned: SOS emergency alert trigger for rapid guardian notification.',
      'Planned: GPS/GNSS-based location tracking with 4G connectivity.',
      'Planned: Guardian monitoring dashboard paired via Flutter and Supabase.',
      'Planned: ST7789 touchscreen interface with safe, warning, and emergency status indicators.',
    ],
    facts: [
      { label: 'Status', value: 'In Progress' },
      { label: 'Project Type', value: 'Minor Project' },
      { label: 'Team Size', value: '4 Members' },
    ],
    tech: [
      'ESP32-C3',
      'SIMCom 4G + GNSS',
      'Flutter',
      'Supabase',
      'ST7789 Display',
      'Li-Po Battery',
    ],
    techNote:
      'Academic minor project currently in progress. Features listed above are planned objectives and are not claimed as completed or field-tested.',
    imageKey: 'nexband',
    imageCaption: 'Concept visual — hardware prototype in progress',
    githubUrl: null,
    githubNote: 'Repository not available yet',
    demoUrl: null,
    demoNote: 'Coming Soon',
    architecture: [
      'Planned Hardware Node: ESP32-C3 microcontroller with ST7789 touchscreen display and Li-Po battery.',
      'Planned Connectivity: SIMCom 4G + GNSS module for phone-independent alerts and location data.',
      'Planned Backend: Supabase planned for data relay and guardian status storage.',
      'Planned Companion App: Flutter guardian monitoring dashboard (under planning/development).',
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'exp-ibm',
    period: '15 June – 30 June (2 Weeks)',
    type: 'Training / Internship Program',
    role: 'AI Fundamentals Trainee',
    organization: 'IBM SkillsBuild — Bharat Cares',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Completed a two-week foundational training program introducing core concepts and real-world use cases of Artificial Intelligence.',
    achievements: [
      'Learned foundational concepts of Artificial Intelligence.',
      'Explored basic AI applications and their practical use cases.',
      'Developed an initial understanding of modern AI technologies.',
    ],
    tags: ['AI Fundamentals', 'IBM SkillsBuild', '2-Week Training'],
  },
  {
    id: 'exp-nexband',
    period: 'Ongoing · Academic Minor Project',
    type: 'Academic Team Project',
    role: 'Team Member — NexBand IoT Project',
    organization: 'RC Technical Institute (4-Member Team)',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Collaborating in a four-member student team to plan and develop an IoT-based wearable safety bracelet.',
    achievements: [
      'Participating in a four-member academic minor project team.',
      'Exploring IoT hardware components including ESP32-C3, SIMCom 4G + GNSS, and ST7789 display.',
      'Working on the planned wearable safety system architecture with Flutter and Supabase.',
    ],
    tags: ['IoT', 'ESP32-C3', 'Flutter', 'Supabase', 'Teamwork'],
  },
  {
    id: 'exp-animeverse',
    period: 'Self-Initiated Project',
    type: 'Practical Project Experience',
    role: 'Personal Web Development Project — AnimeVerse',
    organization: 'Independent Learning',
    location: 'Remote',
    summary:
      'Rebuilding and refining an anime discovery web platform to strengthen frontend and API integration skills.',
    achievements: [
      'Rebuilding an anime discovery website with browsing, live schedule, search, and recommendations.',
      'Exploring dual-API integration (AniList GraphQL & Jikan v4) and modern TypeScript frontend development.',
      'Learning effective workflows using AI-assisted development tools.',
    ],
    tags: ['React', 'TypeScript', 'AniList GraphQL', 'Jikan API', 'AI Tools'],
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'edu-diploma',
    period: '2024 — 2027 (Expected)',
    status: 'Currently in 6th Semester',
    degree: 'Diploma in Information Technology',
    institution: 'RC Technical Institute',
    affiliation: 'Gujarat Technological University (GTU)',
    location: 'Ahmedabad, Gujarat',
    description:
      'Pursuing a Diploma in Information Technology with a growing focus on Artificial Intelligence, Software Development, Web Development, and Internet of Things (IoT) through academic coursework and practical projects.',
    focusAreas: [
      'Artificial Intelligence',
      'Software Development',
      'Web Development',
      'Internet of Things (IoT)',
      'Application Development (Flutter)',
      'Cloud Backend Basics (Supabase)',
    ],
  },
];

export const CONTACT_CONTENT = {
  heading: "Let's Connect & Build Together.",
  subheading:
    'I am a 6th-semester Diploma IT student open to internship opportunities (2027 · Remote / On-site / Hybrid) where I can learn from experienced developers and contribute through practical work.',
  availabilityNote: 'UI form only — use the direct email, LinkedIn, or GitHub links to reach out.',
  interests: [
    'AI / Software Internships (2027)',
    'Web Development Learning Roles',
    'Flutter & Supabase Projects',
    'IoT Student Collaborations',
  ],
};
