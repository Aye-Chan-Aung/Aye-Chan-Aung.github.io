// src/data/profile.ts: ALL site content lives here (README Phase 2).
// Components read from this file; to update the site, edit this file only.

export type ProjectCategory = "ai-ml" | "data" | "web-mobile";

export interface Project {
  slug: string;
  title: string;
  role: string;
  date: string;                   // "06/2026" or "2026 – Present"
  categories: ProjectCategory[];  // a project can sit under more than one filter
  categoryLabel: string;          // shown after the role, e.g. "Deep learning · Audio"
  icon: "ai" | "data" | "web";    // icon tile: cpu / bar chart / code, in the blue / pink / orange tile colour
  featured: boolean;
  summary: string;                // one line (not shown in the row; for a future detail page)
  metric: string;                 // the big number or result on the card
  metricLabel: string;            // short line under the metric
  tags: string[];
  repo?: string;
  demo?: string;
  image?: string;                 // /projects/<slug>.webp
  privateRepo?: boolean;
}

export const profile = {
  name: "Aye Chan Aung",
  initials: "ACA",
  headline: "Computer Science Student @ KMUTT · Data Science, ML & Full-Stack Developer",
  tagline: "I build explainable AI models and the web apps that put them in people's hands.",
  location: "Bangkok, Thailand",
  status: "Open to internships · Bangkok",
  cvUrl: "/Aye_Chan_Aung_CV.pdf",
  links: {
    email: "ayechanaung415@gmail.com",
    github: "https://github.com/Aye-Chan-Aung",
    linkedin: "https://linkedin.com/in/aye-chan-aung-466b2630a/",
  },
  // Never add the phone number here: the site is public.
};

// Hero stat strip: dot = the small coloured square before each label.
export const heroStats = [
  { value: "98.89%", label: "Model accuracy", dot: "blue" },
  { value: "229K+", label: "Posts analysed", dot: "pink" },
  { value: "3.63", label: "GPA at KMUTT", dot: "green" },
  { value: "10", label: "Projects shipped", dot: "orange" },
] as const;

export const featuredResult = {
  badge: "06/2026",
  value: "98.89%",
  caption: "Accuracy & F1 · MentalRoBERTa on 229K+ Reddit posts, with LIME & SHAP explanations",
};

export const focusAreas = [
  { title: "Data Science", detail: "Pandas, SQL, Power BI, statistics", icon: "data" },
  { title: "Machine Learning", detail: "PyTorch, Transformers, explainable AI", icon: "ai" },
  { title: "Full-Stack Web", detail: "React, Node.js, LLM-powered apps", icon: "web" },
] as const;

export const about = {
  lead: "I'm a Computer Science student at KMUTT with a strong interest in data science, machine learning and web development, including NLP research on explainable AI.",
  body: "I build academic, research and personal projects with modern tools, and I'm looking for an internship where I can get real-world experience and keep sharpening my technical skills.",
  facts: [
    { label: "University", value: "KMUTT Computer Science, 2023 – present" },
    { label: "GPA", value: "3.63 / 4.00" },
    { label: "Based in", value: "Bangkok, Thailand" },
    { label: "Languages", value: "Burmese (native), English (upper intermediate)" },
  ],
  photo: undefined as string | undefined, // e.g. "/photo.webp"
};

export const research = {
  meta: "Research Intern · Yuan Ze University (Taiwan) × KMUTT · 06/2026",
  title: "Detecting Suicidal Ideation with MentalRoBERTa, LIME & SHAP",
  summary: "A fine-tuned, domain-specific transformer that flags suicidal posts on Reddit, with explanations people can actually read.",
  stats: [
    { value: "98.89%", label: "Accuracy & F1-score" },
    { value: "229K+", label: "Reddit posts in the dataset" },
    { value: "45,900", label: "Posts in the test set" },
    { value: "4", label: "Transformer models benchmarked" },
  ],
  highlights: [
    "Fine-tuned MentalRoBERTa on 229,000+ Reddit posts, reaching 98.89% accuracy and F1 on a 45,900-post test set.",
    "Benchmarked against DistilBERT, BERT and RoBERTa under identical splits and hyper-parameters.",
    "Designed a negation-preserving stop-word filter so LIME and SHAP surface real emotional cues (\"worthless\", \"lost\") instead of filler words.",
  ],
  tags: ["PyTorch", "Hugging Face", "NLP", "Explainable AI", "LIME", "SHAP"],
  repo: "https://github.com/Aye-Chan-Aung/Detecting-Suicidal-Ideation-with-MentalRoBERTa-LIME-SHAP",
  paperUrl: undefined as string | undefined, // TODO: add the paper link
  plotImage: "/projects/mentalroberta-lime.png" as string | undefined,
  caseStudy: "/projects/mentalroberta/",
};

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "data", label: "Data Analysis" },
  { id: "web-mobile", label: "Web & Mobile" },
];

export const projects: Project[] = [
  {
    slug: "asset-ai",
    title: "Asset AI — AI-Powered Financial Intelligence Terminal",
    role: "Full-Stack & AI Agent Developer",
    date: "2026 – now",
    categories: ["ai-ml", "web-mobile"],
    categoryLabel: "AI agent · Full-stack",
    icon: "ai",
    featured: true,
    summary: "Terminal-style investing platform with watchlists, portfolio P&L, sector performance and market news, plus a Claude-powered AI analyst.",
    metric: "2 answer modes",
    metricLabel: "Claude-powered analyst: plain English or EMA/RSI view, from live price, market cap and P/E",
    tags: ["React", "Node.js", "LLM integration", "AI agents"],
    repo: "https://github.com/Aye-Chan-Aung/Capstone-Project-UI-Prototype",
  },
  {
    slug: "sleep-apnea",
    title: "Sleep Apnea Detection from Breathing Sounds",
    role: "CSC532 Machine Learning",
    date: "2026",
    categories: ["ai-ml"],
    categoryLabel: "Deep learning · Audio",
    icon: "ai",
    featured: true,
    summary: "An SE-ResNet CNN trained on mel-spectrograms of breathing audio, evaluated patient by patient.",
    metric: "0.818 ROC-AUC",
    metricLabel: "76.3% accuracy, SE-ResNet on mel-spectrograms, patient-level evaluation",
    tags: ["TensorFlow", "Keras", "CNN", "librosa"],
    repo: "https://github.com/Aye-Chan-Aung/Sleep-Apnea-Detection-From-Breathing-Sounds-Using-Deep-Learning",
  },
  {
    slug: "house-price",
    title: "Advanced House Price Prediction",
    role: "Data Scientist",
    date: "10/2025",
    categories: ["ai-ml", "data"],
    categoryLabel: "Machine learning · Kaggle",
    icon: "ai",
    featured: false,
    summary: "A regression pipeline built around a custom StackedAveragedModel class written from scratch.",
    metric: "70 / 15 / 15 blend",
    metricLabel: "Custom stacked Ridge, Lasso, ElasticNet & GBoost, blended with XGBoost and LightGBM",
    tags: ["Scikit-Learn", "XGBoost", "LightGBM"],
    repo: "https://github.com/Aye-Chan-Aung/Data-Science-Project-House-Price-Estimation-",
  },
  {
    slug: "customer-behavior",
    title: "Customer Shopping Behavior Analysis",
    role: "Data Analyst",
    date: "12/2025",
    categories: ["data"],
    categoryLabel: "Data analysis",
    icon: "data",
    featured: false,
    summary: "Purchasing patterns, customer segments and revenue drivers, presented in a Power BI dashboard.",
    metric: "3,900+ transactions",
    metricLabel: "10+ SQL queries on discounts, loyalty and subscriptions, in a Power BI dashboard",
    tags: ["Python", "SQL", "Power BI", "Pandas"],
    repo: "https://github.com/Aye-Chan-Aung/Customer-Behavior-Analysis",
  },
  {
    slug: "sleep-health",
    title: "Sleep & Health Data Analysis",
    role: "Data Analyst",
    date: "12/2025",
    categories: ["data"],
    categoryLabel: "Statistics",
    icon: "data",
    featured: false,
    summary: "How sleep, activity, gender and sleep disorders relate, with significance tested in SciPy.",
    metric: "100 participants",
    metricLabel: "−0.85 age vs sleep-quality correlation; gender gap significant (t = −14.3)",
    tags: ["Python", "Pandas", "SciPy", "Seaborn"],
    repo: "https://github.com/Aye-Chan-Aung/Sleep-And-Health-Analysis",
  },
  {
    slug: "trasholini",
    title: "Trasholini — Waste Disposal Assistant",
    role: "Frontend Developer & PM",
    date: "05/2025",
    categories: ["web-mobile"],
    categoryLabel: "Mobile · AI integration",
    icon: "web",
    featured: false,
    summary: "Real-time camera waste classification with disposal guidance and custom bin preferences.",
    metric: "Real-time camera AI",
    metricLabel: "Roboflow detection + Gemini disposal tips; I built the home and profile screens",
    tags: ["Flutter", "Riverpod", "FastAPI", "Gemini"],
    repo: "https://github.com/Aye-Chan-Aung/trasholini",
  },
  {
    slug: "echo",
    title: "Echo — Audio Journaling App",
    role: "Frontend Developer & PM",
    date: "04/2025",
    categories: ["web-mobile"],
    categoryLabel: "Mobile · Flutter",
    icon: "web",
    featured: false,
    summary: "Flutter UI for recording, playback and organised journal entries.",
    metric: "iOS + Android",
    metricLabel: "Record, transcribe and replay voice entries; delivered on time as PM",
    tags: ["Flutter", "Firebase", "Speech-to-text"],
    repo: "https://github.com/Aye-Chan-Aung/echo",
  },
  {
    slug: "property-seeker",
    title: "Property Seeker — Real Estate Platform",
    role: "Full-Stack Developer",
    date: "06/2024",
    categories: ["web-mobile"],
    categoryLabel: "Full-stack web",
    icon: "web",
    featured: false,
    summary: "A responsive real estate site with property cards and dynamic search filters.",
    metric: "Front end + back end",
    metricLabel: "Property cards, dynamic search filters and the backend services",
    tags: ["React", "Material UI", "Express", "MySQL"],
    repo: "https://github.com/Aye-Chan-Aung/property-seeker",
  },
  {
    slug: "campuslink-chatbot",
    title: "CampusLink Chatbot — KMUTT Campus Assistant",
    role: "Backend Developer",
    date: "12/2024",
    categories: ["ai-ml", "web-mobile"],
    categoryLabel: "Chatbot · Backend",
    icon: "web",
    featured: false,
    summary: "Dialogflow CX assistant inside KMUTT's CampusLink super-app; I wrote the webhook layer that answers students from the database.",
    metric: "18 intent handlers",
    metricLabel: "Exam scores, courses, library, clubs, fees and lost & found, answered from PostgreSQL",
    tags: ["Dialogflow CX", "Express", "Prisma", "PostgreSQL"],
    repo: "https://github.com/Aye-Chan-Aung/campus-server/tree/main/modules/chatbot",
  }
];

export const skills: { group: string; items: string[] }[] = [
  { group: "AI / ML", items: ["PyTorch", "TensorFlow / Keras", "Hugging Face Transformers", "Scikit-Learn", "XGBoost", "LightGBM", "NLP", "Explainable AI (LIME, SHAP)", "LLM Integration"] },
  { group: "Data", items: ["Python", "Pandas", "NumPy", "SciPy", "SQL", "PostgreSQL", "Power BI", "Matplotlib", "Seaborn"] },
  { group: "Web & Mobile", items: ["React", "Node.js", "Express", "FastAPI", "Flutter", "Firebase", "HTML", "CSS"] },
  { group: "Programming languages", items: ["Python", "Java", "JavaScript", "SQL", "Dart"] },
  { group: "Tools", items: ["Git", "GitHub", "Jupyter"] },
  { group: "Soft skills", items: ["Leadership", "Project management (WBS, Wideband Delphi)", "Communication", "Teamwork", "Problem-solving", "Adaptability"] },
  { group: "Spoken", items: ["Burmese (native)", "English (upper intermediate)"] }
];

export const education = [
  {
    date: "08/2023 – Present",
    title: "B.Sc. Computer Science",
    place: "King Mongkut's University of Technology Thonburi (KMUTT), Bangkok · GPA 3.63 / 4.00",
    courses: ["Full Stack Web Development", "Artificial Intelligence", "Data Science", "Database Systems", "Algorithms & Data Structures", "Machine Learning & Agents"],
  },
  {
    date: "06/2026",
    title: "Research Internship",
    place: "Yuan Ze University, Taoyuan, Taiwan · NLP and explainable-AI research, in collaboration with KMUTT",
    courses: [],
  },
];

export const contact = {
  heading: "Let's work together",
  body: "I'm looking for an internship in Data Science, Machine Learning or Full-Stack Web Development. Email is the fastest way to reach me.",
};

export const footer = "© 2026 Aye Chan Aung · Built with React & Tailwind";
