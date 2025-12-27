import { EngagementStrategy } from '@/types';

export const engagementStrategies: EngagementStrategy[] = [
  {
    id: 'inquiry-1',
    type: 'inquiry-based',
    title: 'Historical Mystery Investigation',
    description: 'Students become history detectives solving compelling questions like "Why did ancient civilizations collapse?"',
    duration: 45,
    targetLearningStyles: ['visual', 'kinesthetic'],
    difficulty: 'medium',
    materials: ['Investigation worksheet', 'Evidence cards', 'Timeline template'],
    instructions: [
      'Present the compelling question to the class',
      'Distribute evidence packets to student groups',
      'Students analyze clues and form hypotheses',
      'Groups present their findings to the class',
      'Class discussion to evaluate different theories'
    ],
    gamificationPoints: 50,
    icon: '🔍'
  },
  {
    id: 'inquiry-2',
    type: 'inquiry-based',
    title: 'What If? Historical Scenarios',
    description: 'Explore counterfactual history: What if the American Revolution failed?',
    duration: 30,
    targetLearningStyles: ['auditory', 'reading-writing'],
    difficulty: 'challenging',
    materials: ['Scenario cards', 'Decision tree template'],
    instructions: [
      'Introduce the historical event and its outcome',
      'Present the "What if?" alternative scenario',
      'Students brainstorm potential consequences',
      'Create decision trees showing ripple effects',
      'Discuss historical causation and contingency'
    ],
    gamificationPoints: 60,
    icon: '🤔'
  },
  {
    id: 'primary-1',
    type: 'primary-sources',
    title: 'Letters from the Past',
    description: 'Analyze authentic historical letters to understand perspectives and experiences',
    duration: 40,
    targetLearningStyles: ['reading-writing', 'visual'],
    difficulty: 'medium',
    materials: ['Primary source letters', 'Analysis worksheet', 'Historical context cards'],
    instructions: [
      'Provide background context for the letter',
      'Students read the letter independently',
      'Complete SOAP analysis (Speaker, Occasion, Audience, Purpose)',
      'Identify historical thinking skills used',
      'Connect letter content to broader historical themes'
    ],
    gamificationPoints: 40,
    icon: '📜'
  },
  {
    id: 'primary-2',
    type: 'primary-sources',
    title: 'Artifact Analysis Challenge',
    description: 'Examine historical artifacts (maps, photos, objects) to draw conclusions',
    duration: 35,
    targetLearningStyles: ['visual', 'kinesthetic'],
    difficulty: 'easy',
    materials: ['Artifact images or replicas', 'Analysis forms', 'Magnifying glasses'],
    instructions: [
      'Present artifact without context',
      'Students make observations (5 senses approach)',
      'Generate questions about the artifact',
      'Research to find answers',
      'Present findings and historical significance'
    ],
    gamificationPoints: 35,
    icon: '🏺'
  },
  {
    id: 'group-1',
    type: 'group-activity',
    title: 'Historical Jigsaw',
    description: 'Each student masters one piece of a historical puzzle and teaches others',
    duration: 50,
    targetLearningStyles: ['auditory', 'reading-writing', 'kinesthetic'],
    difficulty: 'medium',
    materials: ['Topic readings', 'Expert group guides', 'Teaching templates'],
    instructions: [
      'Divide topic into 4-5 subtopics',
      'Students join expert groups to master their piece',
      'Return to home groups to teach their expertise',
      'Complete collaborative assessment',
      'Award points for teaching quality'
    ],
    gamificationPoints: 55,
    icon: '🧩'
  },
  {
    id: 'group-2',
    type: 'group-activity',
    title: 'Historical Debate',
    description: 'Take sides on historical controversies and defend positions with evidence',
    duration: 45,
    targetLearningStyles: ['auditory', 'reading-writing'],
    difficulty: 'challenging',
    materials: ['Debate rubric', 'Evidence packets', 'Timer'],
    instructions: [
      'Introduce debate topic and assign positions',
      'Research and preparation time',
      'Opening statements from each side',
      'Rebuttal rounds',
      'Closing arguments and class vote'
    ],
    gamificationPoints: 70,
    icon: '⚖️'
  },
  {
    id: 'close-reading-1',
    type: 'close-reading',
    title: 'Document Detective',
    description: 'Deep annotation of historical documents identifying bias, perspective, and purpose',
    duration: 40,
    targetLearningStyles: ['reading-writing', 'visual'],
    difficulty: 'challenging',
    materials: ['Annotated documents', 'Color-coded markers', 'Analysis guide'],
    instructions: [
      'First read: Identify main idea and unknown terms',
      'Second read: Mark claims and evidence',
      'Third read: Identify bias and perspective',
      'Complete analysis worksheet',
      'Share findings with partner'
    ],
    gamificationPoints: 45,
    icon: '📖'
  },
  {
    id: 'close-reading-2',
    type: 'close-reading',
    title: 'Perspective Comparison',
    description: 'Compare multiple accounts of the same event from different viewpoints',
    duration: 50,
    targetLearningStyles: ['reading-writing', 'visual'],
    difficulty: 'challenging',
    materials: ['Multiple source documents', 'Comparison chart', 'Venn diagram template'],
    instructions: [
      'Read primary account and note key details',
      'Read secondary account and note differences',
      'Create Venn diagram of similarities/differences',
      'Analyze why perspectives differ',
      'Write synthesis paragraph'
    ],
    gamificationPoints: 55,
    icon: '👁️'
  },
  {
    id: 'writing-1',
    type: 'argumentative-writing',
    title: 'Historical Thesis Builder',
    description: 'Scaffold evidence-based argument writing with claim-evidence-reasoning',
    duration: 55,
    targetLearningStyles: ['reading-writing'],
    difficulty: 'challenging',
    materials: ['Thesis template', 'Evidence organizer', 'Peer review checklist'],
    instructions: [
      'Review the historical question',
      'Brainstorm possible positions',
      'Select evidence from sources',
      'Draft claim-evidence-reasoning paragraphs',
      'Peer review and revision'
    ],
    gamificationPoints: 65,
    icon: '✍️'
  },
  {
    id: 'writing-2',
    type: 'argumentative-writing',
    title: 'Quick Write Response',
    description: 'Timed short response practice for developing fluency in historical writing',
    duration: 20,
    targetLearningStyles: ['reading-writing'],
    difficulty: 'medium',
    materials: ['Prompt cards', 'Timer', 'Response template'],
    instructions: [
      'Review the prompt (2 minutes)',
      'Outline response (3 minutes)',
      'Write response (10 minutes)',
      'Self-assessment using rubric (5 minutes)',
      'Partner share and feedback'
    ],
    gamificationPoints: 25,
    icon: '⚡'
  },
  {
    id: 'chrono-1',
    type: 'chronological-thinking',
    title: 'Living Timeline',
    description: 'Students become historical events and arrange themselves chronologically',
    duration: 30,
    targetLearningStyles: ['kinesthetic', 'visual'],
    difficulty: 'easy',
    materials: ['Event cards', 'Date signs', 'Connection strings'],
    instructions: [
      'Distribute event cards to students',
      'Students research their event briefly',
      'Arrange in chronological order',
      'Discuss cause-effect connections',
      'Use strings to show relationships'
    ],
    gamificationPoints: 30,
    icon: '📅'
  },
  {
    id: 'chrono-2',
    type: 'chronological-thinking',
    title: 'Migration Mapping',
    description: 'Create interactive maps showing historical movement patterns',
    duration: 45,
    targetLearningStyles: ['visual', 'kinesthetic'],
    difficulty: 'medium',
    materials: ['Base maps', 'Colored markers', 'Push pins and string'],
    instructions: [
      'Identify migration or movement to map',
      'Research routes and timeline',
      'Mark starting and ending points',
      'Draw routes with annotations',
      'Present map and explain patterns'
    ],
    gamificationPoints: 50,
    icon: '🗺️'
  },
  {
    id: 'cross-1',
    type: 'cross-disciplinary',
    title: 'Geography & Power',
    description: 'Analyze how geographic features shaped historical civilizations and conflicts',
    duration: 45,
    targetLearningStyles: ['visual', 'reading-writing'],
    difficulty: 'medium',
    materials: ['Topographic maps', 'Resource charts', 'Analysis questions'],
    instructions: [
      'Study geographic features of the region',
      'Identify natural resources and barriers',
      'Hypothesize how geography affected development',
      'Compare with historical evidence',
      'Present geographic analysis'
    ],
    gamificationPoints: 45,
    icon: '🌍'
  },
  {
    id: 'cross-2',
    type: 'cross-disciplinary',
    title: 'Civics Connection',
    description: 'Connect historical events to modern civic principles and current events',
    duration: 40,
    targetLearningStyles: ['reading-writing', 'auditory'],
    difficulty: 'challenging',
    materials: ['Current event articles', 'Historical source documents', 'Comparison template'],
    instructions: [
      'Review historical event or principle',
      'Read related current event',
      'Identify connections and parallels',
      'Discuss implications for citizenship',
      'Create "Then and Now" presentation'
    ],
    gamificationPoints: 55,
    icon: '🏛️'
  }
];

export const getStrategiesByType = (type: EngagementStrategy['type']) => 
  engagementStrategies.filter(s => s.type === type);

export const getStrategiesByLearningStyle = (style: string) =>
  engagementStrategies.filter(s => s.targetLearningStyles.includes(style as any));

export const getStrategiesByDifficulty = (difficulty: EngagementStrategy['difficulty']) =>
  engagementStrategies.filter(s => s.difficulty === difficulty);
