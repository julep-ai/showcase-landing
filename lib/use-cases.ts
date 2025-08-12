import { UseCase } from './types';

export const useCases: UseCase[] = [
  {
    id: 'julep-assistant',
    title: 'Julep AI Assistant',
    description: 'Interactive documentation assistant with RAG capabilities. Self-improving through feedback loops, helps with writing workflows, debugging, and understanding Julep concepts.',
    category: 'automation',
    techStack: ['Julep SDK', 'Chainlit', 'Python', 'RAG'],
    demoUrl: '/julep-assistant',
    githubUrl: 'https://github.com/julep-ai/julep-assistant',
    status: 'live',
    featured: true,
    icon: '🤖'
  },
  {
    id: 'hacker-news-generator',
    title: 'Hacker News Newsletter Generator',
    description: 'AI-powered tool that discovers and summarizes HackerNews stories based on your technology interests. Get personalized tech news digests.',
    category: 'content',
    techStack: ['Julep SDK', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    demoUrl: '/hacker-news',
    githubUrl: 'https://github.com/julep-ai/hacker-news-newsletter-generator',
    status: 'live',
    featured: true,
    icon: '📰'
  },
  {
    id: 'github-trending-newsletter',
    title: 'GitHub Trending Newsletter',
    description: 'Personalized newsletter that monitors GitHub for trending repositories and new releases. Daily scanning across 50+ languages with growth metrics.',
    category: 'content',
    techStack: ['Julep SDK', 'Python', 'GitHub API', 'Email Service'],
    demoUrl: '/github-newsletter',
    status: 'coming-soon',
    icon: '📊'
  },
  {
    id: 'ai-code-reviewer',
    title: 'AI Code Review Assistant',
    description: 'Comprehensive code review feedback on pull requests like a senior developer. Supports multiple languages and detects security vulnerabilities.',
    category: 'automation',
    techStack: ['Julep SDK', 'Node.js', 'Git API', 'OWASP'],
    demoUrl: '/code-reviewer',
    status: 'beta',
    icon: '🔍'
  },
  {
    id: 'customer-feedback-analyzer',
    title: 'Customer Feedback Intelligence',
    description: 'Analyzes customer feedback from multiple channels to generate actionable insights. Supports 50+ languages with sentiment tracking.',
    category: 'analysis',
    techStack: ['Julep SDK', 'Python', 'NLP', 'Analytics'],
    demoUrl: '/feedback-analyzer',
    status: 'coming-soon',
    icon: '📈'
  },
  {
    id: 'content-creation-engine',
    title: 'Content Creation Engine',
    description: 'Creates, schedules, and publishes social media content while maintaining brand consistency. Multi-platform with AI-generated visuals.',
    category: 'content',
    techStack: ['Julep SDK', 'React', 'Social APIs', 'AI Images'],
    demoUrl: '/content-engine',
    status: 'beta',
    icon: '✍️'
  },
  {
    id: 'smart-meeting-scheduler',
    title: 'Smart Meeting Scheduler',
    description: 'AI scheduling assistant with natural language understanding. Handles complex coordination across multiple calendars and timezones.',
    category: 'automation',
    techStack: ['Julep SDK', 'TypeScript', 'Calendar APIs', 'NLU'],
    demoUrl: '/meeting-scheduler',
    status: 'coming-soon',
    icon: '📅'
  },
  {
    id: 'social-media-manager',
    title: 'AI Social Media Manager',
    description: 'Maintains brand presence across platforms with automated responses, content optimization, and competitor analysis.',
    category: 'automation',
    techStack: ['Julep SDK', 'Next.js', 'Social APIs', 'Analytics'],
    demoUrl: '/social-manager',
    status: 'coming-soon',
    icon: '💬'
  },
  {
    id: 'market-intelligence-tracker',
    title: 'Market Intelligence Tracker',
    description: 'Monitors market trends, competitor activities, and industry news to provide strategic insights and early warnings.',
    category: 'analysis',
    techStack: ['Julep SDK', 'Python', 'Web Scraping', 'ML'],
    demoUrl: '/market-tracker',
    status: 'coming-soon',
    icon: '🎯'
  }
];

export const categories = {
  content: { name: 'Content Generation', color: 'blue' },
  data: { name: 'Data Processing', color: 'green' },
  automation: { name: 'Automation', color: 'purple' },
  analysis: { name: 'Analysis', color: 'orange' }
} as const;