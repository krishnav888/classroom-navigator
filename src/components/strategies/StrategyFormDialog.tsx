import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { EngagementStrategy, EngagementType, LearningStyle } from '@/types';
import { Loader2 } from 'lucide-react';

interface StrategyFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  strategy?: EngagementStrategy | null;
  onSubmit: (strategy: Omit<EngagementStrategy, 'id'> | EngagementStrategy) => void;
  isLoading?: boolean;
}

const engagementTypes: { value: EngagementType; label: string }[] = [
  { value: 'inquiry-based', label: 'Inquiry-Based' },
  { value: 'primary-sources', label: 'Primary Sources' },
  { value: 'group-activity', label: 'Group Activity' },
  { value: 'close-reading', label: 'Close Reading' },
  { value: 'argumentative-writing', label: 'Argumentative Writing' },
  { value: 'chronological-thinking', label: 'Chronological Thinking' },
  { value: 'cross-disciplinary', label: 'Cross-Disciplinary' },
];

const learningStyles: { value: LearningStyle; label: string; icon: string }[] = [
  { value: 'visual', label: 'Visual', icon: '👁️' },
  { value: 'auditory', label: 'Auditory', icon: '👂' },
  { value: 'kinesthetic', label: 'Kinesthetic', icon: '🤚' },
  { value: 'reading-writing', label: 'Reading/Writing', icon: '📝' },
];

const difficulties = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'challenging', label: 'Challenging' },
];

const defaultIcons = ['🔍', '📜', '🧩', '📖', '✍️', '📅', '🌍', '🏛️', '⚖️', '🏺', '🤔', '👁️', '⚡', '🗺️'];

export function StrategyFormDialog({ 
  open, 
  onOpenChange, 
  strategy, 
  onSubmit,
  isLoading 
}: StrategyFormDialogProps) {
  const isEdit = !!strategy;

  const [formData, setFormData] = useState({
    type: 'inquiry-based' as EngagementType,
    title: '',
    description: '',
    duration: 30,
    targetLearningStyles: [] as LearningStyle[],
    difficulty: 'medium' as 'easy' | 'medium' | 'challenging',
    materials: '',
    instructions: '',
    gamificationPoints: 50,
    icon: '🔍',
  });

  useEffect(() => {
    if (strategy) {
      setFormData({
        type: strategy.type,
        title: strategy.title,
        description: strategy.description,
        duration: strategy.duration,
        targetLearningStyles: strategy.targetLearningStyles,
        difficulty: strategy.difficulty,
        materials: strategy.materials?.join('\n') || '',
        instructions: strategy.instructions.join('\n'),
        gamificationPoints: strategy.gamificationPoints || 50,
        icon: strategy.icon,
      });
    } else {
      setFormData({
        type: 'inquiry-based',
        title: '',
        description: '',
        duration: 30,
        targetLearningStyles: [],
        difficulty: 'medium',
        materials: '',
        instructions: '',
        gamificationPoints: 50,
        icon: '🔍',
      });
    }
  }, [strategy, open]);

  const handleLearningStyleToggle = (style: LearningStyle) => {
    setFormData(prev => ({
      ...prev,
      targetLearningStyles: prev.targetLearningStyles.includes(style)
        ? prev.targetLearningStyles.filter(s => s !== style)
        : [...prev.targetLearningStyles, style],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const strategyData = {
      ...(isEdit ? { id: strategy.id } : {}),
      type: formData.type,
      title: formData.title,
      description: formData.description,
      duration: formData.duration,
      targetLearningStyles: formData.targetLearningStyles,
      difficulty: formData.difficulty,
      materials: formData.materials.split('\n').filter(m => m.trim()),
      instructions: formData.instructions.split('\n').filter(i => i.trim()),
      gamificationPoints: formData.gamificationPoints,
      icon: formData.icon,
    };

    onSubmit(strategyData as Omit<EngagementStrategy, 'id'> | EngagementStrategy);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Strategy' : 'Create New Strategy'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Strategy title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select 
                value={formData.type} 
                onValueChange={(v) => setFormData(prev => ({ ...prev, type: v as EngagementType }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {engagementTypes.map(t => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Brief description of the strategy"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                min={5}
                max={120}
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 30 }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select 
                value={formData.difficulty} 
                onValueChange={(v) => setFormData(prev => ({ ...prev, difficulty: v as 'easy' | 'medium' | 'challenging' }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map(d => (
                    <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="points">Gamification Points</Label>
              <Input
                id="points"
                type="number"
                min={0}
                max={200}
                value={formData.gamificationPoints}
                onChange={(e) => setFormData(prev => ({ ...prev, gamificationPoints: parseInt(e.target.value) || 0 }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Learning Styles</Label>
            <div className="flex flex-wrap gap-3">
              {learningStyles.map(style => (
                <div key={style.value} className="flex items-center gap-2">
                  <Checkbox
                    id={style.value}
                    checked={formData.targetLearningStyles.includes(style.value)}
                    onCheckedChange={() => handleLearningStyleToggle(style.value)}
                  />
                  <Label htmlFor={style.value} className="text-sm font-normal cursor-pointer">
                    {style.icon} {style.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Icon</Label>
            <div className="flex flex-wrap gap-2">
              {defaultIcons.map(icon => (
                <button
                  key={icon}
                  type="button"
                  className={`text-2xl p-2 rounded-md border transition-colors ${
                    formData.icon === icon 
                      ? 'bg-gold/20 border-gold' 
                      : 'border-border hover:border-gold/50'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, icon }))}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="materials">Materials (one per line)</Label>
            <Textarea
              id="materials"
              value={formData.materials}
              onChange={(e) => setFormData(prev => ({ ...prev, materials: e.target.value }))}
              placeholder="Investigation worksheet&#10;Evidence cards&#10;Timeline template"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="instructions">Instructions (one per line)</Label>
            <Textarea
              id="instructions"
              value={formData.instructions}
              onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
              placeholder="Present the question to the class&#10;Distribute materials to student groups&#10;Students analyze and form hypotheses"
              rows={5}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {isEdit ? 'Update Strategy' : 'Create Strategy'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
