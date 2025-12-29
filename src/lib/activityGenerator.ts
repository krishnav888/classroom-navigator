// Generates differentiated activities for each quartile based on a topic

export interface GeneratedActivity {
  quartile: 'struggling' | 'developing' | 'proficient' | 'advanced';
  title: string;
  description: string;
  learning_styles: string[];
  duration: number;
  materials: string[];
  instructions: string[];
}

const activityTemplates = {
  struggling: {
    prefixes: ['Guided', 'Scaffolded', 'Supported', 'Step-by-Step', 'Visual'],
    types: ['Timeline Matching', 'Picture Sort', 'Vocabulary Cards', 'Graphic Organizer', 'Partner Reading'],
    learningStyles: ['Visual', 'Kinesthetic'],
    durationRange: [15, 25],
    instructionStyle: 'scaffolded',
  },
  developing: {
    prefixes: ['Structured', 'Collaborative', 'Guided', 'Interactive', 'Paired'],
    types: ['Cause & Effect Chart', 'Compare & Contrast', 'Group Discussion', 'Jigsaw Reading', 'Note-Taking'],
    learningStyles: ['Visual', 'Reading-Writing'],
    durationRange: [25, 35],
    instructionStyle: 'structured',
  },
  proficient: {
    prefixes: ['Independent', 'Analytical', 'Critical', 'Research-Based', 'Comprehensive'],
    types: ['Primary Source Analysis', 'Essay Writing', 'Document Study', 'Research Project', 'Debate Prep'],
    learningStyles: ['Reading-Writing', 'Auditory'],
    durationRange: [30, 40],
    instructionStyle: 'independent',
  },
  advanced: {
    prefixes: ['Extended', 'Creative', 'In-Depth', 'Challenging', 'Open-Ended'],
    types: ['Historical Debate', 'Research Paper', 'Presentation', 'Simulation', 'Creative Writing'],
    learningStyles: ['Reading-Writing', 'Auditory', 'Kinesthetic'],
    durationRange: [40, 50],
    instructionStyle: 'exploratory',
  },
};

const generateInstructions = (quartile: string, topic: string): string[] => {
  const baseInstructions: Record<string, string[]> = {
    struggling: [
      `Review the vocabulary words related to ${topic}`,
      'Work with your partner to match terms to definitions',
      'Use the provided graphic organizer to take notes',
      'Ask for help if you get stuck on any section',
      'Complete the exit ticket before leaving',
    ],
    developing: [
      `Read the assigned text about ${topic}`,
      'Highlight key events and important dates',
      'Complete the cause and effect chart with your group',
      'Discuss your findings with your table partners',
      'Write a short summary paragraph',
    ],
    proficient: [
      `Analyze the primary source documents about ${topic}`,
      'Identify the author\'s perspective and bias',
      'Compare multiple sources to form conclusions',
      'Write a thesis statement based on your analysis',
      'Support your argument with evidence from the text',
    ],
    advanced: [
      `Research multiple perspectives on ${topic}`,
      'Create an original argument or interpretation',
      'Prepare a presentation or debate position',
      'Incorporate outside sources and citations',
      'Present your findings to the class for discussion',
    ],
  };
  return baseInstructions[quartile] || baseInstructions.developing;
};

const generateMaterials = (quartile: string): string[] => {
  const baseMaterials: Record<string, string[]> = {
    struggling: ['Graphic organizer', 'Vocabulary cards', 'Color-coded notes', 'Visual aids'],
    developing: ['Textbook', 'Highlighters', 'Note paper', 'Group worksheet'],
    proficient: ['Primary source documents', 'Analysis worksheet', 'Notebook', 'Pen'],
    advanced: ['Research materials', 'Computer access', 'Presentation tools', 'Citation guide'],
  };
  return baseMaterials[quartile] || baseMaterials.developing;
};

export function generateActivitiesForEvent(
  calendarEventId: string,
  topic: string
): GeneratedActivity[] {
  const quartiles: Array<'struggling' | 'developing' | 'proficient' | 'advanced'> = [
    'struggling',
    'developing',
    'proficient',
    'advanced',
  ];

  // Generate ONE base activity using the 'developing' template as default
  const baseTemplate = activityTemplates.developing;
  const prefix = baseTemplate.prefixes[Math.floor(Math.random() * baseTemplate.prefixes.length)];
  const type = baseTemplate.types[Math.floor(Math.random() * baseTemplate.types.length)];
  const duration =
    Math.floor(Math.random() * (baseTemplate.durationRange[1] - baseTemplate.durationRange[0])) +
    baseTemplate.durationRange[0];

  const baseTitle = `${prefix} ${type}`;
  const baseDescription = `A ${baseTemplate.instructionStyle} activity exploring ${topic}`;
  const baseLearningStyles = baseTemplate.learningStyles;
  const baseMaterials = generateMaterials('developing');
  const baseInstructions = generateInstructions('developing', topic);

  // Apply the SAME activity to all 4 quartiles
  return quartiles.map((quartile) => ({
    quartile,
    title: baseTitle,
    description: baseDescription,
    learning_styles: baseLearningStyles,
    duration,
    materials: baseMaterials,
    instructions: baseInstructions,
  }));
}
