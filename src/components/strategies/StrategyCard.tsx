import { EngagementStrategy } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Star, Users, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StrategyCardProps {
  strategy: EngagementStrategy;
  onSelect?: (strategy: EngagementStrategy) => void;
  selected?: boolean;
}

const typeColors: Record<string, string> = {
  'inquiry-based': 'bg-gold/10 text-gold border-gold/30',
  'primary-sources': 'bg-navy/10 text-navy border-navy/30',
  'group-activity': 'bg-success/10 text-success border-success/30',
  'close-reading': 'bg-terracotta/10 text-terracotta border-terracotta/30',
  'argumentative-writing': 'bg-sage/10 text-sage border-sage/30',
  'chronological-thinking': 'bg-secondary/50 text-secondary-foreground border-secondary',
  'cross-disciplinary': 'bg-accent/30 text-accent-foreground border-accent',
};

const difficultyColors = {
  easy: 'text-success',
  medium: 'text-warning',
  challenging: 'text-destructive',
};

const learningStyleIcons = {
  visual: '👁️',
  auditory: '👂',
  kinesthetic: '🤚',
  'reading-writing': '📝',
};

export function StrategyCard({ strategy, onSelect, selected }: StrategyCardProps) {
  return (
    <Card
      variant="strategy"
      className={cn(
        "cursor-pointer group",
        selected && "ring-2 ring-gold shadow-glow"
      )}
      onClick={() => onSelect?.(strategy)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <span className="text-3xl">{strategy.icon}</span>
          <Badge variant="outline" className={cn("text-xs border", typeColors[strategy.type])}>
            {strategy.type.replace('-', ' ')}
          </Badge>
        </div>
        <CardTitle className="text-lg mt-2 group-hover:text-gold transition-colors">
          {strategy.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {strategy.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {strategy.targetLearningStyles.map((style) => (
            <span key={style} className="text-sm" title={style}>
              {learningStyleIcons[style]}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              {strategy.duration} min
            </span>
            <span className={cn("font-medium", difficultyColors[strategy.difficulty])}>
              {strategy.difficulty}
            </span>
          </div>
          {strategy.gamificationPoints && (
            <span className="flex items-center gap-1 text-gold font-medium">
              <Star className="h-4 w-4 fill-gold" />
              {strategy.gamificationPoints} pts
            </span>
          )}
        </div>

        <Button variant="ghost" className="w-full mt-2 group-hover:bg-gold/10 group-hover:text-gold">
          View Details
          <ChevronRight className="h-4 w-4 ml-auto" />
        </Button>
      </CardContent>
    </Card>
  );
}
