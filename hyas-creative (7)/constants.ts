import { Terminal, Smartphone, BrainCircuit, PenTool, Twitter, Instagram, Linkedin, Github, Mail, Phone } from "lucide-react";
import { ServiceItem, TeamMember, StatItem, SocialLink } from "./types";

export interface ServiceDetail extends ServiceItem {
  path: string;
  longTitle: string;
  details: string;
  benefits: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    id: 1,
    title: "WEB DEV",
    longTitle: "NEXT-GEN WEB ARCHITECTURE",
    description: "High-performance React & Next.js architectures built for speed.",
    icon: Terminal,
    path: "/web-dev",
    details: "In the digital age, speed is not a luxury, it is survival. We don't just build websites; we construct high-velocity digital fortresses using React and Next.js. Your competition is slow. You will be instant.",
    benefits: ["Sub-second load times", "SEO Domination", "Global CDN Scaling", "Pixel-Perfect Brutalism"]
  },
  {
    id: 2,
    title: "APP DEV",
    longTitle: "CROSS-PLATFORM DOMINANCE",
    description: "Native-feel cross-platform mobile experiences.",
    icon: Smartphone,
    path: "/app-dev",
    details: "Be in their pocket. 24/7. We engineer mobile applications that feel native, responsive, and addictive. Using Flutter and React Native, we deploy to iOS and Android simultaneously without compromising power.",
    benefits: ["Native Performance", "Offline Capability", "Push Notification Systems", "Biometric Security"]
  },
  {
    id: 3,
    title: "AI APP DEV",
    longTitle: "INTELLIGENT SYSTEMS INTEGRATION",
    description: "Next-gen logic integration using Gemini & LLMs.",
    icon: BrainCircuit,
    path: "/ai-app-dev",
    details: "Static code is dead. The future is adaptive. We integrate state-of-the-art LLMs like Gemini to create applications that think, learn, and converse. Automate your support, generate content, and predict user behavior.",
    benefits: ["Natural Language Processing", "Automated Workflows", "Predictive Analytics", "Personalized User Journeys"]
  },
  {
    id: 4,
    title: "UI/UX",
    longTitle: "RADICAL USER EXPERIENCE",
    description: "Radical, user-centric brutalist interfaces.",
    icon: PenTool,
    path: "/ui-ux",
    details: "Ugly sells if it works. Beautiful sells if it works. We combine the best of both: striking, unforgettable aesthetics with ruthless usability. We design flows that guide users exactly where you want them.",
    benefits: ["High-Conversion Funnels", "Brand Identity Systems", "Micro-Interactions", "Accessibility First"]
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 1,
    name: "ALEX HYAS",
    role: "FOUNDER / LEAD",
    imageUrl: "https://picsum.photos/id/64/500/500"
  },
  {
    id: 2,
    name: "SARA BLADE",
    role: "CREATIVE DIR.",
    imageUrl: "https://picsum.photos/id/65/500/500"
  },
  {
    id: 3,
    name: "KENJI 01",
    role: "AI ARCHITECT",
    imageUrl: "https://picsum.photos/id/91/500/500"
  }
];

export const STATS: StatItem[] = [
  { id: 1, label: "PROJECTS KILLED", value: 142 },
  { id: 2, label: "AWARDS WON", value: 18 },
  { id: 3, label: "HAPPY CLIENTS", value: 99, suffix: "%" },
  { id: 4, label: "LINES OF CODE", value: 850, suffix: "k+" }
];

export const SOCIALS: SocialLink[] = [
  { id: 1, name: "Twitter", url: "#", icon: Twitter },
  { id: 2, name: "Instagram", url: "#", icon: Instagram },
  { id: 3, name: "LinkedIn", url: "#", icon: Linkedin },
  { id: 4, name: "GitHub", url: "#", icon: Github },
];

export const CONTACT_EMAIL = "hello@hyas.creative";
export const CONTACT_WHATSAPP = "+1 (555) 000-0000";