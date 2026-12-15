import {
  Award, Code2, Boxes, Database, GitBranch, Braces, Sparkles, Bug, Terminal,
  FileText, Layers, Cpu, Rocket, Server, Brain, GraduationCap, Cloud, Zap,
} from "lucide-react";

export const PROFILE = {
  name: "Keerthana HM",
  role: "Software & AI Engineer",
  company: "ACS College of Engineering",
  years: "B.Tech CSE · 2024 – 2028",
  email: "hmkeerthana666@gmail.com",
  phone: "+91 8310527828",
  location: "Bengaluru, India",
  github: "https://github.com/Keerthana463",
  linkedin: "https://www.linkedin.com/in/keerthana-hm",
  resumeUrl: "/resume.pdf",
  photo: "/profile.jpg",
};

export const NAV = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Stack", "framework"],
  ["Process", "process"],
  ["Contact", "contact"],
] as const;

export const CONSOLE_LINES = [
  "$ npm run build",
  "✓ ai   › chatbot responses ready       [88ms]",
  "✓ ml   › code impact analysis loaded   [640ms]",
  "✓ web  › portfolio build complete      [410ms]",
  "✓ api  › REST endpoints responding     [54ms]",
  "4 passed  ·  0 failed",
];

export const HERO_TAGS = [
  "Python", "Java", "React.js", "Node.js", "LLMs", "REST APIs",
];

export const STATS = [
  { icon: GraduationCap, value: "9.0", label: "Current CGPA" },
  { icon: Award, value: "98.5%", label: "SSLC / 10th score" },
  { icon: Code2, value: "3", label: "Projects built" },
  { icon: Brain, value: "AI / ML", label: "Specialisation" },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science & Engineering",
  field: "2024 – 2028 · Bengaluru, India",
  school: "ACS College of Engineering",
  cgpa: "9.0",
};

export const EXPERIENCE = [
  {
    company: "2026 – 2027",
    role: "AI Chatbot Web Application",
    period: "Python · NLP · Web",
    featured: true,
    points: [
      "Developed an AI-powered chatbot to answer user queries through a web interface.",
      "Applied Python and NLP techniques for natural-language query handling.",
    ],
  },
  {
    company: "2026 – 2027",
    role: "CodebaseIQ — AI-Powered Codebase Understanding",
    period: "AI · Code Summarisation · LLMs",
    featured: true,
    points: [
      "Developing an AI-powered system to understand complex codebases and analyse change impact.",
      "Uses hierarchical code summarisation and AI techniques to identify dependencies.",
    ],
  },
  {
    company: "2026 – 2027",
    role: "Personal Portfolio Website",
    period: "HTML5 · CSS3 · JavaScript",
    featured: false,
    points: [
      "Designed and developed a responsive portfolio to showcase projects, skills and professional information.",
      "Built a consistent, mobile-friendly interface for presenting work.",
    ],
  },
  {
    company: "ACS College of Engineering, Bengaluru",
    role: "B.Tech, Computer Science & Engineering",
    period: "2024 – 2028 · CGPA 9.0 / 10",
    featured: false,
    points: [
      "Focus: Data Structures, Algorithms, AI / ML, OOP and DBMS.",
      "Participated in hackathons and technical events to build problem-solving skills.",
    ],
  },
  {
    company: "Chaitanya PU College, Bengaluru",
    role: "Pre-University (PCMB)",
    period: "2022 – 2024 · 89%",
    featured: false,
    points: ["Physics, Chemistry, Mathematics and Biology."],
  },
  {
    company: "Sri Vivekananda High School",
    role: "SSLC (10th Standard)",
    period: "2022 · 98.5%",
    featured: false,
    points: ["School topper with strong fundamentals."],
  },
];

export const PROJECTS = [
  {
    name: "AI Chatbot Web Application",
    kind: "AI · NLP · Web",
    accent: "var(--indigo)",
    overview: "An AI-powered chatbot that answers user queries through a web interface.",
    strategy: "Built with Python and NLP techniques to interpret questions and deliver useful responses.",
    tech: ["Python", "NLP", "Web"],
    highlights: ["Natural-language query handling", "Web chat interface", "AI-powered responses"],
    status: "2026 – 2027",
    image: "/projects/ai-chatbot.svg",
  },
  {
    name: "CodebaseIQ",
    kind: "AI-powered software engineering tool",
    accent: "var(--violet)",
    overview: "An AI-powered system to understand complex codebases and analyse the impact of code changes.",
    strategy: "Uses hierarchical code summarisation and AI techniques to identify code dependencies and simplify software maintenance.",
    tech: ["AI", "Code Summarisation", "LLMs"],
    highlights: ["Hierarchical code summarisation", "Change impact analysis", "Dependency identification"],
    status: "2026 – 2027",
    image: "/projects/codebaseiq.svg",
  },
  {
    name: "Personal Portfolio Website",
    kind: "Responsive portfolio · Frontend",
    accent: "var(--emerald)",
    overview: "A responsive portfolio website designed to showcase projects, skills and professional information.",
    strategy: "Built with a clean, mobile-friendly interface and consistent visual system.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    highlights: ["Responsive layout", "Project showcase", "Skills and profile information"],
    status: "2026 – 2027",
    image: "/projects/portfolio.svg",
  },
];

export const SKILLS: Record<string, { icon: any; items: string[] }> = {
  "Programming Languages": {
    icon: Braces,
    items: ["Python · 90%", "Java · 85%", "JavaScript · 80%", "HTML5 · 88%", "CSS3 · 88%"],
  },
  "Frameworks & Libraries": {
    icon: Layers,
    items: ["React.js · 85%", "Node.js · 80%", "Express.js · 80%", "REST API Development · 85%", "SQL & Database Management", "MongoDB"],
  },
  "Tools & Platforms": {
    icon: GitBranch,
    items: ["Git & GitHub", "VS Code", "Jupyter Notebook", "MySQL", "Firebase", "Docker (Basics)", "AWS / Azure Basics"],
  },
  "Core CS": {
    icon: Cpu,
    items: ["Data Structures & Algorithms", "Object-Oriented Programming"],
  },
  "AI / ML & Applied": {
    icon: Brain,
    items: ["Artificial Intelligence", "Machine Learning", "Deep Learning Fundamentals", "Natural Language Processing", "Data Analysis", "Model Training & Evaluation", "Generative AI", "Large Language Models", "Prompt Engineering", "AI API Integration"],
  },
};

export const AI_TOOLS = [
  { icon: Sparkles, title: "Generative AI", desc: "Building features powered by generative models." },
  { icon: Brain, title: "LLM integration", desc: "Building AI systems for code understanding and analysis." },
  { icon: Terminal, title: "Prompt Engineering", desc: "Designing prompts that give reliable results." },
  { icon: FileText, title: "Computer vision", desc: "Image-based AI and computer vision applications." },
  { icon: Bug, title: "Predictive ML", desc: "Training and evaluating models for practical predictions." },
  { icon: Zap, title: "Data Analysis", desc: "Turning raw data into useful insight." },
];
export const AI_STACK = ["LLMs", "NLP", "Generative AI", "Python", "Jupyter", "AI APIs"];

export const FRAMEWORK = [
  { label: "Frontend", icon: Layers, note: "React · JavaScript · HTML / CSS" },
  { label: "Backend", icon: Server, note: "Node.js · Express.js · REST APIs" },
  { label: "Data", icon: Database, note: "SQL · MySQL · MongoDB · Firebase" },
  { label: "AI Layer", icon: Cpu, note: "Python · NLP · LLM APIs" },
  { label: "Version Control", icon: GitBranch, note: "Git & GitHub" },
  { label: "Containers", icon: Boxes, note: "Docker (basics)" },
  { label: "Cloud", icon: Cloud, note: "AWS / Azure fundamentals" },
];

export const QA_PROCESS = [
  "Understand the Problem", "Plan", "Design", "Build",
  "Integrate AI", "Test", "Deploy", "Iterate",
];

export const ACHIEVEMENTS = [
  { icon: GraduationCap, title: "9.0 CGPA", desc: "B.Tech, Computer Science & Engineering" },
  { icon: Award, title: "School Topper", desc: "98.5% in SSLC (10th standard)" },
  { icon: Rocket, title: "CodebaseIQ", desc: "AI-powered codebase understanding and change impact analysis" },
  { icon: Rocket, title: "Hackathons", desc: "Participated in hackathons and technical events" },
  { icon: Code2, title: "3 Projects", desc: "AI, NLP and full-stack builds" },
  { icon: Brain, title: "Certifications", desc: "Python, AI/ML, Cloud and Web Development" },
];

export const COURSES = [
  { title: "Python Certification", org: "Udemy", year: "", tags: ["Python"] },
  { title: "Cloud Fundamentals", org: "Amazon Web Services", year: "", tags: ["AWS", "Cloud"] },
  { title: "AI & ML", org: "Apna College", year: "", tags: ["AI", "Machine Learning"] },
  { title: "Web Development", org: "Unlox & freeCodeCamp", year: "", tags: ["HTML", "CSS", "JavaScript"] },
];
