import { LucideIcon } from "lucide-react";

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

export interface StatItem {
  id: number;
  label: string;
  value: number;
  suffix?: string;
}

export interface SocialLink {
  id: number;
  name: string;
  url: string;
  icon: LucideIcon;
}