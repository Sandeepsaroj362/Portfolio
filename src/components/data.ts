export const PHRASES = [
  "Building scalable backend systems",
  "Designing seamless user experiences",
  "Deploying production-ready applications",
  "Integrating AI & NLP into the web",
];

export const AVATAR_VIEWS = [
  { emoji: "👨‍💻", label: "Full Stack Dev",  color: "#00ffa3" },
  { emoji: "⚡",   label: "React Expert",    color: "#38bdf8" },
  { emoji: "🧠",   label: "AI Integration",  color: "#a78bfa" },
  { emoji: "🔧",   label: "Backend Arch.",   color: "#fb923c" },
  { emoji: "🚀",   label: "Deploy Ready",    color: "#00ffa3" },
  { emoji: "🎯",   label: "Problem Solver",  color: "#f472b6" },
];

export const SKILLS_DATA = [
  {
    cat: "Frontend", c1: "#00ffa3", c2: "#00e5ff",
    items: [{ n: "React.js", p: 90 }, { n: "Next.js 14", p: 85 }, { n: "TypeScript", p: 80 }, { n: "Tailwind CSS", p: 88 }],
  },
  {
    cat: "Backend", c1: "#38bdf8", c2: "#818cf8",
    items: [{ n: "Node.js", p: 88 }, { n: "Express.js", p: 85 }, { n: "REST APIs", p: 92 }, { n: "JWT Auth", p: 83 }],
  },
  {
    cat: "Databases", c1: "#f472b6", c2: "#fb923c",
    items: [{ n: "MongoDB", p: 86 }, { n: "MySQL", p: 78 }, { n: "Pinecone Vector", p: 74 }],
  },
  {
    cat: "Languages", c1: "#fb923c", c2: "#fbbf24",
    items: [{ n: "JavaScript ES6+", p: 93 }, { n: "TypeScript", p: 80 }, { n: "Python", p: 78 }, { n: "C++", p: 70 }],
  },
  {
    cat: "Tools", c1: "#a78bfa", c2: "#f472b6",
    items: [{ n: "Git & GitHub", p: 90 }, { n: "Postman", p: 85 }, { n: "Agile / Scrum", p: 80 }, { n: "Vercel", p: 84 }],
  },
];

export const PROJECTS_DATA = [
  {
    id: "proshop",
    num: "01",
    title: "Proshop – E-Commerce Platform",
    type: "MERN · Full Stack",
    accent: "#00ffa3",
    desc: "Production-grade full-stack e-commerce with JWT auth, admin dashboard, real-time inventory, Stripe & PayPal payments.",
    tags: [
      { n: "React", c: "#00ffa3" }, { n: "Node.js", c: "#38bdf8" }, { n: "MongoDB", c: "#f472b6" },
      { n: "Express", c: "#00ffa3" }, { n: "JWT", c: "#a78bfa" }, { n: "Stripe", c: "#fb923c" },
    ],
    points: [
      "Redux Toolkit global state with optimistic UI updates",
      "JWT httpOnly cookies for XSS-safe authentication",
      "MongoDB aggregation pipelines for product analytics",
      "Dual payment gateway — Stripe + PayPal integration",
      "Full admin CMS: products, orders, users management",
      "Server-side pagination for large catalog performance",
    ],
  },
  {
    id: "erp-btp",
    num: "02",
    title: "ERP Portal for BTP Management",
    type: "Full Stack · Role-Based System",
    accent: "#a78bfa",
    desc: "Architected a role-based ERP system to streamline the academic project lifecycle for students, faculty, and administrators.",
    tags: [
      { n: "React", c: "#a78bfa" }, { n: "Node.js", c: "#00ffa3" }, { n: "Express.js", c: "#38bdf8" },
      { n: "MongoDB", c: "#f472b6" }, { n: "JWT", c: "#fb923c" }, { n: "Git", c: "#a78bfa" },
    ],
    points: [
      "Implemented JWT-based authentication with fine-grained access control across multiple user roles.",
      "Designed REST APIs and MongoDB schemas to efficiently manage approvals, submissions, and project tracking workflows.",
      "Replaced manual spreadsheet workflows with a centralized web system, improving data consistency and maintainability.",
      "Role-based dashboards tailored for students, faculty, and administrators with distinct permissions.",
      "Automated approval pipeline reducing project lifecycle management time significantly.",
      "Scalable schema design supporting complex relational data across academic departments.",
    ],
  },
  {
    id: "semantic",
    num: "03",
    title: "AI Semantic Search Engine",
    type: "AI · NLP · Python",
    accent: "#38bdf8",
    desc: "NLP-powered semantic search using vector embeddings and Pinecone — intelligent retrieval far beyond keyword matching.",
    tags: [
      { n: "Python", c: "#38bdf8" }, { n: "Flask", c: "#a78bfa" }, { n: "Pinecone", c: "#f472b6" },
      { n: "NLP", c: "#fb923c" }, { n: "Vector DB", c: "#38bdf8" },
    ],
    points: [
      "Sentence transformers generating 768-dimensional embeddings",
      "Pinecone ANN search achieving sub-200ms query times",
      "Flask REST API with async processing queue",
      "Data cleaning & feature engineering pipeline",
      "Integrated into Infosys accessibility production platform",
      "Semantic similarity scoring & intelligent result ranking",
    ],
  },
];

export const EXPERIENCE_DATA = [
  {
    date: "Feb – Mar 2025",
    role: "Backend Developer Intern",
    org: "Infosys Springboard",
    color: "#00ffa3",
    items: [
      "Built REST APIs for AI-driven accessibility solution",
      "Integrated Pinecone vector DB for semantic search",
      "Followed Agile & SDLC sprint practices",
    ],
  },
  {
    date: "Jun – Aug 2025",
    role: "Summer Research Intern",
    org: "NSUT – Delhi",
    color: "#38bdf8",
    items: [
      "Drone GPS navigation modules & path planning",
      "Real-time sensor data processing pipelines",
      "IoT device integration & telemetry dashboard",
    ],
  },
  {
    date: "Jul – Aug 2025",
    role: "Cybersecurity Training",
    org: "C-DAC",
    color: "#f472b6",
    items: [
      "Secure system architecture & threat modeling",
      "Risk assessment & vulnerability management",
      "Enterprise security standards & compliance",
    ],
  },
];

export const LEADERSHIP_DATA = [
  {
    role: "Event Management Coordinator",
    org: "Moksha – NSUT Annual Fest",
    desc: "Coordinated large-scale technical & cultural events, managing cross-functional teams for Delhi's biggest college festival.",
    color: "#00ffa3",
    icon: "🎯",
  },
  {
    role: "PR Head",
    org: "DEV-COM – NSUT Developer Community",
    desc: "Led public relations and outreach strategy, growing community engagement through workshops and technical events.",
    color: "#38bdf8",
    icon: "📡",
  },
];
