export type NavTab = 'hub' | 'builds' | 'stack' | 'log';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  github: string;
  bio: string;
  skills: string[];
  specialty: string;
}

export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'Web Development' | 'Backend Logic' | 'Fullstack' | 'AI & Systems';
  techStack: string[];
  imageUrl: string;
  featured: boolean;
  demoUrl?: string;
  repoUrl?: string;
  highlights: string[];
  codeSnippet: string;
  dbSchema?: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Language' | 'Tool';
  icon: string; // Material Symbol or SVG icon name
  proficiency: number; // percentage 0-100
  experience: string;
  desc: string;
  codeExample: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'WARN' | 'EXEC';
  subsystem: string;
  message: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
