// Interview types and questions data for the interactive demo

export interface InterviewType {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export interface InterviewQuestion {
  id: number;
  question: string;
  hint?: string;
}

export interface FeedbackItem {
  dimension: string;
  rating: 'Strong' | 'Improving' | 'Needs work';
  note: string;
}

export const interviewTypes: InterviewType[] = [
  {
    id: 'frontend',
    label: 'Frontend Developer',
    description: 'React, CSS, browser APIs, performance',
    icon: '⚛',
  },
  {
    id: 'backend',
    label: 'Backend Engineer',
    description: 'APIs, databases, system internals',
    icon: '⚙',
  },
  {
    id: 'behavioral',
    label: 'Behavioral',
    description: 'Leadership, conflict, collaboration',
    icon: '💬',
  },
  {
    id: 'system_design',
    label: 'System Design',
    description: 'Scalability, architecture, trade-offs',
    icon: '🏗',
  },
];

export const questionSets: Record<string, InterviewQuestion[]> = {
  frontend: [
    {
      id: 1,
      question: 'How would you optimize a React application experiencing slow renders?',
      hint: 'Think about memoization, virtualization, and component boundaries.',
    },
    {
      id: 2,
      question: 'Explain the difference between controlled and uncontrolled components in React.',
      hint: 'Consider state ownership and form handling.',
    },
    {
      id: 3,
      question: 'How does the browser\'s event loop work, and why does it matter for UI responsiveness?',
      hint: 'Think about the call stack, task queue, and microtasks.',
    },
    {
      id: 4,
      question: 'What strategies would you use to improve a website\'s Core Web Vitals score?',
      hint: 'LCP, CLS, and INP are the key metrics.',
    },
  ],
  backend: [
    {
      id: 1,
      question: 'How would you design a rate-limiting system for a public API?',
      hint: 'Consider sliding windows, token buckets, and distributed state.',
    },
    {
      id: 2,
      question: 'Explain the difference between SQL transactions and eventual consistency.',
      hint: 'Think about ACID vs. BASE trade-offs.',
    },
    {
      id: 3,
      question: 'How would you handle database migrations with zero downtime?',
      hint: 'Consider expand-contract patterns and blue-green deployments.',
    },
    {
      id: 4,
      question: 'Walk me through how you would debug a memory leak in a Node.js service.',
      hint: 'Think about heap snapshots, event listener cleanup, and profiling tools.',
    },
  ],
  behavioral: [
    {
      id: 1,
      question: 'Tell me about a time you had to push back on a technical decision made by your manager.',
      hint: 'Use a specific example and explain your reasoning process.',
    },
    {
      id: 2,
      question: 'Describe a project where you had to balance technical debt against shipping new features.',
      hint: 'Focus on how you communicated trade-offs to stakeholders.',
    },
    {
      id: 3,
      question: 'How do you handle disagreement with a colleague about the right technical approach?',
      hint: 'Think about how you build consensus without sacrificing quality.',
    },
    {
      id: 4,
      question: 'Tell me about the most technically complex project you\'ve worked on. What made it hard?',
      hint: 'Be specific — vague answers rarely land well.',
    },
  ],
  system_design: [
    {
      id: 1,
      question: 'Design a URL shortener service like bit.ly that can handle 1 billion links.',
      hint: 'Start with requirements, then move to storage and read path.',
    },
    {
      id: 2,
      question: 'How would you design a real-time collaborative document editor?',
      hint: 'Consider operational transforms or CRDTs for conflict resolution.',
    },
    {
      id: 3,
      question: 'Design a notification system that supports email, push, and SMS at scale.',
      hint: 'Think about fan-out strategies and delivery guarantees.',
    },
    {
      id: 4,
      question: 'How would you build a search autocomplete system for a large e-commerce platform?',
      hint: 'Consider trie structures, caching, and personalization signals.',
    },
  ],
};

export const sampleFeedback: FeedbackItem[] = [
  { dimension: 'Clarity', rating: 'Strong', note: 'Your answer was easy to follow' },
  { dimension: 'Technical depth', rating: 'Improving', note: 'Could go deeper on trade-offs' },
  { dimension: 'Structure', rating: 'Strong', note: 'Good use of concrete examples' },
];

export const sampleStrengths = [
  'Clear, structured explanation',
  'Good use of concrete vocabulary',
  'Addressed the core question directly',
];

export const sampleImprovements = [
  'Explain trade-offs more explicitly',
  'Give a concrete real-world example',
  'Discuss edge cases and failure modes',
];
