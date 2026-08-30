// ─── Centralized Portfolio Data — Single Source of Truth ─────────────────────
// All UI components and AI retrieval consume this data.
// Sourced from Vikash Kumar Singh's resume

export interface Profile {
  name: string;
  headline: string;
  summary: string;
  education: {
    degree: string;
    institution: string;
    affiliation: string;
    cgpa: string;
    graduation: string;
  };
  email: string;
  phone?: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  duration?: string;
  mode: string;
  points: string[];
  project?: string;
  projectStatus?: string;
  team?: string;
  logo: string;
  certificate?: string;
}

export interface Project {
  id: string;
  name: string;
  status: string;
  category: string;
  purpose: string;
  github?: string;
  demo?: string;
  stack: string[];
  facts: string[];
  limitations?: string;
  screenshots: { label: string; src: string }[];
}

export interface Skill {
  category: string;
  icon: string;
  items: string[];
}

export interface Achievement {
  title: string;
  organization?: string;
  track?: string;
  location?: string;
  team?: string;
  scale?: string;
  type?: string;
  image?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  image?: string;
}

// ─── PROFILE ────────────────────────────────────────────────────────────────

export const profile: Profile = {
  name: "Vikash Kumar Singh",
  headline: "Full-Stack Developer",
  summary:
    "Computer Science undergraduate and aspiring Software Developer with a strong foundation in Data Structures & Algorithms. Experienced in full-stack web development with React.js, Next.js, Node.js, Express.js, and the MERN stack, building AI/ML-powered solutions to real-world problems.",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Ajay Kumar Garg Engineering College",
    affiliation: "Ghaziabad, Uttar Pradesh",
    cgpa: "9.1/10",
    graduation: "Sep 2023 – Present",
  },
  email: "vikashsinghbxr8538@gmail.com",
  phone: "8862818622",
  linkedin: "https://www.linkedin.com/in/vikash8862",
  github: "https://github.com/Vikashsingh03",
  location: "Buxar, Bihar, India",
};

// ─── EXPERIENCE ─────────────────────────────────────────────────────────────

export const experience: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    organization: "TalAstra HR Consultants Pvt. Ltd.",
    period: "June 2026 – Present",
    mode: "Hybrid, Gurugram, Haryana",
    points: [
      "Developing and maintaining a production-grade Human Resource Management System (HRMS) using React, React Native, Node.js, Express.js, PostgreSQL, and Sequelize ORM, supporting scalable SaaS-based business operations",
      "Building core HRMS modules including employee management, attendance tracking, leave management, onboarding workflows, and helpdesk ticketing, improving operational efficiency for enterprise HR processes",
      "Designing and integrating RESTful APIs, authentication mechanisms, and database operations to ensure secure, efficient, and reliable data handling across the application",
      "Collaborating with cross-functional teams to build, test, and optimize full-stack features while following industry-standard Git workflows and code review practices",
    ],
    logo: "",
  },
  {
    role: "Full Stack Development Virtual Intern",
    organization: "IBM (via IBMCEP, IBM Developer Skills Network)",
    period: "June 2026 – Aug 2026",
    mode: "Remote",
    points: [
      "Completed a virtual internship via FSP focused on Web, Mobile Development & Marketing, delivered by IBMCEP and powered by IBM Developer Skills Network",
      "Gained hands-on exposure to full-stack web and mobile development practices along with foundational digital marketing concepts through IBM's structured virtual internship program",
    ],
    logo: "",
    certificate: "Completion Certificate",
  },
];

// ─── PROJECTS ───────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "medicare",
    name: "MediCare - Healthcare Management Platform",
    status: "Live",
    category: "Full-Stack / Healthcare",
    purpose:
      "3-part healthcare platform with a patient app, hospital admin panel, and shared REST API, featuring Stripe payments, PDF/QR receipts, and an AI symptom checker.",
    github: "https://github.com/Vikashsingh03/medicare",
    stack: ["MERN", "Clerk", "Stripe", "Gemini API"],
    facts: [
      "Built a 3-part healthcare platform: patient app, hospital admin panel, and shared REST API with Stripe payments and PDF/QR receipts",
      "Integrated Gemini API for an AI symptom checker, medical-report summarizer, and rule-based doctor recommendation engine",
      "Built a multi-profile family health tracker with data isolation and real-time sync via custom browser events",
      "Automated appointment expiry/refunds via a scheduled background job and a resilient, self-healing health-score engine",
    ],
    screenshots: [],
  },
  {
    id: "gethired-ai",
    name: "GetHired AI - Career Operating System",
    status: "Live",
    category: "Full-Stack / AI",
    purpose:
      "Full-stack AI-powered job search platform with resume ATS scoring, an AI mock interview simulator, and a cover letter generator.",
    github: "https://github.com/Vikashsingh03/gethired",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
    ],
    facts: [
      "Built a full-stack AI-powered job search platform with resume ATS scoring, AI mock interview simulator, and cover letter generator using Google Gemini API",
      "Integrated 9 external job board APIs into a unified search with a drag-and-drop Kanban application tracker",
      "Designed secure REST API with JWT authentication; deployed frontend on Vercel and backend on Render",
    ],
    screenshots: [],
  },
  {
    id: "intellexa",
    name: "Intellexa - AI Study Assistant Chatbot",
    status: "Live",
    category: "AI / Chatbot",
    purpose:
      "AI-powered study assistant chatbot delivering guidance on education, careers, and industry trends with multi-modal document understanding.",
    github: "https://github.com/Vikashsingh03/intellexa",
    stack: ["Python", "Streamlit", "Groq Llama 3.3 API"],
    facts: [
      "Built an AI-powered study assistant chatbot with 90%+ response accuracy using Python, Streamlit, and Groq's Llama 3.3 API",
      "Implemented multi-modal interaction supporting 5+ input formats (text, image, PDF, DOCX, TXT), enabling context-aware, document-based responses",
      "Designed a custom dark-themed UI with chat history, recent conversations, and quick notes",
      "Deployed the application on Streamlit Community Cloud with secure API key management",
    ],
    screenshots: [],
  },
];

// ─── SKILLS ─────────────────────────────────────────────────────────────────

export const skills: Skill[] = [
  {
    category: "Programming",
    icon: "code",
    items: ["C", "C++", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    icon: "layout",
    items: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "Bootstrap",
      "REST APIs",
      "JWT",
    ],
  },
  {
    category: "Databases",
    icon: "database",
    items: ["MongoDB", "SQLite3", "MySQL"],
  },
  {
    category: "Tools & Platforms",
    icon: "wrench",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "AWS",
      "Cloudinary",
    ],
  },
  {
    category: "APIs & Integration",
    icon: "plug",
    items: ["Google Gemini API", "Groq Llama 3.3 API", "Stripe", "Clerk"],
  },
  {
    category: "General",
    icon: "brain",
    items: [
      "OOPs",
      "Data Structures & Algorithms",
      "Full Stack Development",
      "Basic Machine Learning",
      "Technical Communication",
    ],
  },
];

// ─── ACHIEVEMENTS ───────────────────────────────────────────────────────────

export const achievements: Achievement[] = [
  {
    title: "Full Stack Development Virtual Internship",
    organization: "IBM (via IBMCEP, IBM Developer Skills Network)",
    track: "Web, Mobile Development & Marketing (FSP)",
    scale: "Completion Certificate",
  },
];

// ─── CERTIFICATIONS ─────────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    title: "Full Stack Development Virtual Internship",
    issuer: "IBM (via IBMCEP, IBM Developer Skills Network)",
    issued: "2026",
    credentialId: "Completion Certificate",
  },
];

// ─── ALL GALLERY IMAGES ─────────────────────────────────────────────────────

export const galleryImages: { src: string; label: string }[] = [];

// ─── AI GROUNDING ───────────────────────────────────────────────────────────

export const aiGrounding = {
  allowedScope: "Questions about Vikash and his verified portfolio.",
  unknownResponse: "I don't have verified information about that.",
  unrelatedResponse:
    "I'm Ask Vikash, so I only answer questions about Vikash and his work.",
  futureRule:
    "Never state an unverified future event as a fact. Distinguish goals/plans from guaranteed outcomes.",
  privateRule:
    "Do not expose private repository URLs or private project details as public resources.",
};

// ─── SEARCH INDEX ───────────────────────────────────────────────────────────

export interface SearchItem {
  title: string;
  category: string;
  appId: string;
  subRoute?: string;
  keywords: string[];
}

export const searchIndex: SearchItem[] = [
  ...projects.map((p) => ({
    title: p.name,
    category: "Project",
    appId: "projects",
    subRoute: p.id,
    keywords: [p.name, p.category, ...p.stack, ...p.facts].map((k) =>
      k.toLowerCase(),
    ),
  })),
  ...experience.map((e) => ({
    title: `${e.role} — ${e.organization}`,
    category: "Experience",
    appId: "experience",
    keywords: [e.role, e.organization, ...e.points].map((k) => k.toLowerCase()),
  })),
  ...skills.flatMap((s) =>
    s.items.map((item) => ({
      title: item,
      category: `Skill — ${s.category}`,
      appId: "skills",
      keywords: [item.toLowerCase(), s.category.toLowerCase()],
    })),
  ),
  ...achievements.map((a) => ({
    title: a.title,
    category: "Achievement",
    appId: "achievements",
    keywords: [a.title, a.organization || "", a.track || "", a.team || ""].map(
      (k) => k.toLowerCase(),
    ),
  })),
  ...certifications.map((c) => ({
    title: c.title,
    category: "Certification",
    appId: "certifications",
    keywords: [c.title, c.issuer, c.issued].map((k) => k.toLowerCase()),
  })),
  {
    title: "Vikash Kumar Singh",
    category: "Profile",
    appId: "about",
    keywords: [
      "vikash",
      "kumar",
      "singh",
      "about",
      "profile",
      "education",
      "full stack",
      "mern",
    ],
  },
  {
    title: "Resume",
    category: "Document",
    appId: "resume",
    keywords: ["resume", "cv", "pdf", "download"],
  },
  {
    title: "Contact",
    category: "Contact",
    appId: "contact",
    keywords: ["contact", "email", "linkedin", "github"],
  },
];

// ─── COMPATIBILITY EXPORT ───────────────────────────────────────────────────

export const portfolioData = {
  profile: {
    name: profile.name,
    headline: profile.headline,
    summary: profile.summary,
    bio: profile.summary,
    email: profile.email,
    phone: profile.phone,
    linkedin: profile.linkedin,
    github: profile.github,
    location: profile.location,
  },
  education: [
    {
      institution: profile.education.institution,
      degree: profile.education.degree,
      affiliation: profile.education.affiliation,
      cgpa: profile.education.cgpa,
      duration: profile.education.graduation,
    },
  ],
  links: {
    linkedin: profile.linkedin,
    github: profile.github,
    email: profile.email,
  },
  experience: experience.map((e) => ({
    ...e,
    company: e.organization,
    title: e.role,
  })),
  projects: projects.map((p) => ({
    ...p,
    title: p.name,
  })),
  skills,
  achievements,
  certifications,
  galleryImages,
};
