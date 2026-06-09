export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  role: string;
  features: string[];
  type: 'WebGL' | 'Mobile' | 'Idle' | 'Racing' | 'Blockchain';
  downloadSize: string;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[];
}

export interface Award {
  title: string;
  year: string;
  description?: string;
}

export interface Education {
  school: string;
  major: string;
  period: string;
  gpa: string;
  location: string;
}
