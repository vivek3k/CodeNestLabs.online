import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  BookOpenCheck,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  Hammer,
  Layers,
  Microscope,
  Network,
  NotebookPen,
  Presentation,
  Rocket,
  ScrollText,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  TestTube2,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";

const img = (id: string, w = 720) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const IMAGES = {
  hero: img("1522202176988-66273c2fd55f", 1100),
  internships: img("1523240795612-9a054b0db644", 900),
  training: img("1555066931-4365d14bab8c", 900),
};

/* ── Hero ─────────────────────────────────────────────────── */
export const audienceTags = [
  "B.Tech Students",
  "M.Tech Students",
  "PhD Scholars",
  "Research Scholars",
  "Engineering Students",
  "Internship & Training Seekers",
];

export const taglineWords = ["Research", "Learn", "Build", "Grow"];

/* ── Section 1: Research & Academic Support ───────────────── */
export interface ResearchService {
  icon: LucideIcon;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
}

export const researchServices: ResearchService[] = [
  {
    icon: FolderKanban,
    title: "Academic Project Guidance",
    summary: "From choosing a topic to submitting a working, documented project.",
    points: [
      "Project topic selection",
      "Project planning and technical guidance",
      "Implementation assistance",
      "Testing and documentation support",
    ],
    image: img("1517694712202-14dd9538aa97"),
    imageAlt: "Laptop displaying source code for an academic engineering project",
  },
  {
    icon: ScrollText,
    title: "Research Paper Assistance",
    summary: "Structured support for shaping and strengthening your research paper.",
    points: [
      "Research topic identification",
      "Literature review assistance",
      "Research methodology guidance",
      "Manuscript improvement",
      "Publication guidance",
    ],
    image: img("1434030216411-0b793f4b4173"),
    imageAlt: "Researcher writing notes while drafting a research paper",
  },
  {
    icon: BookOpenCheck,
    title: "Thesis & Dissertation Guidance",
    summary: "Clear structure and methodology for your synopsis, thesis or dissertation.",
    points: [
      "PhD synopsis guidance",
      "Thesis structuring",
      "Chapter organization",
      "Research methodology",
      "Results and discussion assistance",
      "Formatting and proofreading",
    ],
    image: img("1456513080510-7bf3a84b82f8"),
    imageAlt: "Open books and notebooks on a desk used for thesis research",
  },
  {
    icon: BrainCircuit,
    title: "AI & ML Research Assistance",
    summary: "Technical guidance across modern artificial intelligence research areas.",
    points: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Explainable AI",
    ],
    image: img("1677442135703-1787eea5ce01"),
    imageAlt: "Abstract visualisation representing artificial intelligence research",
  },
  {
    icon: BarChart3,
    title: "Data Analysis & Technical Support",
    summary: "Hands-on help preparing, analysing and evaluating your research data.",
    points: [
      "Dataset identification",
      "Exploratory Data Analysis",
      "Data preprocessing",
      "Feature engineering",
      "Model evaluation",
      "Statistical analysis and visualization",
    ],
    image: img("1551288049-bebda4e38f71"),
    imageAlt: "Data analysis dashboard with charts and statistical visualisations",
  },
  {
    icon: Send,
    title: "Publication & Research Guidance",
    summary: "Guidance on taking your research from manuscript to presentation.",
    points: [
      "Journal selection guidance",
      "Conference preparation",
      "Publication submission guidance",
      "Reviewer response assistance",
      "Research presentation support",
    ],
    image: img("1532012197267-da84d127e765"),
    imageAlt: "Library shelves with an open book symbolising academic publication",
  },
];

/* ── Section 2: Internships ───────────────────────────────── */
export interface Domain {
  icon: LucideIcon;
  name: string;
}

export const internshipDomains: Domain[] = [
  { icon: BrainCircuit, name: "Artificial Intelligence" },
  { icon: Cpu, name: "Machine Learning" },
  { icon: Terminal, name: "Python Programming" },
  { icon: Database, name: "Data Science" },
  { icon: Code2, name: "Web Development" },
  { icon: Layers, name: "Full Stack Development" },
  { icon: Coffee, name: "Java Programming" },
  { icon: ShieldCheck, name: "Cybersecurity" },
  { icon: Cloud, name: "Cloud Computing" },
];

export const internshipFeatures = [
  "Practical learning experience",
  "Industry-relevant technical skills",
  "Mentor guidance",
  "Hands-on assignments",
  "Project-based learning",
  "Internship completion documentation, where applicable",
];

/* ── Section 3: Technical Training ────────────────────────── */
export const trainingPrograms: Domain[] = [
  { icon: Terminal, name: "Python Programming" },
  { icon: Coffee, name: "Java Programming" },
  { icon: Code2, name: "Web Development" },
  { icon: Layers, name: "Full Stack Development" },
  { icon: BrainCircuit, name: "Artificial Intelligence" },
  { icon: Cpu, name: "Machine Learning" },
  { icon: Database, name: "Data Science" },
  { icon: Network, name: "Deep Learning" },
];

export const trainingHighlights = [
  "Beginner-friendly learning",
  "Practical coding sessions",
  "Hands-on exercises",
  "Real-world examples",
  "Mini-projects and major projects",
  "Technical mentorship",
];

/* ── Section 4: Hands-on Project Learning ─────────────────── */
export const learningSteps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Compass, title: "Select a technology", text: "Pick the stack or domain that fits your goals." },
  { icon: BookOpen, title: "Understand the fundamentals", text: "Build a solid grasp of the core concepts." },
  { icon: NotebookPen, title: "Work on practical exercises", text: "Apply each concept through guided practice." },
  { icon: Hammer, title: "Build a project", text: "Turn what you've learned into a working project." },
  { icon: TestTube2, title: "Test and evaluate", text: "Verify results and refine your implementation." },
  { icon: Presentation, title: "Present and explain", text: "Learn to explain your work with confidence." },
];

/* ── Section 5: Who Can Join ──────────────────────────────── */
export const audiences: { icon: LucideIcon; title: string; benefits: string[] }[] = [
  {
    icon: GraduationCap,
    title: "B.Tech Students",
    benefits: [
      "Guidance on mini and major academic projects",
      "Internships to gain practical exposure",
      "Training in core programming skills",
    ],
  },
  {
    icon: Microscope,
    title: "M.Tech Students",
    benefits: [
      "Support for research-oriented projects",
      "Help with research papers and dissertations",
      "Guidance in AI, ML and data analysis",
    ],
  },
  {
    icon: FlaskConical,
    title: "PhD & Research Scholars",
    benefits: [
      "Synopsis and thesis structuring guidance",
      "Research methodology and data analysis",
      "Publication and reviewer-response guidance",
    ],
  },
  {
    icon: Rocket,
    title: "Beginners & Aspiring Developers",
    benefits: [
      "Beginner-friendly technical training",
      "Hands-on exercises and mini-projects",
      "Mentorship as you build your skills",
    ],
  },
];

/* ── Section 6: Why Choose ────────────────────────────────── */
export const whyChoose: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: UserCheck, title: "Experienced Technical Guidance", text: "Guidance grounded in hands-on engineering work." },
  { icon: Network, title: "Multiple Research Domains", text: "AI, ML, data science, web and more." },
  { icon: Wrench, title: "Practical Learning Approach", text: "Learn by building, not just by reading." },
  { icon: Target, title: "Customized Technical Assistance", text: "Support shaped around your exact requirement." },
  { icon: Hammer, title: "Hands-on Project Experience", text: "Work through real implementation steps." },
  { icon: Users, title: "Student-Focused Mentorship", text: "Clear explanations at your pace." },
  { icon: Sparkles, title: "Research-Oriented Support", text: "From idea and method to results." },
  { icon: Briefcase, title: "Career-Focused Training", text: "Skills that carry into your career." },
];

/* ── Testimonials (provided by CodeNestLabs clients) ──────── */
export interface Testimonial {
  name: string;
  designation?: string;
  quote: string[];
}

export const testimonials: Testimonial[] = [
  {
    name: "Subodh Khatkar",
    designation: "PhD Scholar, Civil Engineering",
    quote: [
      "I came in contact with CodeNestLabs through social media. I am pursuing my PhD in Civil Engineering at a reputed university. I approached CodeNestLabs for research assistance, academic guidance, and publication support.",
      "It is a great pleasure to receive such an immediate and positive response from their team. I have no hesitation in saying that they are extremely helpful, professional, and have a wonderful understanding of the needs and challenges faced by research scholars.",
      "Their team provided valuable support throughout my research journey, particularly in research development, technical assistance, and publication-related guidance for an international journal indexed in Scopus.",
      "I am highly impressed by their professionalism, knowledge, dedication, and commitment to delivering quality services. Thank you, CodeNestLabs, for your excellent support. Wishing you continued growth and great success!",
    ],
  },
  {
    name: "Krishnam Rama Gangi Reddy",
    designation: "PhD Scholar",
    quote: [
      "Code Nest has provided excellent support throughout my PhD research journey. Their team has been extremely helpful, supportive, and professional. They guided me whenever I faced difficulties in my research work and provided timely solutions to my requirements.",
      "I really appreciate their technical knowledge, dedication, and quick response. Their support made several challenging research tasks much easier for me. I am very satisfied with their service and the quality of their work.",
      "I sincerely thank the entire Code Nest team for their valuable support and guidance. I highly recommend Code Nest to research scholars and PhD students who need reliable research assistance.",
    ],
  },
  {
    name: "G. Vivek Sai",
    quote: [
      "Your guidance and support have helped me a lot in my research journey. I learned many new things about research and paper writing. You made the research process easier to understand. Thank you for your continuous support and encouragement.",
    ],
  },
  {
    name: "Vikash Dangi",
    designation: "M.Tech Student (Data Analytics)",
    quote: ["I'm extremely satisfied with the research support provided by the team."],
  },
];

/* ── Section 7: Enquiry form options ──────────────────────── */
export const qualificationOptions = ["B.Tech", "M.Tech", "PhD", "Other"];

export const SERVICE_INTERNSHIPS = "Internships";
export const SERVICE_TRAINING = "Technical Training";

export const serviceOptions = [
  "Academic Project Guidance",
  "Research Paper Assistance",
  "Thesis & Dissertation Guidance",
  "AI & ML Research Assistance",
  SERVICE_INTERNSHIPS,
  SERVICE_TRAINING,
  "Data Analysis",
  "Other",
];

export const domainOptions = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Explainable AI",
  "Data Science",
  "Python Programming",
  "Java Programming",
  "Web Development",
  "Full Stack Development",
  "Cybersecurity",
  "Cloud Computing",
  "Other / Not sure yet",
];
