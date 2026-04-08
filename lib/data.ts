export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  items: string[];
}

export interface PersonalInfo {
  name: string;
  initial: string;
  sortTagline: string;
  tagline: string;
  bio: string;
  avatar: string;
  email: string;
  socials: SocialLink[];
  skills: SkillCategory[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const personalInfo: PersonalInfo = {
  name: "Muhamad Hilman",
  initial: "MH",
  sortTagline: "Full-Stack Developer",
  tagline: "Full-Stack Developer specializing in scalable web applications",
  bio: "Full-stack developer with 4+ years of experience building high-performance web applications using Node.js, React, and Next.js. Passionate about clean architecture, scalability, and delivering seamless user experiences.",
  avatar: "/profile-picture.png",
  email: "muhamadhilman885@gmail.com",
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/hilmanm011",
      icon: "github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/muhamad-h-b5a22b17b",
      icon: "linkedin",
    },
  ],
  skills: [
    {
      category: "Frontend",
      icon: "🎨",
      items: ["React", "Next.js", "TailwindCSS"],
    },
    {
      category: "Backend",
      icon: "⚙️",
      items: ["Node.js", "Express.js", "NestJS"],
    },
    {
      category: "Database",
      icon: "🗄️",
      items: ["MySQL", "PostgreSQL", "MongoDB"],
    },
    { category: "DevOps", icon: "☁️", items: ["Docker", "AWS"] },
    { category: "Language", icon: "💻", items: ["TypeScript", "JavaScript"] },
  ],
};

export const projects: Project[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "A modern e-commerce platform with real-time inventory, Stripe payments, and an admin dashboard built for scale.",
    image: "https://picsum.photos/seed/ecommerce/800/450",
    techStack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    liveUrl: "https://ecommerce-demo.johndoe.dev",
    repoUrl: "https://github.com/johndoe/ecommerce-platform",
  },
  {
    id: "ai-chat-app",
    title: "AI Chat Application",
    description:
      "Real-time chat app powered by OpenAI with streaming responses, conversation history, and markdown rendering.",
    image: "https://picsum.photos/seed/aichat/800/450",
    techStack: ["React", "Node.js", "OpenAI", "WebSocket"],
    liveUrl: "https://ai-chat.johndoe.dev",
    repoUrl: "https://github.com/johndoe/ai-chat",
  },
  {
    id: "task-management",
    title: "Task Management Tool",
    description:
      "Kanban-style project management tool with drag-and-drop, real-time collaboration, and team workspaces.",
    image: "https://picsum.photos/seed/taskmgmt/800/450",
    techStack: ["Next.js", "TailwindCSS", "Prisma", "Socket.io"],
    liveUrl: "https://tasks.johndoe.dev",
    repoUrl: "https://github.com/johndoe/task-management",
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description:
      "Interactive data visualization dashboard with real-time metrics, custom charts, and exportable reports.",
    image: "https://picsum.photos/seed/analytics/800/450",
    techStack: ["React", "D3.js", "Express", "MongoDB"],
    liveUrl: "https://analytics.johndoe.dev",
  },
  {
    id: "ai-boundary-system",
    title: "AI Boundary System (Backend)",
    description:
      "A controlled AI content generation system that leverages custom knowledge sources while enforcing a human approval workflow. Every output is generated as a draft and must be reviewed before publishing, ensuring accuracy, safety, and user governance.",
    image: "/projects/ai-boundary-system.png",
    techStack: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Drizzle ORM",
      "OpenRouter",
      "Zod",
      "Vitest",
    ],
    // liveUrl: "https://ai-boundary-system-be.vercel.app/ai/drafts",
    repoUrl: "https://github.com/hilmanm011/ai-boundary-system",
  },
  {
    id: "premium-portfolio",
    title: "Premium Portfolio",
    description:
      "A sleek developer portfolio featuring glassmorphism design, animated gradient orbs, shimmer text effects, and smooth scroll-driven animations. Built for performance and visual impact.",
    image: "/projects/premium-portfolio.png",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
    liveUrl: "https://premium-portfolio-mh.vercel.app",
    repoUrl: "https://github.com/hilmanm011/premium-portfolio",
  },
];
