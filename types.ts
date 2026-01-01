
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  techStack: string[];
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  availability: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Bio {
  name: string;
  role: string;
  longBio: string;
  shortBio: string;
  projectsCompleted: number;
  techStackCount: number;
}

export interface PortfolioData {
  bio: Bio;
  projects: Project[];
  skills: Skill[];
  contactInfo: ContactInfo;
  socials: SocialLink[];
}
