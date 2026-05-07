export interface PatternResult {
  pattern: string;
  severity: 'low' | 'moderate' | 'high';
  description: string;
  count: number;
}

export interface EngineResult {
  patterns: PatternResult[];
  score: number;
  summary: string;
  riskLevel: 'low' | 'moderate' | 'high' | 'severe';
}

const PATTERN_RULES = [
  {
    keywords: ['INIT', 'start', 'begin', 'initiate'],
    pattern: 'Task Initiation Deficit',
    threshold: 3,
    description: 'Difficulty starting tasks, often delayed by overthinking or avoidance.',
    weight: -2
  },
  {
    keywords: ['DIST', 'distract', 'interrupt', 'focus'],
    pattern: 'High Distraction Pattern',
    threshold: 3,
    description: 'Frequent attention shifts, environmental sensitivity, difficulty maintaining focus.',
    weight: -1
  },
  {
    keywords: ['EXEC', 'execute', 'complete', 'finish'],
    pattern: 'Execution Difficulty',
    threshold: 3,
    description: 'Tasks are understood but completion is inconsistent.',
    weight: -2
  },
  {
    keywords: ['MEM', 'memory', 'forget', 'remember'],
    pattern: 'Working Memory Gap',
    threshold: 2,
    description: 'Information is lost between intention and action.',
    weight: -2
  },
  {
    keywords: ['TIME', 'time', 'late', 'deadline'],
    pattern: 'Time Blindness',
    threshold: 2,
    description: 'Difficulty perceiving time passage, leading to missed deadlines.',
    weight: -1
  },
  {
    keywords: ['EMO', 'emotion', 'frustrat', 'overwhelm'],
    pattern: 'Emotional Dysregulation',
    threshold: 2,
    description: 'Emotional responses interfere with task execution.',
    weight: -2
  },
  {
    keywords: ['ORG', 'organiz', 'plan', 'structure'],
    pattern: 'Organization Deficit',
    threshold: 2,
    description: 'Difficulty maintaining systems, planning, and structuring tasks.',
    weight: -1
  },
  {
    keywords: ['HYPER', 'hyper', 'restless', 'impuls'],
    pattern: 'Hyperactivity/Impulsivity',
    threshold: 2,
    description: 'Physical restlessness or impulsive decision-making.',
    weight: -1
  }
];

export function detectPatterns(selectedMarks: string[]): PatternResult[] {
  const patterns: PatternResult[] = [];

  for (const rule of PATTERN_RULES) {
    const matches = selectedMarks.filter(mark =>
      rule.keywords.some(keyword =>
        mark.toLowerCase().includes(keyword.toLowerCase())
      )
    );

    if (matches.length >= rule.threshold) {
      const severity = matches.length >= rule.threshold * 2
        ? 'high'
        : matches.length >= rule.threshold * 1.5
          ? 'moderate'
          : 'low';

      patterns.push({
        pattern: rule.pattern,
        severity,
        description: rule.description,
        count: matches.length
      });
    }
  }

  return patterns.sort((a, b) => b.count - a.count);
}

export function calculateScore(selectedMarks: string[]): number {
  let score = 100;

  for (const mark of selectedMarks) {
    const lowerMark = mark.toLowerCase();

    for (const rule of PATTERN_RULES) {
      if (rule.keywords.some(k => lowerMark.includes(k.toLowerCase()))) {
        score += rule.weight;
        break;
      }
    }
  }

  return Math.max(0, Math.min(100, score));
}

export function generateSummary(patterns: PatternResult[]): string {
  if (patterns.length === 0) {
    return 'No significant behavioral patterns detected. Continue monitoring for more accurate insights.';
  }

  const highSeverity = patterns.filter(p => p.severity === 'high');
  const moderate = patterns.filter(p => p.severity === 'moderate');

  if (highSeverity.length > 0) {
    const primary = highSeverity[0];
    return `Primary concern: ${primary.pattern}. ${primary.description} This pattern appears frequently and may require focused intervention strategies.`;
  }

  if (moderate.length > 0) {
    const primary = moderate[0];
    return `Notable pattern: ${primary.pattern}. ${primary.description} Monitoring and targeted strategies recommended.`;
  }

  const primary = patterns[0];
  return `Emerging pattern: ${primary.pattern}. ${primary.description} Continue tracking to establish clearer trends.`;
}

export function getRiskLevel(score: number, patterns: PatternResult[]): 'low' | 'moderate' | 'high' | 'severe' {
  const highCount = patterns.filter(p => p.severity === 'high').length;

  if (score < 40 || highCount >= 3) return 'severe';
  if (score < 60 || highCount >= 2) return 'high';
  if (score < 80 || highCount >= 1) return 'moderate';
  return 'low';
}

export function analyzeMarks(selectedMarks: string[]): EngineResult {
  const patterns = detectPatterns(selectedMarks);
  const score = calculateScore(selectedMarks);
  const summary = generateSummary(patterns);
  const riskLevel = getRiskLevel(score, patterns);

  return { patterns, score, summary, riskLevel };
}
