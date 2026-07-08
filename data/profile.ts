export const profile = {
  name: "Ali Huseynli",
  role: "AI Engineer in training — ML systems, deployment, applied research",
  location: "Baku, Azerbaijan",
  claim:
    "I build machine learning systems end-to-end — from model to deployed product — and prove it through competitions and real internships.",
  bio: "I'm a Computer Science student at Baku Higher Oil School, focused on Artificial Intelligence and Machine Learning. I like taking ML models past the notebook stage into things people can actually use, and I test that ability through internships, competitions, and independent projects.",
  careerGoal:
    "My goal is to work as an AI Engineer specializing in applied Machine Learning, with a long-term aim of working internationally — particularly in Germany or Italy.",
  email: "aliasefoglu@gmail.com",
  github: "https://github.com/aliasefoglu",
  linkedin: "https://www.linkedin.com/in/ali-huseynli-241503337/",
};

export const education = {
  school: "Baku Higher Oil School",
  degree: "B.Sc. in Computer Science",
  graduation: "Expected 2029",
  gpa: "95 / 100",
  coursework: [
    "Machine Learning Fundamentals",
    "Linear Algebra",
    "Calculus",
    "Probability & Statistics",
    "Python Programming",
  ],
};

export const experience = [
  {
    title: "Machine Learning Intern",
    org: "FlyRank",
    period: "Current",
  },
  {
    title: "Summer Intern",
    org: "Portmanat",
    period: "",
  },
];

export const skills = [
  "Python",
  "Java",
  "C",
  "C++",
  "Machine Learning",
  "Scikit-learn",
  "Git & GitHub",
  "SQL",
  "AI Tooling",
  "Problem Solving",
];

export type Competition = {
  name: string;
  result: string;
  year?: string;
};

export const competitions: Competition[] = [
  { name: "GreenTech III Startup Competition", result: "1st Place" },
  { name: "TEKNOFEST 2026", result: "Semi-Finalist" },
  { name: "EmpowerMe International Accelerator", result: "Selected Team" },
  { name: "DataRace AI Competition", result: "Participant" },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  role: string;
  stack: string[];
  github: string | null;
  demo: string | null;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "finguard",
    name: "FinGuard",
    tagline: "AI-powered personal finance assistant",
    problem:
      "Helps users manage emergency funds and make smarter financial decisions by analyzing personal spending patterns and risk.",
    role: "AI Engineer & Software Developer",
    stack: ["Python", "Machine Learning", "Flutter", "Java Spring Boot"],
    github: null,
    demo: null,
    featured: true,
  },
  {
    slug: "aquarisk",
    name: "AquaRisk",
    tagline: "Drought-risk crop advisory for farmers",
    problem:
      "An ML system that analyzes drought risk and climate data to help farmers choose which crops to plant, reducing exposure to water scarcity.",
    role: "Machine Learning Developer",
    stack: ["Python", "Scikit-learn", "Java Spring Boot"],
    github: null,
    demo: null,
    featured: true,
  },
  {
    slug: "carboryn",
    name: "Carboryn (EcoConcrete)",
    tagline: "Carbon capture for sustainable concrete",
    problem:
      "A hardware + software system exploring carbon capture technology for more sustainable concrete production, combining embedded sensing with data collection.",
    role: "Software Developer",
    stack: ["Python", "ESP32", "IoT"],
    github: null,
    demo: "https://eco-concrete.vercel.app",
    featured: false,
  },
];
