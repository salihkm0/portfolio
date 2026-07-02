export interface Project {
  _id?: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: 'web' | 'mobile' | 'other';
  liveUrl?: string;
  githubUrl?: string;
  order: number;
}

export interface Service {
  _id?: string;
  title: string;
  description: string;
  iconName: string;
  order: number;
}

export interface Client {
  _id?: string;
  name: string;
  project: string;
  description: string;
  logoText: string;
  order: number;
}

export interface Experience {
  _id?: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  order: number;
}

export interface Skill {
  _id?: string;
  name: string;
  category: string;
  order: number;
}
