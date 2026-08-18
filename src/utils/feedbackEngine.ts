/**
 * Client-side interview answer analysis engine.
 * Scores answers across four dimensions using heuristics.
 * Designed to give honest low scores for poor/random answers.
 */

export type Rating = 'Strong' | 'Improving' | 'Needs work';

export interface DimensionScore {
  dimension: string;
  rating: Rating;
  note: string;
}

export interface SessionFeedback {
  dimensions: DimensionScore[];
  strengths: string[];
  improvements: string[];
}

// ── Keyword banks by interview type ──────────────────────────────────────────

const TECH_KEYWORDS: Record<string, string[]> = {
  frontend: [
    'react', 'component', 'virtual dom', 'state management', 'usestate', 'useeffect',
    'usecallback', 'usememo', 'memo', 'reconciliation', 'rerender', 'hydration',
    'bundle', 'tree shaking', 'code splitting', 'lazy load', 'webpack', 'vite',
    'repaint', 'reflow', 'layout shift', 'core web vitals', 'lcp', 'cls', 'inp',
    'debounce', 'throttle', 'event delegation', 'accessibility', 'semantic html',
    'css specificity', 'flexbox', 'grid', 'media query', 'intersection observer',
    'web worker', 'service worker', 'cache', 'prefetch', 'preload',
  ],
  backend: [
    'database index', 'query optimization', 'connection pool', 'transaction',
    'acid', 'base', 'cap theorem', 'eventual consistency', 'strong consistency',
    'rate limiting', 'token bucket', 'sliding window', 'circuit breaker',
    'retry logic', 'idempotent', 'pagination', 'cursor', 'n+1', 'join',
    'replication', 'sharding', 'partitioning', 'horizontal scaling', 'vertical scaling',
    'load balancer', 'reverse proxy', 'message queue', 'pub sub', 'event driven',
    'rest', 'graphql', 'grpc', 'middleware', 'authentication', 'authorization',
    'jwt', 'oauth', 'redis', 'postgres', 'migration', 'orm', 'heap snapshot',
    'memory leak', 'profiling', 'event loop', 'async', 'non-blocking',
  ],
  behavioral: [
    'situation', 'task', 'action', 'result', 'star method',
    'stakeholder', 'cross-functional', 'alignment', 'tradeoff', 'priorit',
    'communic', 'disagree', 'resolved', 'outcome', 'impact', 'delivered',
    'conflict', 'compromise', 'escalate', 'retrospective', 'learned',
    'led', 'mentored', 'coordinated', 'influenced', 'ownership',
  ],
  system_design: [
    'availability', 'reliability', 'scalability', 'latency', 'throughput',
    'cap theorem', 'eventual consistency', 'sharding', 'partitioning',
    'replication', 'load balancer', 'cdn', 'cache invalidation', 'ttl',
    'message queue', 'kafka', 'rabbitmq', 'pub sub', 'event sourcing',
    'microservice', 'api gateway', 'service mesh', 'circuit breaker',
    'read replica', 'write-through', 'write-behind', 'fanout',
    'rate limit', 'back pressure', 'horizontal scaling', 'database design',
    'sql vs nosql', 'normalization', 'denormalization', 'indexing',
  ],
};

// Only genuine structural connectors — NOT everyday words
const STRUCTURE_MARKERS = [
  'first of all', 'to begin with', 'firstly',
  'secondly', 'thirdly', 'next step', 'after that',
  'in conclusion', 'to summarize', 'in summary', 'overall',
  'on the other hand', 'however,', 'that said,',
  'as a result,', 'therefore,', 'consequently,',
  'my approach would be', 'my solution', 'i would start by',
  'the key insight', 'the main tradeoff', 'to solve this',
  'step 1', 'step 2', 'step 3',
];

const SPECIFICITY_MARKERS = [
  'for example,', 'for instance,', 'such as', 'specifically,',
  'concretely,', 'in practice,', 'in my experience',
  'when i worked on', 'i implemented', 'i built', 'we used',
  'at my previous', 'in production', 'real-world',
  'for example when', 'a good example',
];

// Incoherence signals — presence of these in a short answer flags random text
const INCOHERENCE_SIGNALS = [
  /^[a-z]{1,4}\s+[a-z]{1,4}\s+[a-z]{1,4}/,      // very short random words
  /(.)\1{4,}/,                                      // repeated characters (aaaa, ffff)
  /^[\w\s]{1,30}$/,                                 // only one very short sentence
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 1).length;
}

function sentenceCount(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 12).length;
}

function matchCount(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  return keywords.filter((k) => lower.includes(k.toLowerCase())).length;
}

function isLikelyRandom(text: string): boolean {
  const words = text.trim().split(/\s+/);
  const avgLen = words.reduce((sum, w) => sum + w.length, 0) / words.length;
  const uniqueRatio = new Set(words.map((w) => w.toLowerCase())).size / words.length;

  // Very short avg word length with many repeats = random keyboard mashing
  if (avgLen < 3.5 && uniqueRatio < 0.7) return true;

  // Check for repeated character patterns
  if (INCOHERENCE_SIGNALS[1].test(text)) return true;

  return false;
}

// ── Scoring functions ─────────────────────────────────────────────────────────

function scoreClarity(text: string): DimensionScore {
  const words = wordCount(text);
  const sentences = sentenceCount(text);
  const random = isLikelyRandom(text);

  if (random || words < 20) {
    return {
      dimension: 'Clarity',
      rating: 'Needs work',
      note: words < 20
        ? 'Answer is too short — write at least 3–4 complete sentences.'
        : 'Answer appears incoherent. Write in proper sentences explaining your thinking.',
    };
  }
  if (words < 70 || sentences < 3) {
    return {
      dimension: 'Clarity',
      rating: 'Improving',
      note: 'Some clarity present, but expand your answer with more complete sentences.',
    };
  }
  return {
    dimension: 'Clarity',
    rating: 'Strong',
    note: 'Clear and well-developed explanation.',
  };
}

function scoreTechnicalDepth(text: string, type: string): DimensionScore {
  const keywords = TECH_KEYWORDS[type] ?? TECH_KEYWORDS.behavioral;
  const matches = matchCount(text, keywords);
  const random = isLikelyRandom(text);
  const words = wordCount(text);

  if (random || words < 20 || matches === 0) {
    return {
      dimension: 'Technical depth',
      rating: 'Needs work',
      note: matches === 0
        ? 'No relevant technical terms found. Name actual tools, patterns, or mechanisms.'
        : 'Answer doesn\'t demonstrate technical understanding.',
    };
  }
  if (matches <= 3) {
    return {
      dimension: 'Technical depth',
      rating: 'Improving',
      note: `${matches} technical term(s) found — go deeper on trade-offs, mechanisms, and edge cases.`,
    };
  }
  return {
    dimension: 'Technical depth',
    rating: 'Strong',
    note: 'Strong use of relevant technical vocabulary.',
  };
}

function scoreStructure(text: string): DimensionScore {
  const matches = matchCount(text, STRUCTURE_MARKERS);
  const hasNumberedList = /\b(1\.|2\.|3\.|step 1|step 2)/i.test(text);
  const hasMultiParagraphs = text.split(/\n\n+/).filter((p) => p.trim().length > 30).length > 1;
  const random = isLikelyRandom(text);
  const words = wordCount(text);

  if (random || words < 20) {
    return {
      dimension: 'Structure',
      rating: 'Needs work',
      note: 'No discernible structure. Organise your answer: problem → approach → result.',
    };
  }

  const structureScore = matches + (hasNumberedList ? 2 : 0) + (hasMultiParagraphs ? 1 : 0);

  if (structureScore === 0) {
    return {
      dimension: 'Structure',
      rating: 'Needs work',
      note: 'Answer is an unorganised block. Use "first… then… finally" or numbered steps.',
    };
  }
  if (structureScore <= 2) {
    return {
      dimension: 'Structure',
      rating: 'Improving',
      note: 'Some structure visible — signal transitions more clearly between points.',
    };
  }
  return {
    dimension: 'Structure',
    rating: 'Strong',
    note: 'Well-organised and easy to follow.',
  };
}

function scoreSpecificity(text: string): DimensionScore {
  const matches = matchCount(text, SPECIFICITY_MARKERS);
  const hasMetrics = /\d+\s*(ms|seconds|minutes|%|kb|mb|gb|million|thousand|k\b)/i.test(text);
  const random = isLikelyRandom(text);
  const words = wordCount(text);

  if (random || words < 20) {
    return {
      dimension: 'Specificity',
      rating: 'Needs work',
      note: 'No concrete details found. Give a real example, a tool name, or a metric.',
    };
  }

  const specificityScore = matches + (hasMetrics ? 2 : 0);

  if (specificityScore === 0) {
    return {
      dimension: 'Specificity',
      rating: 'Needs work',
      note: 'Answer is too abstract. Add "for example…" with a real scenario or metric.',
    };
  }
  if (specificityScore <= 2) {
    return {
      dimension: 'Specificity',
      rating: 'Improving',
      note: 'One example or detail found — add more concrete specifics.',
    };
  }
  return {
    dimension: 'Specificity',
    rating: 'Strong',
    note: 'Good use of concrete examples and real-world details.',
  };
}

// ── Strength / improvement generators ────────────────────────────────────────

function deriveStrengths(dimensions: DimensionScore[]): string[] {
  const strong = dimensions.filter((d) => d.rating === 'Strong');
  if (strong.length === 0) return ['Attempted to engage with the questions — keep going'];
  return strong.map((d) => {
    switch (d.dimension) {
      case 'Clarity':          return 'Explanation was clear and well-developed';
      case 'Technical depth':  return 'Used relevant technical vocabulary accurately';
      case 'Structure':        return 'Answer was well-organised and easy to follow';
      case 'Specificity':      return 'Supported points with concrete examples or data';
      default:                 return d.note;
    }
  });
}

function deriveImprovements(dimensions: DimensionScore[]): string[] {
  const weak = dimensions.filter((d) => d.rating !== 'Strong');
  if (weak.length === 0) return ['Continue practising to maintain this level'];
  return weak.map((d) => {
    switch (d.dimension) {
      case 'Clarity':
        return d.rating === 'Needs work'
          ? 'Write at least 3–4 complete, coherent sentences per answer'
          : 'Expand with more complete sentences and clearer phrasing';
      case 'Technical depth':
        return d.rating === 'Needs work'
          ? 'Name specific tools, patterns, and concepts relevant to the question'
          : 'Explain the trade-offs and mechanisms — not just what, but why and how';
      case 'Structure':
        return d.rating === 'Needs work'
          ? 'Structure your answer: identify the problem → explain your approach → state the result'
          : 'Use clear transitions (first, then, finally) or numbered steps';
      case 'Specificity':
        return d.rating === 'Needs work'
          ? 'Add at least one concrete example — a project, tool, metric, or real scenario'
          : 'Include more specific data points or examples from real experience';
      default:
        return d.note;
    }
  });
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Analyse an array of answers for a given interview type.
 * All answers are concatenated and scored together holistically.
 */
export function analyseSession(answers: string[], interviewType: string): SessionFeedback {
  const combined = answers.join(' ');

  const dimensions: DimensionScore[] = [
    scoreClarity(combined),
    scoreTechnicalDepth(combined, interviewType),
    scoreStructure(combined),
    scoreSpecificity(combined),
  ];

  return {
    dimensions,
    strengths: deriveStrengths(dimensions),
    improvements: deriveImprovements(dimensions),
  };
}
