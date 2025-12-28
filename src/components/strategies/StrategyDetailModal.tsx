import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EngagementStrategy } from '@/types';
import { Clock, Star, Pencil, Trash2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StrategyDetailModalProps {
  strategy: EngagementStrategy | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit?: (strategy: EngagementStrategy) => void;
  onDelete?: (strategy: EngagementStrategy) => void;
  isDeleting?: boolean;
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

const learningStyleLabels: Record<string, string> = {
  visual: '👁️ Visual',
  auditory: '👂 Auditory',
  kinesthetic: '🤚 Kinesthetic',
  'reading-writing': '📝 Reading/Writing',
};

export function StrategyDetailModal({
  strategy,
  open,
  onOpenChange,
  onEdit,
  onDelete,
  isDeleting,
}: StrategyDetailModalProps) {
  if (!strategy) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{strategy.icon}</span>
              <div>
                <DialogTitle className="text-xl">{strategy.title}</DialogTitle>
                <Badge variant="outline" className={cn("text-xs border mt-1", typeColors[strategy.type])}>
                  {strategy.type.replace('-', ' ')}
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              {onEdit && (
                <Button variant="outline" size="sm" onClick={() => onEdit(strategy)}>
                  <Pencil className="h-4 w-4 mr-1" />
                  Edit
                </Button>
              )}
              {onDelete && (
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={() => onDelete(strategy)}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <p className="text-muted-foreground">{strategy.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              {strategy.duration} minutes
            </span>
            <span className={cn("font-medium capitalize", difficultyColors[strategy.difficulty])}>
              {strategy.difficulty}
            </span>
            {strategy.gamificationPoints && (
              <span className="flex items-center gap-1 text-gold font-medium">
                <Star className="h-4 w-4 fill-gold" />
                {strategy.gamificationPoints} points
              </span>
            )}
          </div>

          <div>
            <h4 className="font-medium mb-2">Learning Styles</h4>
            <div className="flex flex-wrap gap-2">
              {strategy.targetLearningStyles.map(style => (
                <Badge key={style} variant="secondary">
                  {learningStyleLabels[style] || style}
                </Badge>
              ))}
            </div>
          </div>

          {strategy.materials && strategy.materials.length > 0 && (
            <div>
              <h4 className="font-medium mb-2">Materials Needed</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {strategy.materials.map((material, idx) => (
                  <li key={idx}>{material}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-medium mb-2">Instructions</h4>
            <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-2">
              {strategy.instructions.map((instruction, idx) => (
                <li key={idx}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
