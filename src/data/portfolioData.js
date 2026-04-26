// Portfolio data — edit this file to update your content

export const personalInfo = {
  name: "Rasmi Mahanandi",
  role: "AI/ML Engineering Student & Research Intern",
  tagline: "Building intelligent systems at the intersection of AI, NLP, and real-world impact.",
  email: "rasmimahanandi@gmail.com",
  phone: "+91 8919850494",
  location: "Kurnool, Andhra Pradesh, India",
  bio: "I'm a passionate Computer Science student specializing in Artificial Intelligence & Machine Learning at G Pulla Reddy Engineering College (CGPA: 8.67). I love building intelligent systems — from NLP models for low-resource languages to AI agents that automate real-world workflows.",
  bio2: "I'm actively seeking opportunities to learn, grow, and apply my skills in real-world projects — whether it's competing in hackathons, solving DSA problems, or building impactful AI applications.",
  github: "https://github.com/Rasmi04",
  linkedin: "https://linkedin.com/in/rasmi-mahanandi",
  twitter: "#",
  resume: "https://drive.google.com/file/d/1VQUukiU2cSUPSt_KnFXwKB0POlPqjWyZ/view?usp=sharing", // Add your Google Drive link here
  careerObjective:
    "A passionate and curious engineering student looking for opportunities to learn, grow, and apply skills in real-world projects. Aiming to contribute meaningfully to a team while continuing to improve both technically and personally.",
};

export const education = [
  {
    institution: "G Pulla Reddy Engineering College",
    degree: "Bachelor of Technology — Computer Science and Engineering (AI & ML)",
    period: "Aug 2023 – May 2027",
    cgpa: "8.67",
    year: "Third Year",
    icon: "🎓",
    color: "#6366f1",
  },
];

export const skills = [
  // Languages
  { name: "Java", category: "Languages", icon: "☕" },
  { name: "Python", category: "Languages", icon: "🐍" },
  { name: "C", category: "Languages", icon: "⚙️" },
  // Frontend
  { name: "HTML", category: "Frontend", icon: "🌐" },
  { name: "CSS", category: "Frontend", icon: "🎨" },
  { name: "JavaScript", category: "Frontend", icon: "🟨" },
  // Database
  { name: "Database Management Systems", category: "Database", icon: "🗄️" },
  // AI / ML
  { name: "Computer Vision (CV)", category: "AI/ML", icon: "👁️" },
  { name: "Machine Learning (ML)", category: "AI/ML", icon: "🤖" },
  { name: "Artificial Intelligence", category: "AI/ML", icon: "🧠" },
  { name: "NLP / LLMs", category: "AI/ML", icon: "💬" },
  // Core Concepts & Tools
  { name: "Data Structures & Algorithms", category: "Core Concepts", icon: "📊" },
  { name: "Google Colab", category: "Tools", icon: "🔬" },
  { name: "Jupyter Notebook", category: "Tools", icon: "📓" },
  { name: "GitHub", category: "Tools", icon: "📦" },
];

export const projects = [
  {
    id: 1,
    title: "HR AI Agent",
    description:
      "An intelligent AI agent that manages the entire HR pipeline — from shortlisting candidates to hiring decisions and answering employee queries.",
    longDescription:
      "Built an end-to-end HR automation agent that streamlines the recruitment workflow. The agent handles candidate shortlisting based on resume analysis, manages hiring decisions using AI scoring, and serves as an intelligent query bot for employee HR-related questions — drastically reducing manual HR overhead.",
    tags: ["AI", "Python", "LLM", "Agents", "NLP"],
    color: "from-indigo-500 to-purple-600",
    glow: "rgba(99, 102, 241, 0.3)",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    emoji: "🧑‍💼",
    year: "2025",
    link: "#",
    github: "#",
    highlights: ["Candidate Shortlisting", "Hiring Pipeline", "Employee Query Bot", "AI Automation"],
  },
  {
    id: 2,
    title: "Retrieval-Based Chatbot",
    description:
      "A semantic understanding chatbot that answers questions accurately using retrieval-based NLP techniques.",
    longDescription:
      "Designed a chatbot that leverages semantic similarity and retrieval-based methods to find and return the most relevant answers to user queries. The system understands context beyond keyword matching, making it highly accurate for domain-specific Q&A applications.",
    tags: ["Python", "NLP", "Semantic Search", "ML"],
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(6, 182, 212, 0.3)",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    emoji: "💬",
    year: "2025",
    link: "#",
    github: "#",
    highlights: ["Semantic Understanding", "Retrieval-Based NLP", "Domain Q&A", "Context Awareness"],
  },
  {
    id: 3,
    title: "AGRIBOT",
    description:
      "A CVML-powered website that detects weeds in plants using computer vision, helping farmers protect crops with precision agriculture.",
    longDescription:
      "Built a web-based plant weed detection system using Computer Vision and Machine Learning. Farmers can upload images of their crops and the system automatically identifies and highlights weed presence, enabling targeted treatment and reducing pesticide waste.",
    tags: ["Python", "Computer Vision", "ML", "HTML", "CSS"],
    color: "from-emerald-500 to-green-600",
    glow: "rgba(16, 185, 129, 0.3)",
    gradient: "linear-gradient(135deg, #10b981, #22c55e)",
    emoji: "🌾",
    year: "2025",
    link: "#",
    github: "#",
    highlights: ["Weed Detection", "Computer Vision", "Precision Agriculture", "ML Classification"],
  },
];

export const experience = [
  {
    id: 1,
    company: "IIIT Hyderabad",
    role: "Research Intern",
    period: "2024 – Present",
    description:
      "Engaged in a comprehensive learning track focusing on Large Language Models for Telugu and NLP for low-resource languages. Gained theoretical knowledge of data collection, preprocessing, model training, and evaluation techniques.",
    achievements: [
      "Learned the architecture and pipeline of the first LLM for the Telugu language",
      "Studied data collection and preprocessing strategies for low-resource NLP",
      "Observed model training processes and quantitative evaluation methods",
      "Explored specific NLP challenges related to low-resource Indian languages",
    ],
    tech: ["Python", "NLP", "LLM", "PyTorch", "Data Preprocessing"],
    type: "internship",
    color: "#6366f1",
  },
  {
    id: 2,
    company: "Infosys SpringBoard",
    role: "Virtual Intern — Java Full Stack",
    period: "2024",
    description:
      "Virtual internship at Infosys SpringBoard focused on building a Civic Issue Reporting Website using Java Full Stack technologies.",
    achievements: [
      "Developed a civic issue reporting web application end-to-end",
      "Implemented Java Full Stack (frontend + backend) architecture",
      "Earned Java Certification from Infosys SpringBoard",
      "Applied software engineering best practices in a professional setting",
    ],
    tech: ["Java", "HTML", "CSS", "JavaScript", "Full Stack"],
    type: "internship",
    color: "#22d3ee",
  },
];

export const certifications = [
  {
    name: "DSA Certification",
    issuer: "SimpliLearn",
    icon: "📊",
    color: "#f59e0b",
  },
  {
    name: "Problem Solving",
    issuer: "HackerRank",
    icon: "🏆",
    color: "#10b981",
  },
  {
    name: "Generative AI",
    issuer: "LinkedIn Learning",
    icon: "🤖",
    color: "#6366f1",
  },
  {
    name: "Java Certification",
    issuer: "Infosys SpringBoard",
    icon: "☕",
    color: "#ef4444",
  },
];

export const achievements = [
  {
    title: "Runner — Netrik 2k26 Hackathon",
    organization: "IIITDMK",
    description: "Secured Runner position in a competitive national-level hackathon.",
    icon: "🥈",
    color: "#f59e0b",
  },
  {
    title: "200+ Problems Solved on LeetCode",
    organization: "Competitive Programming",
    description: "Solved 200+ DSA problems on LeetCode under the handle Rasmi_Teja.",
    icon: "💻",
    color: "#6366f1",
  },
];

export const stats = [
  { label: "CGPA", value: "8.67", icon: "🎓" },
  { label: "LeetCode Problems", value: "200+", icon: "💻" },
  { label: "Projects Built", value: "3+", icon: "🚀" },
  { label: "Certifications", value: "4", icon: "🏆" },
];
