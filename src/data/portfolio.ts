// ============================================================
// ANUSHKA UNIVERSE — CENTRAL STRUCTURED PORTFOLIO DATA
// Accurate to user-provided information only.
// ============================================================

export interface Project {
  id: string;
  title: string;
  area: ('ai' | 'fullstack' | 'software' | 'blockchain')[];
  shortDesc: string;
  problem: string;
  solution: string;
  tech: string[];
  features: string[];
  contribution: string;
  architecture: string;
  github: string | null;
  demo: string | null;
  status: string;
  featured: boolean;
  color: string;
  disclaimer?: string;
  testCount?: number;
  implementedParts?: string[];
  inDevelopmentParts?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  area: 'blockchain' | 'design';
  summary: string;
  responsibilities: string[];
  tech: string[];
  learningsPlaceholder: string;
  contributionsPlaceholder: string;
  color: string;
  icon: string;
}

export const personal = {
  name: "Anushka D. Naik",
  nameShort: "ANUSHKA",
  degree: "Bachelor of Engineering in Artificial Intelligence and Machine Learning",
  college: "Cambridge Institute of Technology, Bengaluru",
  graduation: "2027",
  cgpa: "9.2/10",
  location: "Bengaluru, Karnataka, India",
  email: "anushka.naik8815@gmail.com",
  github: "https://github.com/Anushka-Naik28",
  linkedin: "https://linkedin.com/in/anushka-d-naik",
  tagline: "Building intelligent things. Creating digital worlds. Exploring beyond the obvious.",
  subtitle: "AI/ML Developer · Full Stack Developer · Blockchain Developer · Creative Explorer",
  about:
    "I am Anushka D. Naik, a final-year Artificial Intelligence and Machine Learning undergraduate at Cambridge Institute of Technology, Bengaluru. I enjoy building projects that combine technology, creativity, problem-solving, and real-world usefulness.",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Software Development",
    "Full Stack Development",
    "Blockchain and Web3",
    "Creative Design",
    "UI/UX",
    "Exploring new technologies",
  ],
  funFacts: [
    {
      label: "Creative Fuel",
      value: "I enjoy turning ideas into actual projects, experimenting with designs, and finding creative ways to solve problems. I like combining technology with visual creativity.",
    },
    {
      label: "Curiosity Spark",
      value: "My interest in technology grew through exploring different areas of development. Building projects involving AI/ML, blockchain, and full-stack development made me curious about how different technologies can come together to solve real-world problems.",
    },
    {
      label: "Outside Code",
      value: "I enjoy the creative side of technology, especially visual design, experimenting with aesthetics, and exploring UI/UX ideas. I also like discovering inspiration from creative digital experiences and design.",
    },
    {
      label: "Current Exploration",
      value: "Currently, I'm exploring AI-powered applications, full-stack development, blockchain technologies, and improving my software engineering fundamentals. I'm also working on my final-year project, EduTrackAI, and building my personal interactive portfolio.",
    },
  ],
};

export const education = [
  {
    id: "cit",
    institution: "Cambridge Institute of Technology",
    location: "Bengaluru, Karnataka, India",
    degree: "Bachelor of Engineering",
    field: "Artificial Intelligence and Machine Learning",
    year: "2023 – 2027",
    cgpa: "9.2/10",
    icon: "🎓",
  },
];

export const projects: Project[] = [
  {
    id: "ai-career-assistant",
    title: "AI-Career Assistant",
    area: ["ai", "fullstack", "software"],
    shortDesc:
      "A full-stack AI-powered career platform designed to assist users with resume analysis, job matching, and personalized career recommendations.",
    problem:
      "Job seekers often struggle to evaluate how well their resumes align with target roles and lack structured, personalized career guidance.",
    solution:
      "Built an authenticated full-stack web platform connecting a React/Next.js + TypeScript frontend with a FastAPI backend, MongoDB persistence, and Gemini API analysis.",
    tech: ["React", "Next.js", "TypeScript", "FastAPI", "MongoDB", "Tailwind CSS", "Clerk", "Gemini API", "REST APIs"],
    features: [
      "AI-powered resume analysis",
      "Job matching",
      "Personalized career recommendations",
      "Resume evaluation",
      "Full-stack architecture",
      "Frontend and backend integration",
      "REST API integration",
      "Clerk authentication",
    ],
    contribution:
      "Full-stack design and implementation across React/Next.js frontend, FastAPI REST endpoints, MongoDB data management, Clerk authentication, and Gemini API integration.",
    architecture: "Next.js + Clerk Auth → FastAPI REST API → MongoDB → Gemini API",
    github: null,
    demo: null,
    status: "Built",
    featured: true,
    color: "#c4b5fd",
  },
  {
    id: "ai-translator",
    title: "AI Translator",
    area: ["ai"],
    shortDesc:
      "An AI-powered translation application allowing users to enter text, select source and target languages, and receive context-aware translations.",
    problem:
      "Literal word-by-word translations frequently lose context and intent across languages.",
    solution:
      "Developed a Python NLP application leveraging Machine Learning and the OpenAI API to generate context-aware translations for chosen language pairs.",
    tech: ["Python", "NLP", "Machine Learning", "OpenAI API"],
    features: [
      "Source and target language selection",
      "Text input interface",
      "Translation output display",
      "Context-aware translation",
      "AI API integration",
    ],
    contribution:
      "Implemented language selection flow, text processing in Python, and OpenAI API integration for context-aware translation.",
    architecture: "Text Input + Language Pair → Python NLP Layer → OpenAI API → Translated Output",
    github: null,
    demo: null,
    status: "Built",
    featured: false,
    color: "#bae6fd",
  },
  {
    id: "ai-burnout-detector",
    title: "AI-Burnout Detector",
    area: ["ai", "fullstack"],
    shortDesc:
      "A full-stack AI-powered application focused on user assessments, burnout risk assessment, and personalized wellness recommendations.",
    problem:
      "Individuals often lack an accessible, structured way to reflect on stress patterns and receive tailored wellness guidance.",
    solution:
      "Built a responsive Next.js and FastAPI platform backed by MongoDB and Gemini API to process structured user assessments and present supportive wellness insights.",
    tech: ["React", "Next.js", "FastAPI", "MongoDB", "Tailwind CSS", "Gemini API"],
    features: [
      "User assessments",
      "Risk assessment workflow",
      "AI-powered insights",
      "Personalized wellness recommendations",
      "FastAPI backend processing",
      "MongoDB data management",
      "Responsive Tailwind frontend",
    ],
    contribution:
      "Built the responsive assessment UI, FastAPI backend endpoints, MongoDB integration, and Gemini API recommendation pipeline.",
    architecture: "Next.js Responsive UI → FastAPI Backend → Gemini API → MongoDB",
    github: null,
    demo: null,
    status: "Built",
    featured: false,
    color: "#fbcfe8",
    disclaimer:
      "Note: Provides general wellness insights and reflection support only; not intended as medical diagnosis or clinical advice.",
  },
  {
    id: "edutrackai",
    title: "EduTrackAI",
    area: ["ai"],
    shortDesc:
      "An academic AI-driven edge computing system focused on smart attendance tracking and early dropout-risk prevention in rural educational environments.",
    problem:
      "Rural schools face connectivity constraints and lack automated attendance visibility or early warning systems to help prevent student dropout.",
    solution:
      "Designed an offline-aware edge architecture pairing RFID and BLE sensing (ESP32, Raspberry Pi) with Python machine learning dropout-risk analysis.",
    tech: ["AI/ML", "Edge Computing", "Raspberry Pi", "ESP32", "RFID", "BLE", "Python", "Machine Learning"],
    features: [
      "RFID-based student attendance concept",
      "BLE-based classroom monitoring",
      "Raspberry Pi edge processing",
      "ESP32-based sensing",
      "Attendance tracking",
      "AI-based dropout risk prediction",
      "Offline-aware educational monitoring",
    ],
    implementedParts: [
      "Core attendance tracking concept & ML risk prediction design",
      "Edge computing pipeline architecture (Raspberry Pi + Python)",
    ],
    inDevelopmentParts: [
      "Full multi-classroom ESP32/BLE hardware field deployment",
      "End-to-end rural school pilot rollout",
    ],
    contribution:
      "System architecture design, AI risk-prediction modeling, and edge hardware-software integration planning.",
    architecture: "RFID / BLE (ESP32) → Raspberry Pi Edge → Python ML Risk Model → Offline-Aware Monitor",
    github: null,
    demo: null,
    status: "Academic Project (Ongoing)",
    featured: false,
    color: "#fde68a",
    disclaimer:
      "Academic project in active development — hardware sensing and full-scale field deployment features are still being built and are not claimed as fully deployed.",
  },
  {
    id: "smart-nearby-recommender",
    title: "Smart Nearby Recommender",
    area: ["fullstack", "software"],
    shortDesc:
      "A full-stack location-based recommendation application combining geolocation, Leaflet/OpenStreetMap, and Gemini AI preferences.",
    problem:
      "Static place lists fail to adapt dynamically to a user's real-time location and individual preferences.",
    solution:
      "Created a full-stack Next.js and Node.js/Express application integrating browser geolocation, interactive OpenStreetMap views via Leaflet, MongoDB, and Gemini API.",
    tech: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Leaflet", "OpenStreetMap", "Gemini API"],
    features: [
      "Location-based functionality & geolocation",
      "User preference matching",
      "Interactive OpenStreetMap + Leaflet map",
      "AI-assisted recommendations",
      "Node.js & Express backend APIs",
      "MongoDB storage",
    ],
    contribution:
      "Implemented interactive Leaflet map UI, Express backend APIs, MongoDB persistence, and Gemini AI recommendation integration.",
    architecture: "Next.js + Leaflet Map → Node.js / Express API → MongoDB + Gemini API",
    github: null,
    demo: null,
    status: "Built",
    featured: true,
    color: "#a7f3d0",
  },
  {
    id: "chaincred",
    title: "ChainCred",
    area: ["blockchain", "software"],
    shortDesc:
      "A decentralized academic credential verification platform powered by Solidity smart contracts, SHA-256 hashing, and 24 Hardhat tests.",
    problem:
      "Academic credentials can be forged and traditional manual verification between institutions and employers is slow.",
    solution:
      "Built an Ethereum smart-contract platform using OpenZeppelin role-based access control and CryptoJS SHA-256 hashing for tamper-evident credential verification.",
    tech: ["Solidity", "Next.js 14", "React", "Ethers.js v6", "Hardhat", "OpenZeppelin", "CryptoJS SHA-256", "Tailwind CSS"],
    features: [
      "Blockchain-based credential verification",
      "SHA-256 hashing via CryptoJS",
      "Tamper-evident credentials",
      "Role-based access control (OpenZeppelin)",
      "Issuer authorization",
      "Ethereum wallet-based functionality",
      "Smart contract implementation",
      "24 Hardhat tests",
    ],
    contribution:
      "Authored Solidity smart contracts with OpenZeppelin RBAC, wrote 24 Hardhat tests, and integrated the Next.js 14 + Ethers.js v6 verification interface.",
    architecture: "Credential → CryptoJS SHA-256 → Solidity Contract (Ethereum) → Verification UI",
    github: null,
    demo: null,
    status: "Built",
    featured: true,
    color: "#818cf8",
    testCount: 24,
  },
  {
    id: "proofvault",
    title: "ProofVault",
    area: ["blockchain", "fullstack", "software"],
    shortDesc:
      "A decentralized document proof verification application using SHA-256 hashing, IPFS/Pinata storage, MetaMask, and Polygon Amoy.",
    problem:
      "Proving a document existed unchanged at a specific time requires tamper-resistant verification without relying solely on a central authority.",
    solution:
      "Built a Web3 document integrity application hashing documents with SHA-256, storing proofs on IPFS via Pinata, and anchoring records on Polygon Amoy.",
    tech: ["Solidity", "Polygon Amoy", "Next.js", "TypeScript", "Ethers.js", "IPFS", "Pinata", "MetaMask", "Hardhat"],
    features: [
      "SHA-256 document hashing",
      "IPFS-based document proof storage (Pinata)",
      "Decentralized verification",
      "MetaMask wallet authentication",
      "Polygon Amoy blockchain records",
      "Document integrity verification",
      "Hardhat smart contract testing",
    ],
    contribution:
      "Developed Polygon Amoy Solidity contracts, Hardhat tests, IPFS/Pinata integration, and Next.js + TypeScript + Ethers.js frontend.",
    architecture: "Document → SHA-256 Hash → IPFS / Pinata → Polygon Amoy Contract → Integrity Check",
    github: null,
    demo: null,
    status: "Built",
    featured: true,
    color: "#d8b4fe",
  },
];

export const experiences: Experience[] = [
  {
    id: "etherx",
    company: "EtherX Innovations Pvt. Ltd.",
    role: "Blockchain Developer Intern",
    duration: "February 2026 – August 2026",
    area: "blockchain",
    summary: "Worked on Solidity smart contracts, Web3 tooling, testing, and DApp web integration.",
    responsibilities: [
      "Working with Solidity smart contracts",
      "Developing blockchain functionality for decentralized applications",
      "Integrating blockchain functionality into web applications",
      "Working with Web3 tools",
      "Testing and debugging blockchain functionality",
      "Collaborating on DApp development",
    ],
    tech: ["Solidity", "Ethereum", "Smart Contracts", "Web3", "Ethers.js", "Web3.js", "Hardhat", "DApps"],
    learningsPlaceholder: "[Editable placeholder: Add key technical takeaways from your EtherX internship]",
    contributionsPlaceholder: "[Editable placeholder: Add specific DApp modules or contracts you shipped]",
    color: "#a5b4fc",
    icon: "⛓️",
  },
  {
    id: "galactic3d",
    company: "Galactic 3D Pvt. Ltd.",
    role: "Graphic Designer Intern",
    duration: "September 2025 – January 2026",
    area: "design",
    summary: "Created Figma design mockups, promotional campaigns, event creatives, and social media visual assets.",
    responsibilities: [
      "Creating design mockups using Figma",
      "Creating graphic assets",
      "Designing promotional campaigns",
      "Creating event-related visual content",
      "Social media design work",
    ],
    tech: ["Figma", "Graphic Assets", "Promotional Campaigns", "Event Visuals", "Social Media Design"],
    learningsPlaceholder: "[Editable placeholder: Add design workflow insights from Galactic 3D]",
    contributionsPlaceholder: "[Editable placeholder: Add campaign highlights or brand systems created]",
    color: "#f9a8d4",
    icon: "🎨",
  },
];

export const achievements = [
  {
    id: "eduai-hackathon",
    title: "Runner-Up — EduAI Hackathon 2026",
    description: "Runner-up after competing against 30+ teams.",
    type: "Award",
    icon: "🏆",
    color: "#fde68a",
  },
  {
    id: "abc-cit-club",
    title: "Event Team — ABC CIT Club",
    description: "Team member; coordinated 15+ participants.",
    type: "Leadership & Events",
    icon: "🌟",
    color: "#c4b5fd",
  },
  {
    id: "ibm-rag",
    title: "IBM SkillsBuild — Introduction to Retrieval-Augmented Generation (RAG)",
    description: "Completed IBM SkillsBuild certification on RAG concepts and workflows.",
    type: "Certification",
    icon: "📜",
    color: "#bae6fd",
  },
];

export interface SkillNode {
  name: string;
  summary: string;
  relatedTech: string[];
  experienceIds?: string[];
}

export const skillCategories: Record<string, { icon: string; color: string; skills: SkillNode[] }> = {
  "AI / Machine Learning": {
    icon: "🧠",
    color: "#c4b5fd",
    skills: [
      { name: "Python", summary: "Primary language for AI/ML pipelines, NLP scripts, and backend APIs.", relatedTech: ["FastAPI", "Scikit-learn", "Pandas", "NumPy"] },
      { name: "Machine Learning", summary: "Building predictive models and intelligent classification/risk workflows.", relatedTech: ["Python", "Scikit-learn", "Pandas"] },
      { name: "Generative AI", summary: "Integrating LLMs for resume evaluation, wellness insights, and recommendations.", relatedTech: ["Gemini API", "OpenAI API", "RAG"] },
      { name: "NLP", summary: "Natural language processing for context-aware text understanding and translation.", relatedTech: ["Python", "OpenAI API", "Machine Learning"] },
      { name: "Scikit-learn", summary: "Classical machine learning modeling and evaluation workflows.", relatedTech: ["Python", "Pandas", "NumPy"] },
      { name: "Pandas", summary: "Structured data manipulation and preprocessing for ML tasks.", relatedTech: ["Python", "NumPy", "Scikit-learn"] },
      { name: "NumPy", summary: "Numerical array computing supporting ML and data processing.", relatedTech: ["Python", "Pandas", "Scikit-learn"] },
      { name: "Gemini API", summary: "Powering intelligent analysis in full-stack AI applications.", relatedTech: ["FastAPI", "Next.js", "Generative AI"] },
      { name: "OpenAI API", summary: "Powering context-aware AI translation workflows.", relatedTech: ["Python", "NLP", "Generative AI"] },
    ],
  },
  "Programming": {
    icon: "💻",
    color: "#bae6fd",
    skills: [
      { name: "Python", summary: "Used across AI/ML, edge processing, and FastAPI backends.", relatedTech: ["FastAPI", "Machine Learning"] },
      { name: "Java", summary: "Object-oriented programming and core software engineering.", relatedTech: ["OOP", "Data Structures and Algorithms"] },
      { name: "C++", summary: "Algorithmic problem solving and systems fundamentals.", relatedTech: ["Data Structures and Algorithms", "Problem Solving"] },
      { name: "JavaScript", summary: "Interactive frontend logic, Node.js APIs, and Web3 tooling.", relatedTech: ["React", "Node.js", "Express.js"] },
      { name: "TypeScript", summary: "Type-safe full-stack React, Next.js, and Web3 development.", relatedTech: ["Next.js", "React", "Ethers.js"] },
      { name: "SQL", summary: "Relational querying and structured database design.", relatedTech: ["MySQL", "Databases"] },
      { name: "Solidity", summary: "Smart contract engineering for Ethereum and Polygon DApps.", relatedTech: ["Hardhat", "OpenZeppelin", "Ethers.js"], experienceIds: ["etherx"] },
    ],
  },
  "Full Stack": {
    icon: "🌐",
    color: "#a7f3d0",
    skills: [
      { name: "React", summary: "Component-driven interactive UI architecture.", relatedTech: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { name: "Next.js", summary: "Full-stack React framework with App Router and modern web performance.", relatedTech: ["React", "TypeScript", "Tailwind CSS"] },
      { name: "Node.js", summary: "Server-side JavaScript runtime for RESTful services.", relatedTech: ["Express.js", "MongoDB"] },
      { name: "Express.js", summary: "Backend routing and API middleware for web applications.", relatedTech: ["Node.js", "REST APIs", "MongoDB"] },
      { name: "FastAPI", summary: "High-speed Python backend APIs connecting AI models to web frontends.", relatedTech: ["Python", "REST APIs", "MongoDB"] },
      { name: "REST APIs", summary: "Designing and integrating clean client-server API contracts.", relatedTech: ["FastAPI", "Express.js", "Postman"] },
      { name: "HTML", summary: "Semantic, accessible web document structure.", relatedTech: ["CSS", "React"] },
      { name: "CSS", summary: "Custom layouts, animations, and responsive visual styling.", relatedTech: ["Tailwind CSS", "HTML"] },
      { name: "Tailwind CSS", summary: "Utility-first styling for responsive design systems.", relatedTech: ["React", "Next.js", "CSS"] },
    ],
  },
  "Databases": {
    icon: "🗄️",
    color: "#fde68a",
    skills: [
      { name: "MongoDB", summary: "Document database used across AI and full-stack web apps.", relatedTech: ["FastAPI", "Express.js", "Node.js"] },
      { name: "MySQL", summary: "Relational database management and SQL querying.", relatedTech: ["SQL", "Software Development"] },
      { name: "Firebase", summary: "Cloud backend services and realtime app data.", relatedTech: ["React", "Authentication"] },
    ],
  },
  "Blockchain / Web3": {
    icon: "⛓️",
    color: "#a5b4fc",
    skills: [
      { name: "Solidity", summary: "Writing role-based, tested smart contracts.", relatedTech: ["Hardhat", "OpenZeppelin", "Ethereum"], experienceIds: ["etherx"] },
      { name: "Ethereum", summary: "Smart contract deployment and credential verification network.", relatedTech: ["Solidity", "Ethers.js", "Hardhat"], experienceIds: ["etherx"] },
      { name: "Smart Contracts", summary: "Immutable on-chain logic for verification and access control.", relatedTech: ["Solidity", "OpenZeppelin", "Hardhat"], experienceIds: ["etherx"] },
      { name: "Ethers.js", summary: "Connecting web frontends to Ethereum and Polygon contracts.", relatedTech: ["Next.js", "TypeScript", "MetaMask"], experienceIds: ["etherx"] },
      { name: "Web3.js", summary: "Interacting with blockchain nodes and smart contract ABIs.", relatedTech: ["Solidity", "Ethereum"], experienceIds: ["etherx"] },
      { name: "Hardhat", summary: "Local smart contract compilation, debugging, and automated testing (24 tests in ChainCred).", relatedTech: ["Solidity", "Ethers.js"], experienceIds: ["etherx"] },
      { name: "Polygon", summary: "Low-cost EVM network (Polygon Amoy) for ProofVault records.", relatedTech: ["Solidity", "Ethers.js", "IPFS"] },
      { name: "MetaMask", summary: "Wallet authentication and transaction signing in DApps.", relatedTech: ["Ethers.js", "Polygon", "Ethereum"] },
      { name: "IPFS", summary: "Decentralized content-addressed storage for document proofs.", relatedTech: ["Pinata", "SHA-256", "Polygon"] },
      { name: "Pinata", summary: "IPFS pinning service used in ProofVault proof storage.", relatedTech: ["IPFS", "Polygon", "Next.js"] },
    ],
  },
  "Tools": {
    icon: "🛠️",
    color: "#fbcfe8",
    skills: [
      { name: "Git", summary: "Version control and collaborative branching workflows.", relatedTech: ["GitHub"] },
      { name: "GitHub", summary: "Code hosting, collaboration, and project repositories.", relatedTech: ["Git"] },
      { name: "Docker", summary: "Containerizing applications for consistent environments.", relatedTech: ["FastAPI", "Node.js"] },
      { name: "AWS", summary: "Cloud infrastructure fundamentals and deployment awareness.", relatedTech: ["Docker", "Vercel"] },
      { name: "Postman", summary: "Testing and debugging REST API endpoints.", relatedTech: ["REST APIs", "FastAPI", "Express.js"] },
      { name: "Figma", summary: "UI mockups, graphic design workflows, and visual systems.", relatedTech: ["UI/UX", "Design"], experienceIds: ["galactic3d"] },
      { name: "Vercel", summary: "Deploying Next.js and React frontend applications.", relatedTech: ["Next.js", "React"] },
      { name: "Render", summary: "Hosting backend APIs and full-stack services.", relatedTech: ["FastAPI", "Node.js"] },
    ],
  },
  "Other": {
    icon: "✨",
    color: "#fed7aa",
    skills: [
      { name: "Data Structures and Algorithms", summary: "Core problem-solving foundations for efficient software.", relatedTech: ["C++", "Java", "Python"] },
      { name: "Object-Oriented Programming", summary: "Modular, maintainable class and interface design.", relatedTech: ["Java", "C++", "TypeScript"] },
      { name: "API Development", summary: "Architecting RESTful services bridging UI, databases, and AI.", relatedTech: ["FastAPI", "Express.js", "REST APIs"] },
      { name: "Authentication", summary: "Securing user sessions with Clerk and Web3 wallet flows.", relatedTech: ["Clerk", "MetaMask", "Next.js"] },
      { name: "Problem Solving", summary: "Translating open-ended real-world needs into working software.", relatedTech: ["DSA", "System Design"] },
      { name: "Software Development", summary: "End-to-end engineering from architecture to testing and UI.", relatedTech: ["Git", "TypeScript", "Testing"] },
    ],
  },
};

export interface RoleFilter {
  id: 'ai-ml' | 'fullstack' | 'software' | 'blockchain';
  label: string;
  icon: string;
  color: string;
  projects: string[];
  skills: string[];
  experiences: string[];
  summary: string;
}

export const roles: RoleFilter[] = [
  {
    id: "ai-ml",
    label: "AI/ML Developer",
    icon: "🧠",
    color: "#c4b5fd",
    projects: ["ai-career-assistant", "ai-translator", "edutrackai", "ai-burnout-detector"],
    skills: ["Python", "Machine Learning", "Generative AI", "NLP", "Scikit-learn", "Pandas", "NumPy", "Gemini API", "OpenAI API"],
    experiences: ["etherx"],
    summary: "Prioritizing AI/ML, Generative AI, NLP, and Edge AI projects.",
  },
  {
    id: "fullstack",
    label: "Full Stack Developer",
    icon: "🌐",
    color: "#a7f3d0",
    projects: ["ai-career-assistant", "smart-nearby-recommender", "ai-burnout-detector", "proofvault"],
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "FastAPI", "MongoDB", "MySQL", "REST APIs", "Tailwind CSS", "Authentication"],
    experiences: ["etherx", "galactic3d"],
    summary: "Prioritizing React/Next.js, FastAPI/Node.js, MongoDB, and end-to-end web products.",
  },
  {
    id: "software",
    label: "Software Engineer",
    icon: "⚙️",
    color: "#bae6fd",
    projects: ["ai-career-assistant", "smart-nearby-recommender", "proofvault", "chaincred"],
    skills: ["C++", "Java", "Python", "JavaScript", "TypeScript", "SQL", "Data Structures and Algorithms", "Object-Oriented Programming", "Problem Solving", "REST APIs", "Software Development", "Git", "Docker"],
    experiences: ["etherx"],
    summary: "Prioritizing engineering breadth, CS fundamentals, testing, and system architecture.",
  },
  {
    id: "blockchain",
    label: "Blockchain Developer",
    icon: "⛓️",
    color: "#a5b4fc",
    projects: ["chaincred", "proofvault", "ai-career-assistant"],
    skills: ["Solidity", "Ethereum", "Smart Contracts", "Ethers.js", "Web3.js", "Hardhat", "Polygon", "MetaMask", "IPFS", "Pinata"],
    experiences: ["etherx"],
    summary: "Prioritizing Solidity smart contracts, ChainCred, ProofVault, and EtherX Innovations internship.",
  },
];

export const resumes = [
  { id: "ai-ml", label: "AI/ML Resume", file: "/resumes/anushka-ai-ml.pdf", icon: "🧠", color: "#c4b5fd" },
  { id: "fullstack", label: "Full Stack Developer Resume", file: "/resumes/anushka-full-stack.pdf", icon: "🌐", color: "#a7f3d0" },
  { id: "software", label: "Software Developer Resume", file: "/resumes/anushka-software-developer.pdf", icon: "⚙️", color: "#bae6fd" },
  { id: "blockchain", label: "Blockchain Developer Resume", file: "/resumes/anushka-blockchain.pdf", icon: "⛓️", color: "#a5b4fc" },
];

export const stars = [
  { id: "star-1", area: "landing", label: "Observatory Star", hint: "Floating near the miniature planet on the Landing sky." },
  { id: "star-2", area: "about", label: "Origin Room Star", hint: "Tucked near the cozy desk objects in the Origin Room." },
  { id: "star-3", area: "ai-lab", label: "Neural Star", hint: "Glowing near the neural network in the AI Lab." },
  { id: "star-4", area: "blockchain", label: "Crystal Star", hint: "Embedded inside the Blockchain Vault crystal cluster." },
  { id: "star-5", area: "arcade", label: "Arcade Champion Star", hint: "Score 60+ in Bug Hunter inside the Arcade." },
];

export const worldAreas = [
  { id: "world", label: "World Map", icon: "🗺️", subtitle: "Overview of all islands", color: "#c4b5fd" },
  { id: "about", label: "Origin Room", icon: "🏡", subtitle: "About & Personal Story", color: "#fbcfe8" },
  { id: "ai-lab", label: "AI Lab", icon: "🧠", subtitle: "AI/ML & Edge Projects", color: "#c4b5fd" },
  { id: "web-city", label: "Web City", icon: "🏙️", subtitle: "Full Stack Architecture", color: "#a7f3d0" },
  { id: "blockchain", label: "Blockchain Vault", icon: "💎", subtitle: "Web3 & Smart Contracts", color: "#a5b4fc" },
  { id: "creative", label: "Creative Studio", icon: "🎨", subtitle: "Design & Galactic 3D", color: "#f9a8d4" },
  { id: "experience", label: "Experience City", icon: "🏢", subtitle: "Internships & Roles", color: "#bae6fd" },
  { id: "skills", label: "Skill Tree", icon: "✨", subtitle: "Constellation Map", color: "#fde68a" },
  { id: "education", label: "Campus & Awards", icon: "🎓", subtitle: "CIT & Achievements", color: "#bae6fd" },
  { id: "arcade", label: "Arcade", icon: "🕹️", subtitle: "Playable Mini-Games", color: "#fed7aa" },
  { id: "contact", label: "Contact Portal", icon: "📮", subtitle: "Connect & Resumes", color: "#fbcfe8" },
];

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  about        → Who is Anushka?
  projects     → View all 7 projects
  skills       → View skill constellation
  experience   → Work experience & internships
  education    → Academic background (CIT Bengaluru)
  achievements → Awards & certifications
  contact      → Email, LinkedIn, GitHub
  resume       → Resume download paths
  github       → Open GitHub profile
  linkedin     → Open LinkedIn profile
  ai           → AI/ML projects
  blockchain   → Blockchain & Web3 projects
  fullstack    → Full Stack projects
  arcade       → Launch playable Arcade games
  world        → Return to Interactive World Map
  clear        → Clear terminal output`,
  about: `Anushka D. Naik
  ───────────────────────────────────────────────
  B.E. Artificial Intelligence & Machine Learning
  Cambridge Institute of Technology, Bengaluru
  Graduation: 2027 | CGPA: 9.2/10

  "Building intelligent things. Creating digital worlds.
   Exploring beyond the obvious."`,
  projects: `Projects (7 total):
  ───────────────────────────────────────────────
  • AI-Career Assistant      [AI + Full Stack + SWE]
  • AI Translator            [AI / NLP]
  • AI-Burnout Detector      [AI + Full Stack]
  • EduTrackAI               [AI + Edge Computing (Ongoing)]
  • Smart Nearby Recommender [Full Stack + SWE]
  • ChainCred                [Blockchain (24 Hardhat tests)]
  • ProofVault               [Blockchain + Full Stack + SWE]`,
  skills: `Skill Constellation:
  ───────────────────────────────────────────────
  AI/ML       : Python, ML, GenAI, NLP, Scikit-learn, Pandas, NumPy, Gemini API, OpenAI API
  Programming : Python, Java, C++, JavaScript, TypeScript, SQL, Solidity
  Full Stack  : React, Next.js, Node.js, Express.js, FastAPI, REST APIs, HTML, CSS, Tailwind CSS
  Databases   : MongoDB, MySQL, Firebase
  Blockchain  : Solidity, Ethereum, Smart Contracts, Ethers.js, Web3.js, Hardhat, Polygon, MetaMask, IPFS, Pinata
  Tools       : Git, GitHub, Docker, AWS, Postman, Figma, Vercel, Render`,
  experience: `Internships:
  ───────────────────────────────────────────────
  1. Blockchain Developer Intern
     EtherX Innovations Pvt. Ltd. | Feb 2026 – Aug 2026
     Solidity smart contracts, DApps, Web3 tools, testing & debugging.

  2. Graphic Designer Intern
     Galactic 3D Pvt. Ltd. | Sep 2025 – Jan 2026
     Figma mockups, graphic assets, campaigns, event & social creatives.`,
  education: `Education:
  ───────────────────────────────────────────────
  Cambridge Institute of Technology, Bengaluru
  B.E. in Artificial Intelligence and Machine Learning
  2023 – 2027 | CGPA: 9.2/10`,
  achievements: `Achievements & Certifications:
  ───────────────────────────────────────────────
  • Runner-Up — EduAI Hackathon 2026 (30+ teams)
  • Event Team — ABC CIT Club (Coordinated 15+ participants)
  • IBM SkillsBuild — Intro to Retrieval-Augmented Generation (RAG)`,
  contact: `Contact Details:
  ───────────────────────────────────────────────
  Email    : anushka.naik8815@gmail.com
  LinkedIn : https://linkedin.com/in/anushka-d-naik
  GitHub   : https://github.com/Anushka-Naik28`,
  resume: `Resume Files (place PDFs in public/resumes/):
  ───────────────────────────────────────────────
  • public/resumes/anushka-ai-ml.pdf
  • public/resumes/anushka-full-stack.pdf
  • public/resumes/anushka-software-developer.pdf
  • public/resumes/anushka-blockchain.pdf`,
  github: `Opening GitHub → https://github.com/Anushka-Naik28
  [ACTION: open_github]`,
  linkedin: `Opening LinkedIn → https://linkedin.com/in/anushka-d-naik
  [ACTION: open_linkedin]`,
  ai: `AI/ML Projects:
  ───────────────────────────────────────────────
  • AI-Career Assistant  (React, Next.js, FastAPI, MongoDB, Gemini)
  • AI Translator        (Python, NLP, ML, OpenAI API)
  • AI-Burnout Detector  (Next.js, FastAPI, MongoDB, Gemini)
  • EduTrackAI           (Raspberry Pi, ESP32, RFID, BLE, ML — Ongoing)`,
  blockchain: `Blockchain Projects:
  ───────────────────────────────────────────────
  • ChainCred  (Solidity, Next.js 14, Ethers.js v6, Hardhat, OpenZeppelin, 24 tests)
  • ProofVault (Solidity, Polygon Amoy, Next.js, IPFS, Pinata, MetaMask)`,
  fullstack: `Full Stack Projects:
  ───────────────────────────────────────────────
  • AI-Career Assistant      (Next.js, TypeScript, FastAPI, MongoDB, Clerk)
  • Smart Nearby Recommender (Next.js, Node.js, Express, MongoDB, Leaflet, OSM)
  • AI-Burnout Detector      (Next.js, FastAPI, MongoDB, Gemini API)
  • ProofVault               (Next.js, TypeScript, IPFS, Polygon Amoy)`,
  arcade: `Launching Arcade...
  [ACTION: open_arcade]`,
  world: `Navigating to Interactive World Map...
  [ACTION: open_world]`,
  clear: "[CLEAR]",
};
