import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Mock strategies data to seed
const engagementStrategies = [
  {
    type: 'inquiry-based',
    title: 'Historical Mystery Investigation',
    description: 'Students become history detectives solving compelling questions like "Why did ancient civilizations collapse?"',
    duration: 45,
    target_learning_styles: ['visual', 'kinesthetic'],
    difficulty: 'medium',
    materials: ['Investigation worksheet', 'Evidence cards', 'Timeline template'],
    instructions: [
      'Present the compelling question to the class',
      'Distribute evidence packets to student groups',
      'Students analyze clues and form hypotheses',
      'Groups present their findings to the class',
      'Class discussion to evaluate different theories'
    ],
    gamification_points: 50,
    icon: '🔍',
    is_custom: false
  },
  {
    type: 'inquiry-based',
    title: 'What If? Historical Scenarios',
    description: 'Explore counterfactual history: What if the American Revolution failed?',
    duration: 30,
    target_learning_styles: ['auditory', 'reading-writing'],
    difficulty: 'challenging',
    materials: ['Scenario cards', 'Decision tree template'],
    instructions: [
      'Introduce the historical event and its outcome',
      'Present the "What if?" alternative scenario',
      'Students brainstorm potential consequences',
      'Create decision trees showing ripple effects',
      'Discuss historical causation and contingency'
    ],
    gamification_points: 60,
    icon: '🤔',
    is_custom: false
  },
  {
    type: 'primary-sources',
    title: 'Letters from the Past',
    description: 'Analyze authentic historical letters to understand perspectives and experiences',
    duration: 40,
    target_learning_styles: ['reading-writing', 'visual'],
    difficulty: 'medium',
    materials: ['Primary source letters', 'Analysis worksheet', 'Historical context cards'],
    instructions: [
      'Provide background context for the letter',
      'Students read the letter independently',
      'Complete SOAP analysis (Speaker, Occasion, Audience, Purpose)',
      'Identify historical thinking skills used',
      'Connect letter content to broader historical themes'
    ],
    gamification_points: 40,
    icon: '📜',
    is_custom: false
  },
  {
    type: 'primary-sources',
    title: 'Artifact Analysis Challenge',
    description: 'Examine historical artifacts (maps, photos, objects) to draw conclusions',
    duration: 35,
    target_learning_styles: ['visual', 'kinesthetic'],
    difficulty: 'easy',
    materials: ['Artifact images or replicas', 'Analysis forms', 'Magnifying glasses'],
    instructions: [
      'Present artifact without context',
      'Students make observations (5 senses approach)',
      'Generate questions about the artifact',
      'Research to find answers',
      'Present findings and historical significance'
    ],
    gamification_points: 35,
    icon: '🏺',
    is_custom: false
  },
  {
    type: 'group-activity',
    title: 'Historical Jigsaw',
    description: 'Each student masters one piece of a historical puzzle and teaches others',
    duration: 50,
    target_learning_styles: ['auditory', 'reading-writing', 'kinesthetic'],
    difficulty: 'medium',
    materials: ['Topic readings', 'Expert group guides', 'Teaching templates'],
    instructions: [
      'Divide topic into 4-5 subtopics',
      'Students join expert groups to master their piece',
      'Return to home groups to teach their expertise',
      'Complete collaborative assessment',
      'Award points for teaching quality'
    ],
    gamification_points: 55,
    icon: '🧩',
    is_custom: false
  },
  {
    type: 'group-activity',
    title: 'Historical Debate',
    description: 'Take sides on historical controversies and defend positions with evidence',
    duration: 45,
    target_learning_styles: ['auditory', 'reading-writing'],
    difficulty: 'challenging',
    materials: ['Debate rubric', 'Evidence packets', 'Timer'],
    instructions: [
      'Introduce debate topic and assign positions',
      'Research and preparation time',
      'Opening statements from each side',
      'Rebuttal rounds',
      'Closing arguments and class vote'
    ],
    gamification_points: 70,
    icon: '⚖️',
    is_custom: false
  },
  {
    type: 'close-reading',
    title: 'Document Detective',
    description: 'Deep annotation of historical documents identifying bias, perspective, and purpose',
    duration: 40,
    target_learning_styles: ['reading-writing', 'visual'],
    difficulty: 'challenging',
    materials: ['Annotated documents', 'Color-coded markers', 'Analysis guide'],
    instructions: [
      'First read: Identify main idea and unknown terms',
      'Second read: Mark claims and evidence',
      'Third read: Identify bias and perspective',
      'Complete analysis worksheet',
      'Share findings with partner'
    ],
    gamification_points: 45,
    icon: '📖',
    is_custom: false
  },
  {
    type: 'close-reading',
    title: 'Perspective Comparison',
    description: 'Compare multiple accounts of the same event from different viewpoints',
    duration: 50,
    target_learning_styles: ['reading-writing', 'visual'],
    difficulty: 'challenging',
    materials: ['Multiple source documents', 'Comparison chart', 'Venn diagram template'],
    instructions: [
      'Read primary account and note key details',
      'Read secondary account and note differences',
      'Create Venn diagram of similarities/differences',
      'Analyze why perspectives differ',
      'Write synthesis paragraph'
    ],
    gamification_points: 55,
    icon: '👁️',
    is_custom: false
  },
  {
    type: 'argumentative-writing',
    title: 'Historical Thesis Builder',
    description: 'Scaffold evidence-based argument writing with claim-evidence-reasoning',
    duration: 55,
    target_learning_styles: ['reading-writing'],
    difficulty: 'challenging',
    materials: ['Thesis template', 'Evidence organizer', 'Peer review checklist'],
    instructions: [
      'Review the historical question',
      'Brainstorm possible positions',
      'Select evidence from sources',
      'Draft claim-evidence-reasoning paragraphs',
      'Peer review and revision'
    ],
    gamification_points: 65,
    icon: '✍️',
    is_custom: false
  },
  {
    type: 'argumentative-writing',
    title: 'Quick Write Response',
    description: 'Timed short response practice for developing fluency in historical writing',
    duration: 20,
    target_learning_styles: ['reading-writing'],
    difficulty: 'medium',
    materials: ['Prompt cards', 'Timer', 'Response template'],
    instructions: [
      'Review the prompt (2 minutes)',
      'Outline response (3 minutes)',
      'Write response (10 minutes)',
      'Self-assessment using rubric (5 minutes)',
      'Partner share and feedback'
    ],
    gamification_points: 25,
    icon: '⚡',
    is_custom: false
  },
  {
    type: 'chronological-thinking',
    title: 'Living Timeline',
    description: 'Students become historical events and arrange themselves chronologically',
    duration: 30,
    target_learning_styles: ['kinesthetic', 'visual'],
    difficulty: 'easy',
    materials: ['Event cards', 'Date signs', 'Connection strings'],
    instructions: [
      'Distribute event cards to students',
      'Students research their event briefly',
      'Arrange in chronological order',
      'Discuss cause-effect connections',
      'Use strings to show relationships'
    ],
    gamification_points: 30,
    icon: '📅',
    is_custom: false
  },
  {
    type: 'chronological-thinking',
    title: 'Migration Mapping',
    description: 'Create interactive maps showing historical movement patterns',
    duration: 45,
    target_learning_styles: ['visual', 'kinesthetic'],
    difficulty: 'medium',
    materials: ['Base maps', 'Colored markers', 'Push pins and string'],
    instructions: [
      'Identify migration or movement to map',
      'Research routes and timeline',
      'Mark starting and ending points',
      'Draw routes with annotations',
      'Present map and explain patterns'
    ],
    gamification_points: 50,
    icon: '🗺️',
    is_custom: false
  },
  {
    type: 'cross-disciplinary',
    title: 'Geography & Power',
    description: 'Analyze how geographic features shaped historical civilizations and conflicts',
    duration: 45,
    target_learning_styles: ['visual', 'reading-writing'],
    difficulty: 'medium',
    materials: ['Topographic maps', 'Resource charts', 'Analysis questions'],
    instructions: [
      'Study geographic features of the region',
      'Identify natural resources and barriers',
      'Hypothesize how geography affected development',
      'Compare with historical evidence',
      'Present geographic analysis'
    ],
    gamification_points: 45,
    icon: '🌍',
    is_custom: false
  },
  {
    type: 'cross-disciplinary',
    title: 'Civics Connection',
    description: 'Connect historical events to modern civic principles and current events',
    duration: 40,
    target_learning_styles: ['reading-writing', 'auditory'],
    difficulty: 'challenging',
    materials: ['Current event articles', 'Historical source documents', 'Comparison template'],
    instructions: [
      'Review historical event or principle',
      'Read related current event',
      'Identify connections and parallels',
      'Discuss implications for citizenship',
      'Create "Then and Now" presentation'
    ],
    gamification_points: 55,
    icon: '🏛️',
    is_custom: false
  }
];

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting engagement strategies seeding...');

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

    // Check existing strategies
    const { data: existingStrategies, error: fetchError } = await supabase
      .from('cra_engagement_strategies')
      .select('title');

    if (fetchError) {
      console.error('Error fetching existing strategies:', fetchError);
      throw fetchError;
    }

    const existingTitles = new Set(existingStrategies?.map(s => s.title) || []);
    console.log(`Found ${existingTitles.size} existing strategies`);

    // Filter out strategies that already exist
    const newStrategies = engagementStrategies.filter(s => !existingTitles.has(s.title));
    console.log(`${newStrategies.length} new strategies to insert`);

    if (newStrategies.length === 0) {
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'All strategies already exist',
          inserted: 0 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Insert new strategies
    const { data: insertedData, error: insertError } = await supabase
      .from('cra_engagement_strategies')
      .insert(newStrategies)
      .select();

    if (insertError) {
      console.error('Error inserting strategies:', insertError);
      throw insertError;
    }

    console.log(`Successfully inserted ${insertedData?.length || 0} strategies`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Inserted ${insertedData?.length || 0} new strategies`,
        inserted: insertedData?.length || 0
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: unknown) {
    console.error('Error in seed-engagement-strategies:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ success: false, error: message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
