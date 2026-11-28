export type ProjectCategory =
  | 'AI & Automation'
  | 'Full-Stack Web'
  | 'Real-Time & P2P'
  | 'Spatial & 3D';

export interface ProjectTechStack {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  aiAndApis?: string[];
  deployment?: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  year: string;
  category: ProjectCategory;
  featured: boolean;
  accentColor: string;
  image: string;
  overview: string;
  purpose: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: ProjectTechStack;
  architectureHighlights: string[];
  githubUrl: string;
  liveUrl?: string;
  githubLabel: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'auditai',
    name: 'AuditAI',
    tagline: 'AI-Driven Spend Optimization Platform',
    year: '2026',
    category: 'AI & Automation',
    featured: true,
    accentColor: '#7c3aed',
    image: '/portfolio/auditai.png',
    overview:
      'AI-powered spend optimization platform that analyzes subscriptions like ChatGPT, Claude, Gemini, Cursor, and GitHub Copilot to identify unnecessary AI expenses and recommend cost-saving alternatives.',
    purpose:
      'Help teams and individuals audit recurring AI/SaaS subscriptions, track audit history, and share executive PDF reports.',
    problem:
      'Developers and teams accumulate overlapping AI and SaaS subscriptions without clear visibility into underused spend.',
    solution:
      'Integrates Gemini AI analysis with passwordless authentication, shareable audit URLs, and real-time PDF executive summaries.',
    keyFeatures: [
      'Led development of a full-stack spend optimization platform integrating Gemini AI to identify unnecessary AI subscriptions',
      'Implemented a secure passwordless authentication system and public shareable audit URLs for easy reporting',
      'Built a cost optimization engine with real-time PDF exports and audit history tracking',
    ],
    techStack: {
      frontend: ['React.js'],
      backend: ['Node.js', 'Express.js'],
      database: ['MongoDB'],
      aiAndApis: ['Gemini AI'],
    },
    architectureHighlights: [
      'Passwordless Auth & Shareable URLs',
      'Gemini AI Spend Analyzer',
      'Real-Time PDF Export Engine',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/AuditAi',
    liveUrl: 'https://audit-ai-nu.vercel.app',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'wacrm',
    name: 'WA-CRM Intelligence',
    tagline: 'AI-Powered Lead Intelligence for WhatsApp',
    year: '2026',
    category: 'AI & Automation',
    featured: true,
    accentColor: '#10b981',
    image: '/portfolio/wacrm.jpg',
    overview:
      'An AI-powered revenue intelligence platform and Chrome extension designed to organize WhatsApp leads, detect intent & sentiment, and automate CRM tracking.',
    purpose:
      'Capture WhatsApp Web sales conversations into a structured CRM pipeline with automated follow-up reminders.',
    problem:
      'Teams managing leads over WhatsApp Web lose track of buyer intent, conversation sentiment, and timely follow-ups.',
    solution:
      'Pairs a consent-first Manifest V3 Chrome extension with a centralized Node.js/Supabase CRM and AI sentiment & intent scoring.',
    keyFeatures: [
      'Built a consent-first Manifest V3 Chrome extension connecting active WhatsApp Web conversations with a centralized CRM dashboard',
      'Engineered an AI engine for sentiment analysis, hot-lead alerts, intent categorization, and automated follow-up reminders',
      'Earned a Top-10 finish among 65+ teams at the 36-hour Code With Bharat 3.0 national hackathon with Team Nexus Flow',
    ],
    techStack: {
      frontend: ['React.js', 'Tailwind CSS', 'Chrome Extension (MV3)'],
      backend: ['Node.js'],
      database: ['Supabase'],
      aiAndApis: ['AI/ML Sentiment & Intent'],
    },
    architectureHighlights: [
      'Manifest V3 WhatsApp Extension',
      'AI Sentiment & Hot-Lead Engine',
      'Supabase CRM Dashboard',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/wa-crm-intelligence',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'visionx-ai',
    name: 'VisionX-AI',
    tagline: 'Ambient Wearable AI Platform',
    year: '2026',
    category: 'Spatial & 3D',
    featured: true,
    accentColor: '#6366f1',
    image: '/portfolio/visionx.png',
    overview:
      'An ambient wearable AI platform that maps the world around you in real-time, engineered for spatial awareness and VisionOS-inspired interaction.',
    purpose:
      'Demonstrate real-time spatial mapping and environmental AI awareness through an interactive 3D web interface.',
    problem:
      'Conventional 2D dashboards do not convey real-time 3D environmental context for wearable AI systems.',
    solution:
      'Combines React and Three.js with AI environmental awareness tracking and a VisionOS-style spatial UI.',
    keyFeatures: [
      'Built a platform for an ambient wearable device focusing on real-time spatial mapping',
      'Engineered AI integration to provide seamless environmental awareness and independence',
      'Designed a sleek interface showcasing VisionOS capabilities and live tracking status',
    ],
    techStack: {
      frontend: ['React.js', 'Three.js', 'Tailwind CSS'],
      backend: ['Node.js'],
      aiAndApis: ['AI/ML'],
    },
    architectureHighlights: [
      'Three.js Spatial Mapping',
      'VisionOS-Inspired Glass UI',
      'Live Tracking Telemetry',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/VisionX-AI',
    liveUrl: 'https://vision-x-ai-pi.vercel.app/',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'eventsphere',
    name: 'EventSphere',
    tagline: 'Comprehensive Event Management Platform',
    year: '2026',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#4f46e5',
    image: '/portfolio/eventsphere.png',
    overview:
      'A comprehensive full-stack event management platform to discover, create, and manage events effortlessly with integrated ticketing.',
    purpose:
      'Provide organizers and attendees a single responsive system for event discovery, ticketing, and registration tracking.',
    problem:
      'Event organizers struggle with fragmented registration tools and lack unified organizer dashboards.',
    solution:
      'Delivers end-to-end event creation, ticketing, and organizer analytics built on the MERN stack.',
    keyFeatures: [
      'Built a fully responsive platform for discovering, creating, and managing large-scale events',
      'Implemented a complete ticketing system paired with a comprehensive organizer dashboard',
      'Ensured secure user authentication and an intuitive UI with Tailwind CSS',
    ],
    techStack: {
      frontend: ['React.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express.js'],
      database: ['MongoDB'],
    },
    architectureHighlights: [
      'Organizer Analytics Dashboard',
      'Integrated Ticketing Flow',
      'MERN Auth & Event API',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/EventSphere',
    liveUrl: 'https://event-sphere-gules.vercel.app/',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'rentwheels',
    name: 'RentWheels',
    tagline: 'Peer-to-Peer Vehicle Rental Platform',
    year: '2026',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#2563eb',
    image: '/portfolio/rentwheels.png',
    overview:
      'A peer-to-peer vehicle rental platform allowing users to rent vehicles from trusted owners or share their own cars to earn money.',
    purpose:
      'Connect vehicle owners and renters with role-based flows for vehicle listings and booking management.',
    problem:
      'Peer-to-peer car sharing requires clear separation of owner listings, renter discovery, and secure bookings.',
    solution:
      'Implements role-based authentication, listing management, and streamlined booking workflows on the MERN stack.',
    keyFeatures: [
      'Built a peer-to-peer vehicle rental platform connecting owners with renters seamlessly',
      'Implemented secure user authentication with dedicated flows for exploring vehicles and managing rentals',
      'Designed a responsive UI emphasizing clarity and user trust',
    ],
    techStack: {
      frontend: ['React.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Express.js'],
      database: ['MongoDB'],
    },
    architectureHighlights: [
      'Role-Based Auth Flows',
      'Vehicle Listing Catalog',
      'Booking Management API',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/RentWheels',
    liveUrl: 'https://rent-wheels-omega.vercel.app/',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'transferhub',
    name: 'TransferHub',
    tagline: 'Secure Peer-to-Peer File Sharing',
    year: '2026',
    category: 'Real-Time & P2P',
    featured: false,
    accentColor: '#0284c7',
    image: '/portfolio/transferhub.png',
    overview:
      'Fast, secure, browser-based peer-to-peer file sharing powered by WebRTC and QR pairing. No cables, no limits, no central server storage.',
    purpose:
      'Transfer files directly between mobile and desktop browsers over WebRTC DataChannels.',
    problem:
      'Cloud uploads introduce file-size limits, slower transfers, and unnecessary third-party storage.',
    solution:
      'Uses Socket.io signaling and WebRTC direct browser connections with instant QR pairing.',
    keyFeatures: [
      'Engineered a high-speed, secure peer-to-peer file transfer platform using WebRTC',
      'Supports instant QR pairing across mobile and desktop devices',
      'Direct browser-to-browser data transfers without central file servers',
    ],
    techStack: {
      frontend: ['React.js', 'Tailwind CSS'],
      backend: ['Node.js', 'Socket.io'],
      aiAndApis: ['WebRTC'],
    },
    architectureHighlights: [
      'QR Device Pairing',
      'Socket.io Signaling',
      'WebRTC Direct P2P Channel',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/TransferHub',
    liveUrl: 'https://transfer-hub-cyan.vercel.app/',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'wanderstay',
    name: 'WanderStay',
    tagline: 'Full-Stack Travel Accommodation Platform',
    year: '2025',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#0d9488',
    image: '/portfolio/wanderstay.png',
    overview:
      'Full-stack travel accommodation platform inspired by Airbnb with property listings, bookings, reviews, JWT auth, and Dockerized deployment.',
    purpose:
      'Deliver a scalable stays marketplace with role-based access control and automated CI/CD.',
    problem:
      'Booking platforms require reliable authorization boundaries, review state, and consistent deployment.',
    solution:
      'Built a containerized MERN client-server architecture with JWT auth, RBAC, and GitHub Actions CI/CD.',
    keyFeatures: [
      'Built a comprehensive travel accommodation platform with property listing and booking features',
      'Designed a client-server architecture utilizing Docker containerization for reliable deployment',
      'Implemented JWT authentication, role-based access control, and GitHub Actions CI/CD pipelines',
    ],
    techStack: {
      frontend: ['React.js'],
      backend: ['Node.js', 'Express.js', 'JWT'],
      database: ['MongoDB'],
      deployment: ['Docker', 'GitHub Actions'],
    },
    architectureHighlights: [
      'JWT & RBAC Authorization',
      'Listings, Bookings & Reviews',
      'Docker + GitHub Actions CI/CD',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/WanderStay',
    liveUrl: 'https://wanderstay-ot8f.onrender.com/',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'zerodha-clone',
    name: 'Zerodha Clone',
    tagline: 'Full-Stack Stock Trading Platform',
    year: '2025',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#ea580c',
    image: '/portfolio/zerodha.jpeg',
    overview:
      'Full-stack stock trading simulation platform inspired by Zerodha for portfolio management, market tracking, and buy/sell order simulation.',
    purpose:
      'Simulate equity holdings, buy/sell execution, and live-style market charting in a full-stack dashboard.',
    problem:
      'Learning trading mechanics and portfolio tracking requires realistic order flows without real capital risk.',
    solution:
      'Integrates interactive Chart.js visualizations with Express/MongoDB holdings and order simulation.',
    keyFeatures: [
      'Developed a full-stack trading simulation platform for portfolio management and market tracking',
      'Engineered an interactive dashboard for simulating buy/sell orders and monitoring holdings',
      'Integrated dynamic, interactive charts using Chart.js to visualize stock movements',
    ],
    techStack: {
      frontend: ['React.js', 'Chart.js'],
      backend: ['Node.js', 'Express.js'],
      database: ['MongoDB'],
    },
    architectureHighlights: [
      'Simulated Order Execution',
      'Chart.js Market Analytics',
      'Portfolio Holdings Persistence',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/Zerodha-Clone',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'edulife',
    name: 'EduLife',
    tagline: 'AI-Powered Voice Assistant',
    year: '2025',
    category: 'AI & Automation',
    featured: false,
    accentColor: '#d97706',
    image: '/portfolio/edulife.png',
    overview:
      'AI-powered voice assistant designed for students to improve productivity, automate routine tasks, and support health & well-being.',
    purpose:
      'Combine Python speech recognition, NLP, and a 3D Spline web interface into a unified student assistant.',
    problem:
      'Students switch across disparate tools for routine searches, media, and well-being tracking.',
    solution:
      'Processes natural-language voice commands in Python and executes automated actions alongside documented research findings.',
    keyFeatures: [
      'Designed and developed an AI voice assistant tailored to automate academic tasks for students',
      'Integrated Natural Language Processing (NLP) and speech recognition for complex voice commands',
      'Documented and published research findings on the assistant’s architecture and efficiency',
    ],
    techStack: {
      frontend: ['HTML', 'CSS', 'JavaScript', 'Spline 3D'],
      backend: ['Python'],
      aiAndApis: ['Speech Recognition', 'NLP'],
    },
    architectureHighlights: [
      'Speech Recognition Capture',
      'NLP Intent Extraction',
      'Automated Task & Health Tools',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/EDULIFE-ai-voice-assistant',
    githubLabel: 'GitHub Repository',
  },
  {
    id: 'dreamnest-ai',
    name: 'DreamNest AI',
    tagline: 'AI Architectural Layout & 3D Home Visualization',
    year: '2026',
    category: 'Spatial & 3D',
    featured: false,
    accentColor: '#0284c7',
    image: '/portfolio/dreamnest.png',
    overview:
      'AI-driven home design platform that generates smart layouts, 2D floor plans, immersive 3D visualizations, and personalized design recommendations.',
    purpose:
      'Empower users to explore architectural layouts and 3D room visualizations interactively with AI guidance.',
    problem:
      'Early-stage home layout ideation normally requires specialized CAD tools before visualizing 3D spaces.',
    solution:
      'Generates structured 2D floor plans and interactive 3D visualizations with TypeScript and AI recommendations.',
    keyFeatures: [
      'Smart layout and 2D floor plan generation tailored to user requirements',
      'Immersive 3D visualizations for inspecting spatial proportions',
      'Personalized interior and architectural design recommendations',
    ],
    techStack: {
      frontend: ['TypeScript', 'React', '3D Visualization'],
      aiAndApis: ['AI Design Recommendations'],
    },
    architectureHighlights: [
      '2D Floor Plan Generator',
      'Interactive 3D Space Viewer',
      'AI Recommendation Engine',
    ],
    githubUrl: 'https://github.com/Amansharmacs1/DreamNest-AI',
    liveUrl: 'https://nivasaai.online',
    githubLabel: 'GitHub Repository',
  },
];
