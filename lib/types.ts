export interface UseCase {
  id: string;
  title: string;
  description: string;
  category: 'content' | 'data' | 'automation' | 'analysis';
  techStack: string[];
  demoUrl: string;
  githubUrl?: string;
  status: 'live' | 'beta' | 'coming-soon';
  featured?: boolean;
  icon?: string;
}