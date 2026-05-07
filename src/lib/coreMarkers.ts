export interface MarkerCategory {
  id: string;
  name: string;
  description: string;
  marks: string[];
}

export const coreCategories: MarkerCategory[] = [
  {
    id: 'exec-init',
    name: 'Task Initiation',
    description: 'Markers related to starting tasks and overcoming initial resistance',
    marks: [
      'INIT-001: Delayed task start despite understanding requirements',
      'INIT-002: Waiting for external pressure to begin',
      'INIT-003: Excessive preparation before starting',
      'INIT-004: Starting multiple tasks without completing any',
      'INIT-005: Avoidance of unfamiliar tasks',
      'INIT-006: Procrastination on high-priority items',
      'INIT-007: Difficulty transitioning from planning to action',
      'INIT-008: Paralysis when facing complex tasks',
      'INIT-009: Requiring perfect conditions to begin',
      'INIT-010: Last-minute task initiation pattern',
      'INIT-011: Fear of failure preventing start',
      'INIT-012: Overthinking task approach',
      'INIT-013: Distraction during pre-task phase',
      'INIT-014: Energy depletion before beginning',
      'INIT-015: Task switching as avoidance'
    ]
  },
  {
    id: 'exec-sustain',
    name: 'Sustained Attention',
    description: 'Markers for maintaining focus over time',
    marks: [
      'DIST-001: Focus breaks within 10 minutes',
      'DIST-002: Environmental distraction sensitivity',
      'DIST-003: Internal thought interruption',
      'DIST-004: Device-triggered attention loss',
      'DIST-005: Conversation drift during discussions',
      'DIST-006: Reading comprehension gaps from wandering',
      'DIST-007: Missed verbal instructions',
      'DIST-008: Selective attention to interesting topics only',
      'DIST-009: Hyperfocus followed by complete disengagement',
      'DIST-010: Background noise interference',
      'DIST-011: Visual distraction from movement',
      'DIST-012: Thought tangent following',
      'DIST-013: Notification-driven attention breaks',
      'DIST-014: Fatigue-induced focus loss',
      'DIST-015: Emotional state affecting attention'
    ]
  },
  {
    id: 'exec-complete',
    name: 'Task Completion',
    description: 'Markers for finishing tasks and closing loops',
    marks: [
      'EXEC-001: Tasks left 80-90% complete',
      'EXEC-002: Abandonment at final steps',
      'EXEC-003: Quality drop near completion',
      'EXEC-004: Forgetting to submit completed work',
      'EXEC-005: Missing final review steps',
      'EXEC-006: Incomplete follow-through on decisions',
      'EXEC-007: Projects stalled at final phase',
      'EXEC-008: Inability to close open loops',
      'EXEC-009: Perfectionism blocking completion',
      'EXEC-010: Energy crash before finish line',
      'EXEC-011: New task distraction from current completion',
      'EXEC-012: Deadline-only completion pattern',
      'EXEC-013: Partial task submission',
      'EXEC-014: Missing handoff communications',
      'EXEC-015: Failure to verify completion'
    ]
  },
  {
    id: 'memory',
    name: 'Working Memory',
    description: 'Markers for holding and manipulating information',
    marks: [
      'MEM-001: Forgetting task mid-execution',
      'MEM-002: Lost conversation context',
      'MEM-003: Repeated information requests',
      'MEM-004: Misplaced items daily',
      'MEM-005: Forgotten appointments despite calendar',
      'MEM-006: Name recall difficulty',
      'MEM-007: Instructions requiring multiple repetitions',
      'MEM-008: Mental note failure',
      'MEM-009: Sequence step skipping',
      'MEM-010: Recent conversation amnesia',
      'MEM-011: Password reset frequency',
      'MEM-012: Errand forgetting',
      'MEM-013: Meeting content loss',
      'MEM-014: Task list dependency',
      'MEM-015: Mid-sentence thought loss'
    ]
  },
  {
    id: 'time',
    name: 'Time Perception',
    description: 'Markers for understanding and managing time',
    marks: [
      'TIME-001: Chronic lateness pattern',
      'TIME-002: Time estimation failure',
      'TIME-003: Hours passing unnoticed',
      'TIME-004: Deadline surprise',
      'TIME-005: Morning routine chaos',
      'TIME-006: Transition time underestimation',
      'TIME-007: Schedule overcommitment',
      'TIME-008: Buffer time elimination',
      'TIME-009: Last-minute rushing pattern',
      'TIME-010: Time anxiety without action',
      'TIME-011: Clock watching ineffectiveness',
      'TIME-012: Project timeline miscalculation',
      'TIME-013: Wait time intolerance',
      'TIME-014: Future event planning difficulty',
      'TIME-015: Present moment time blindness'
    ]
  },
  {
    id: 'emotion',
    name: 'Emotional Regulation',
    description: 'Markers for managing emotional responses',
    marks: [
      'EMO-001: Frustration intensity disproportionate to trigger',
      'EMO-002: Rapid mood shifts',
      'EMO-003: Rejection sensitivity response',
      'EMO-004: Criticism overwhelm',
      'EMO-005: Excitement leading to poor decisions',
      'EMO-006: Anxiety spiral from small setbacks',
      'EMO-007: Emotional flooding during stress',
      'EMO-008: Boredom intolerance',
      'EMO-009: Impatience with slow processes',
      'EMO-010: Emotional recovery delay',
      'EMO-011: Guilt amplification',
      'EMO-012: Shame response to minor errors',
      'EMO-013: Emotional masking exhaustion',
      'EMO-014: Sensory overwhelm emotional response',
      'EMO-015: Anticipatory anxiety pattern'
    ]
  },
  {
    id: 'organization',
    name: 'Organization & Planning',
    description: 'Markers for structuring tasks and environments',
    marks: [
      'ORG-001: Physical space disorganization',
      'ORG-002: Digital file chaos',
      'ORG-003: Priority identification failure',
      'ORG-004: System creation without maintenance',
      'ORG-005: Category confusion',
      'ORG-006: Sequential planning difficulty',
      'ORG-007: Resource gathering gaps',
      'ORG-008: Backup plan absence',
      'ORG-009: Delegation resistance',
      'ORG-010: Project scope creep',
      'ORG-011: Tool/system hopping',
      'ORG-012: Routine establishment failure',
      'ORG-013: Meal/activity planning gaps',
      'ORG-014: Financial organization difficulty',
      'ORG-015: Document management chaos'
    ]
  },
  {
    id: 'hyperactivity',
    name: 'Hyperactivity & Impulsivity',
    description: 'Markers for restlessness and impulsive behavior',
    marks: [
      'HYPER-001: Physical restlessness in seated positions',
      'HYPER-002: Verbal interruption pattern',
      'HYPER-003: Impulsive purchase decisions',
      'HYPER-004: Thought blurting without filter',
      'HYPER-005: Activity need despite fatigue',
      'HYPER-006: Risk-taking without assessment',
      'HYPER-007: Conversation topic jumping',
      'HYPER-008: Inability to relax intentionally',
      'HYPER-009: Fidgeting/movement need',
      'HYPER-010: Quick decision regret pattern',
      'HYPER-011: Interrupting others mid-sentence',
      'HYPER-012: Difficulty waiting turn',
      'HYPER-013: Restless leg/body movement',
      'HYPER-014: Speaking fast under pressure',
      'HYPER-015: Action before complete understanding'
    ]
  },
  {
    id: 'social',
    name: 'Social & Communication',
    description: 'Markers for interpersonal interactions',
    marks: [
      'SOC-001: Social cue misreading',
      'SOC-002: Oversharing personal information',
      'SOC-003: Conversation domination',
      'SOC-004: Response formulating instead of listening',
      'SOC-005: Social energy rapid depletion',
      'SOC-006: Awkward silence discomfort',
      'SOC-007: Misinterpreted tone/intent',
      'SOC-008: Social commitment avoidance',
      'SOC-009: Friendship maintenance difficulty',
      'SOC-010: Group setting overwhelm',
      'SOC-011: Delayed text/message responses',
      'SOC-012: Social masking fatigue',
      'SOC-013: Conflict avoidance pattern',
      'SOC-014: People-pleasing as coping',
      'SOC-015: Difficulty reading room dynamics'
    ]
  },
  {
    id: 'sleep-energy',
    name: 'Sleep & Energy',
    description: 'Markers for rest and energy management',
    marks: [
      'ENERGY-001: Morning activation difficulty',
      'ENERGY-002: Afternoon energy crash',
      'ENERGY-003: Racing thoughts at bedtime',
      'ENERGY-004: Irregular sleep schedule',
      'ENERGY-005: Revenge bedtime procrastination',
      'ENERGY-006: Energy inconsistency unpredictability',
      'ENERGY-007: Caffeine dependency pattern',
      'ENERGY-008: Post-meal fatigue',
      'ENERGY-009: Hyperfocus energy drain',
      'ENERGY-010: Recovery time after social events',
      'ENERGY-011: Decision fatigue accumulation',
      'ENERGY-012: Weekend crash pattern',
      'ENERGY-013: Exercise motivation inconsistency',
      'ENERGY-014: Sensory overstimulation fatigue',
      'ENERGY-015: Mental exhaustion despite rest'
    ]
  }
];

export function searchMarkers(query: string): MarkerCategory[] {
  if (!query.trim()) return coreCategories;

  const lowerQuery = query.toLowerCase();

  return coreCategories.map(cat => ({
    ...cat,
    marks: cat.marks.filter(m =>
      m.toLowerCase().includes(lowerQuery)
    )
  })).filter(cat => cat.marks.length > 0);
}

export function getAllMarks(): string[] {
  return coreCategories.flatMap(cat => cat.marks);
}

export function getMarksByCategory(categoryId: string): string[] {
  const category = coreCategories.find(c => c.id === categoryId);
  return category ? category.marks : [];
}
