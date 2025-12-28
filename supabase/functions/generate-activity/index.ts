import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, learningStyle, duration, activityType } = await req.json();

    if (!topic) {
      return new Response(
        JSON.stringify({ error: 'Topic is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const systemPrompt = `You are an expert history teacher and curriculum designer. Generate creative, engaging classroom activities that promote active learning and student engagement. Always respond with valid JSON only, no markdown formatting.`;

    const userPrompt = `Generate a creative and engaging classroom activity for the following:

Topic: ${topic}
${learningStyle ? `Target Learning Style: ${learningStyle}` : 'Target Learning Style: Any'}
${duration ? `Maximum Duration: ${duration} minutes` : 'Maximum Duration: 45 minutes'}
${activityType ? `Activity Type: ${activityType}` : 'Activity Type: Any engaging activity'}

Return a JSON object with exactly this structure:
{
  "title": "A creative, topic-specific activity name (without the topic repeated)",
  "description": "1-2 sentences explaining what students will do and learn",
  "instructions": ["Step 1...", "Step 2...", "Step 3...", "Step 4...", "Step 5..."],
  "materials": ["Material 1", "Material 2", "Material 3", "Material 4"],
  "difficulty": "easy" or "medium" or "challenging",
  "duration": number (suggested duration in minutes),
  "gamificationPoints": number (points students can earn, between 10-50),
  "targetLearningStyles": ["visual", "auditory", "kinesthetic", or "reading-writing"],
  "type": "inquiry-based", "primary-sources", "simulation", "discussion", "creative", or "technology"
}

Make the instructions detailed and actionable (5-8 steps). Include 4-6 specific materials. The activity should be creative, historically accurate, and promote critical thinking.`;

    console.log('Calling Lovable AI Gateway for topic:', topic);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        console.error('Rate limit exceeded');
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        console.error('Payment required');
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please add credits to continue.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      return new Response(
        JSON.stringify({ error: 'Failed to generate activity' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;

    if (!content) {
      console.error('No content in AI response');
      return new Response(
        JSON.stringify({ error: 'No response from AI' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('AI Response content:', content);

    // Parse the JSON from the response (handle potential markdown wrapping)
    let activityData;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        activityData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      return new Response(
        JSON.stringify({ error: 'Failed to parse AI response' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Construct the strategy object
    const strategy = {
      id: crypto.randomUUID(),
      title: activityData.title || 'Generated Activity',
      description: activityData.description || '',
      type: activityData.type || 'creative',
      targetLearningStyles: activityData.targetLearningStyles || ['visual'],
      difficulty: activityData.difficulty || 'medium',
      duration: activityData.duration || 30,
      materials: activityData.materials || [],
      instructions: activityData.instructions || [],
      gamificationPoints: activityData.gamificationPoints || 25,
      icon: getIconForType(activityData.type),
      isCustom: true,
    };

    console.log('Generated strategy:', strategy);

    return new Response(
      JSON.stringify(strategy),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in generate-activity:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function getIconForType(type: string): string {
  const icons: Record<string, string> = {
    'inquiry-based': '🔍',
    'primary-sources': '📜',
    'simulation': '🎭',
    'discussion': '💬',
    'creative': '🎨',
    'technology': '💻',
  };
  return icons[type] || '📚';
}
