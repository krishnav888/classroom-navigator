import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Wand2, Loader2 } from 'lucide-react';
import { EngagementStrategy, LearningStyle } from '@/types';
import { StrategyCard } from './StrategyCard';

interface ActivityGeneratorProps {
  strategies?: EngagementStrategy[];
  onGenerate?: (strategy: EngagementStrategy) => void;
}

export function ActivityGenerator({ strategies = [], onGenerate }: ActivityGeneratorProps) {
  const [topic, setTopic] = useState('');
  const [learningStyle, setLearningStyle] = useState<LearningStyle | ''>('');
  const [duration, setDuration] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStrategy, setGeneratedStrategy] = useState<EngagementStrategy | null>(null);

  const handleGenerate = () => {
    if (!topic || strategies.length === 0) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation by filtering and randomly selecting
    setTimeout(() => {
      let candidates = [...strategies];
      
      if (learningStyle) {
        candidates = candidates.filter(s => 
          s.targetLearningStyles.includes(learningStyle)
        );
      }
      
      if (duration) {
        const maxDuration = parseInt(duration);
        candidates = candidates.filter(s => s.duration <= maxDuration);
      }
      
      if (candidates.length === 0) {
        candidates = strategies;
      }
      
      const selected = candidates[Math.floor(Math.random() * candidates.length)];
      
      // Customize the strategy with the topic
      const customized: EngagementStrategy = {
        ...selected,
        title: `${selected.title}: ${topic}`,
        description: selected.description.replace(/historical|history/gi, topic),
      };
      
      setGeneratedStrategy(customized);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <Card variant="strategy" className="border-gold/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-gold" />
          AI Activity Generator
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Generate personalized engagement activities based on your topic and student needs
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic or Historical Event</Label>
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
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          variant="gold"
          size="lg"
          onClick={handleGenerate}
          disabled={!topic || isGenerating || strategies.length === 0}
          className="w-full md:w-auto"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating Activity...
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
              Suggested Activity
            </h4>
            <StrategyCard
              strategy={generatedStrategy}
              onSelect={onGenerate}
              selected
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
