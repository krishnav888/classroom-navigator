import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Wand2, Loader2, Save, RefreshCw, Clock, Trophy, BookOpen } from 'lucide-react';
import { EngagementStrategy, LearningStyle, EngagementType } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { useCreateStrategy } from '@/hooks/useStrategies';
import { toast } from '@/hooks/use-toast';

interface ActivityGeneratorProps {
  strategies?: EngagementStrategy[];
  onGenerate?: (strategy: EngagementStrategy) => void;
}

type DifficultyLevel = 'easy' | 'medium' | 'challenging';

const activityTypes: { value: EngagementType; label: string }[] = [
  { value: 'inquiry-based', label: '🔍 Inquiry-Based' },
  { value: 'primary-sources', label: '📜 Primary Sources' },
  { value: 'group-activity', label: '🎭 Group Activity' },
  { value: 'close-reading', label: '💬 Close Reading' },
  { value: 'argumentative-writing', label: '🎨 Argumentative Writing' },
  { value: 'chronological-thinking', label: '💻 Chronological Thinking' },
  { value: 'cross-disciplinary', label: '🌐 Cross-Disciplinary' },
];

const difficultyColors: Record<DifficultyLevel, string> = {
  easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  challenging: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export function ActivityGenerator({ onGenerate }: ActivityGeneratorProps) {
  const [topic, setTopic] = useState('');
  const [learningStyle, setLearningStyle] = useState<LearningStyle | ''>('');
  const [duration, setDuration] = useState<string>('');
  const [activityType, setActivityType] = useState<EngagementType | ''>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStrategy, setGeneratedStrategy] = useState<EngagementStrategy | null>(null);
  
  const createStrategy = useCreateStrategy();

  const handleGenerate = async () => {
    if (!topic) {
      toast({
        title: "Topic required",
        description: "Please enter a topic or historical event to generate an activity.",
        variant: "destructive",
      });
      return;
    }
    
    setIsGenerating(true);
    setGeneratedStrategy(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-activity', {
        body: {
          topic,
          learningStyle: learningStyle || undefined,
          duration: duration ? parseInt(duration) : undefined,
          activityType: activityType || undefined,
        },
      });

      if (error) {
        throw new Error(error.message || 'Failed to generate activity');
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedStrategy(data as EngagementStrategy);
      toast({
        title: "Activity generated!",
        description: "Your personalized activity has been created using AI.",
      });
    } catch (error) {
      console.error('Generation error:', error);
      toast({
        title: "Generation failed",
        description: error instanceof Error ? error.message : 'Failed to generate activity. Please try again.',
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedStrategy) return;

    try {
      await createStrategy.mutateAsync({
        title: generatedStrategy.title,
        description: generatedStrategy.description,
        type: generatedStrategy.type,
        targetLearningStyles: generatedStrategy.targetLearningStyles,
        difficulty: generatedStrategy.difficulty,
        duration: generatedStrategy.duration,
        materials: generatedStrategy.materials,
        instructions: generatedStrategy.instructions,
        gamificationPoints: generatedStrategy.gamificationPoints,
        icon: generatedStrategy.icon,
      });
      onGenerate?.(generatedStrategy);
    } catch {
      // Error handled by mutation
    }
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  return (
    <Card variant="strategy" className="border-gold/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-gold" />
          AI Activity Generator
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Generate personalized engagement activities powered by AI based on your topic and student needs
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic or Historical Event *</Label>
            <Input
              id="topic"
              placeholder="e.g., The American Revolution"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="style">Target Learning Style</Label>
            <Select value={learningStyle} onValueChange={(v) => setLearningStyle(v as LearningStyle)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Any style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="visual">👁️ Visual</SelectItem>
                <SelectItem value="auditory">👂 Auditory</SelectItem>
                <SelectItem value="kinesthetic">🤚 Kinesthetic</SelectItem>
                <SelectItem value="reading-writing">📝 Reading/Writing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Max Duration (minutes)</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Any duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Activity Type</Label>
            <Select value={activityType} onValueChange={(v) => setActivityType(v as EngagementType)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Any type" />
              </SelectTrigger>
              <SelectContent>
                {activityTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          variant="gold"
          size="lg"
          onClick={handleGenerate}
          disabled={!topic || isGenerating}
          className="w-full md:w-auto"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating with AI...
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4 mr-2" />
              Generate Activity
            </>
          )}
        </Button>

        {generatedStrategy && (
          <div className="mt-6 animate-slide-up">
            <h4 className="text-sm font-medium text-muted-foreground mb-3">
              AI-Generated Activity
            </h4>
            <Card className="bg-card/50 border-gold/30">
              <CardContent className="p-6 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{generatedStrategy.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {generatedStrategy.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {generatedStrategy.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Meta badges */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {generatedStrategy.duration} min
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Trophy className="h-3 w-3" />
                    {generatedStrategy.gamificationPoints} pts
                  </Badge>
                  <Badge className={difficultyColors[generatedStrategy.difficulty]}>
                    {generatedStrategy.difficulty}
                  </Badge>
                  {generatedStrategy.targetLearningStyles.map((style) => (
                    <Badge key={style} variant="secondary">
                      {style}
                    </Badge>
                  ))}
                </div>

                {/* Materials */}
                {generatedStrategy.materials && generatedStrategy.materials.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Materials Needed
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
                      {generatedStrategy.materials.map((material, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                          {material}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Instructions */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    Step-by-Step Instructions
                  </h4>
                  <ol className="space-y-2">
                    {generatedStrategy.instructions.map((instruction, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 text-gold text-xs flex items-center justify-center font-medium">
                          {index + 1}
                        </span>
                        <span className="pt-0.5">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button
                    onClick={handleSave}
                    disabled={createStrategy.isPending}
                    className="flex-1"
                  >
                    {createStrategy.isPending ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4 mr-2" />
                    )}
                    Save to My Strategies
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleRegenerate}
                    disabled={isGenerating}
                  >
                    <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                    Regenerate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
