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
  category: ProjectCategory;
  featured: boolean;
  accentColor: string;
  overview: string;
  purpose: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: ProjectTechStack;
  architectureHighlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  portfolioUrl?: string;
  githubLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'auditai',
    name: 'AuditAI',
    tagline: 'AI-Powered SaaS Spend Optimization & Auditing Platform',
    category: 'AI & Automation',
    featured: true,
    accentColor: '#7c3aed',
    overview:
      'An AI-driven SaaS auditing and spend optimization platform built with the MERN stack and Google Gemini AI to analyze recurring software and AI tool subscriptions.',
    purpose:
      'Help teams and individuals audit subscription spend, uncover redundant tools, and export actionable executive reports.',
    problem:
      'Organizations and developers accumulate overlapping SaaS and AI subscriptions without clear visibility into redundant costs or renewal waste.',
    solution:
      'Combines structured subscription tracking with Gemini AI analysis to evaluate tool usage, surface consolidation alternatives, and generate instant PDF executive summaries.',
    keyFeatures: [
      'AI-assisted subscription and compliance auditing powered by Google Gemini AI',
      'Automated identification of redundant expenses and cost-saving recommendations',
      'Audit history tracking and structured dashboard analytics',
      'Real-time PDF executive summary export for stakeholders',
    ],
    techStack: {
      frontend: ['React', 'Tailwind CSS'],
      backend: ['Node.js', 'Express.js', 'REST APIs'],
      database: ['MongoDB'],
      aiAndApis: ['Google Gemini AI'],
    },
    architectureHighlights: [
      'MERN REST API layer',
      'Gemini AI Analysis Pipeline',
      'Automated PDF Report Generator',
    ],
    githubUrl: 'https://github.com/amansharmacs1/AuditAi',
    githubLabel: 'GitHub Repository',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'visionx-ai',
    name: 'VisionX-AI',
    tagline: 'Ambient Wearable AI & Spatial Interface Concept',
    category: 'Spatial & 3D',
    featured: true,
    accentColor: '#6366f1',
    overview:
      'A futuristic ambient wearable AI platform exploring real-time spatial mapping, environmental awareness, and a VisionOS-inspired interactive 3D interface.',
    purpose:
      'Demonstrate spatial UI ergonomics and ambient AI interaction patterns directly in the browser.',
    problem:
      'Traditional flat 2D interfaces struggle to convey spatial context and ambient awareness for next-generation wearable computing.',
    solution:
      'Pairs React with Three.js spatial rendering to deliver depth-layered floating panels and environmental context visualization.',
    keyFeatures: [
      'VisionOS-inspired translucent spatial UI panels',
      'Real-time 3D spatial mapping visualization via Three.js',
      'Ambient environmental awareness interaction model',
      'Responsive component-driven frontend architecture',
    ],
    techStack: {
      frontend: ['React', 'Three.js', 'Tailwind CSS'],
      aiAndApis: ['Spatial Awareness UI Concepts'],
    },
    architectureHighlights: [
      'Three.js 3D Viewport',
      'Spatial Glass Panel System',
      'Ambient Context Layer',
    ],
    githubUrl: 'https://github.com/amansharmacs1',
    githubLabel: 'GitHub Profile',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'eventsphere',
    name: 'EventSphere',
    tagline: 'Responsive Event Discovery, Management & Ticketing Platform',
    category: 'Full-Stack Web',
    featured: true,
    accentColor: '#4f46e5',
    overview:
      'A comprehensive full-stack event discovery and management platform enabling organizers to create large-scale events and manage end-to-end ticketing workflows.',
    purpose:
      'Streamline event publishing, attendee discovery, and ticketing operations in one unified web application.',
    problem:
      'Campus and community event organizers often juggle disconnected forms, spreadsheets, and manual ticket tracking.',
    solution:
      'Provides dedicated organizer dashboards, integrated ticketing, and responsive discovery views backed by the MERN stack and AWS infrastructure.',
    keyFeatures: [
      'End-to-end event creation, scheduling, and capacity management',
      'Integrated attendee ticketing and booking workflow',
      'Organizer dashboards for monitoring registrations',
      'Responsive discovery interface across desktop and mobile',
    ],
    techStack: {
      frontend: ['React', 'Tailwind CSS'],
      backend: ['Node.js', 'Express.js', 'REST APIs'],
      database: ['MongoDB'],
      deployment: ['AWS'],
    },
    architectureHighlights: [
      'Organizer & Attendee Portals',
      'Ticketing State Engine',
      'AWS Cloud Hosting',
    ],
    githubUrl: 'https://github.com/amansharmacs1',
    githubLabel: 'GitHub Profile',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'wanderstay',
    name: 'WanderStay',
    tagline: 'Full-Stack Travel & Accommodation Booking Platform',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#0d9488',
    overview:
      'A full-stack travel and accommodation booking platform inspired by Airbnb, featuring property listings, booking workflows, reviews, and containerized deployment.',
    purpose:
      'Deliver a production-style property marketplace with secure authentication and role-based access control.',
    problem:
      'Travelers and hosts need reliable listing discovery, protected booking state, and clear host/guest permission boundaries.',
    solution:
      'Implements JWT authentication, role-based access control (RBAC), full CRUD listing management, Docker containerization, and CI/CD pipelines.',
    keyFeatures: [
      'Property listing discovery, search, and detailed stay pages',
      'JWT-based authentication with role-based access control',
      'Booking management and user review system',
      'Dockerized services with CI/CD automation',
    ],
    techStack: {
      frontend: ['React', 'HTML', 'CSS', 'Bootstrap'],
      backend: ['Node.js', 'Express.js', 'JWT'],
      database: ['MongoDB'],
      deployment: ['Docker', 'CI/CD'],
    },
    architectureHighlights: [
      'JWT + RBAC Middleware',
      'MERN Listings & Reviews API',
      'Docker Containerized Build',
    ],
    githubUrl: 'https://github.com/amansharmacs1',
    githubLabel: 'GitHub Profile',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'rentwheels',
    name: 'RentWheels',
    tagline: 'Peer-to-Peer Vehicle Rental Marketplace',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#2563eb',
    overview:
      'A peer-to-peer vehicle rental platform built on the MERN stack that connects vehicle owners with verified renters through structured booking flows.',
    purpose:
      'Enable vehicle owners to list available cars and renters to discover and reserve vehicles securely.',
    problem:
      'Independent vehicle owners and short-term renters lack a lightweight, transparent peer-to-peer booking workflow.',
    solution:
      'Delivers separate owner listing and renter reservation workflows backed by RESTful Express APIs and MongoDB persistence.',
    keyFeatures: [
      'Vehicle listing creation and availability management for owners',
      'Authenticated renter discovery and booking workflows',
      'Responsive fleet browsing UI with Tailwind CSS',
      'RESTful backend architecture with MongoDB',
    ],
    techStack: {
      frontend: ['React', 'Tailwind CSS'],
      backend: ['Node.js', 'Express.js', 'REST APIs'],
      database: ['MongoDB'],
    },
    architectureHighlights: [
      'Owner & Renter Workflows',
      'Booking Validation API',
      'MongoDB Fleet Catalog',
    ],
    githubUrl: 'https://github.com/amansharmacs1',
    githubLabel: 'GitHub Profile',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'transferhub',
    name: 'TransferHub',
    tagline: 'Direct Peer-to-Peer File Sharing via WebRTC',
    category: 'Real-Time & P2P',
    featured: false,
    accentColor: '#0284c7',
    overview:
      'A high-speed, browser-to-browser peer-to-peer file-sharing platform using WebRTC and Socket.io so files transfer directly without central server storage.',
    purpose:
      'Provide fast, private file exchange between devices directly over WebRTC data channels.',
    problem:
      'Uploading files to third-party cloud storage adds latency, size restrictions, and unnecessary server persistence.',
    solution:
      'Uses Socket.io for lightweight peer signaling and WebRTC DataChannels for direct encrypted browser-to-browser streaming.',
    keyFeatures: [
      'Direct peer-to-peer browser file transfers via WebRTC',
      'Real-time room signaling powered by Socket.io',
      'Zero central file persistence for improved privacy',
      'Clean progress feedback during active transfers',
    ],
    techStack: {
      frontend: ['React', 'Tailwind CSS'],
      backend: ['Node.js', 'Socket.io'],
      aiAndApis: ['WebRTC DataChannels'],
    },
    architectureHighlights: [
      'Socket.io Signaling Server',
      'WebRTC P2P Mesh Channel',
      'Direct Chunk Streaming',
    ],
    githubUrl: 'https://github.com/amansharmacs1',
    githubLabel: 'GitHub Profile',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'zerodha-clone',
    name: 'Zerodha Clone',
    tagline: 'Full-Stack Stock Trading Simulation & Portfolio Dashboard',
    category: 'Full-Stack Web',
    featured: false,
    accentColor: '#ea580c',
    overview:
      'A full-stack stock trading simulation platform featuring interactive portfolio dashboards, buy/sell order simulation, and dynamic visualizations with Chart.js.',
    purpose:
      'Model real-world equity dashboard ergonomics, holdings tracking, and order execution flows.',
    problem:
      'Beginners exploring market mechanics need an intuitive interface to practice order flows and portfolio tracking without financial risk.',
    solution:
      'Combines simulated buy/sell order execution, holdings state management, and live-style data charts powered by Chart.js and MERN.',
    keyFeatures: [
      'Interactive portfolio holdings and watchlist dashboards',
      'Simulated buy/sell order placement and tracking',
      'Dynamic equity and trend visualizations using Chart.js',
      'Full-stack persistence for simulated positions',
    ],
    techStack: {
      frontend: ['React', 'Chart.js', 'CSS', 'Bootstrap'],
      backend: ['Node.js', 'Express.js'],
      database: ['MongoDB'],
    },
    architectureHighlights: [
      'Order Simulation Engine',
      'Chart.js Analytics Views',
      'Holdings & Watchlist API',
    ],
    githubUrl: 'https://github.com/amansharmacs1',
    githubLabel: 'GitHub Profile',
    portfolioUrl: 'https://amansharma.space',
  },
  {
    id: 'edulife',
    name: 'EDULIFE',
    tagline: 'AI-Powered Voice & Productivity Assistant with 3D Interface',
    category: 'AI & Automation',
    featured: false,
    accentColor: '#d97706',
    overview:
      'An AI-powered voice and chatbot-driven student productivity assistant combining Python Speech Recognition, NLP, and a 3D Spline web interface.',
    purpose:
      'Empower students to automate everyday digital routines and hands-free study workflows.',
    problem:
      'Students frequently switch across multiple tools for searches, media controls, and messaging during study sessions.',
    solution:
      'Integrates voice command recognition and natural language processing in Python with an interactive 3D front-end to trigger routine desktop and web actions.',
    keyFeatures: [
      'Hands-free voice command processing with Python Speech Recognition',
      'Dual voice and chatbot interaction mode',
      'Automated actions for web searches, YouTube, Spotify, WhatsApp, and camera',
      'Interactive 3D assistant interface built with Spline, HTML, CSS, and JavaScript',
    ],
    techStack: {
      frontend: ['HTML', 'CSS', 'JavaScript', 'Spline 3D'],
      backend: ['Python'],
      aiAndApis: ['Speech Recognition', 'NLP'],
    },
    architectureHighlights: [
      'Python Voice & NLP Pipeline',
      'Task Automation Dispatcher',
      'Spline 3D Assistant UI',
    ],
    githubUrl: 'https://github.com/amansharmacs1/EDULIFE-ai-voice-assistant',
    githubLabel: 'GitHub Repository',
    portfolioUrl: 'https://amansharma.space',
  },
];
