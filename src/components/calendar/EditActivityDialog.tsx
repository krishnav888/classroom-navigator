import { useState, useEffect } from 'react';
import { Loader2, X, Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CalendarActivity, quartileConfig } from './ActivityDetailModal';

interface EditActivityDialogProps {
  activity: CalendarActivity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (activity: CalendarActivity) => void;
  isPending: boolean;
}

const learningStyleOptions = ['Visual', 'Auditory', 'Kinesthetic', 'Reading-Writing'];

export function EditActivityDialog({
  activity,
  open,
  onOpenChange,
  onSave,
  isPending,
}: EditActivityDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(30);
  const [learningStyles, setLearningStyles] = useState<string[]>([]);
  const [materials, setMaterials] = useState<string[]>([]);
  const [instructions, setInstructions] = useState<string[]>([]);
  const [newMaterial, setNewMaterial] = useState('');
  const [newInstruction, setNewInstruction] = useState('');

  useEffect(() => {
    if (activity) {
      setTitle(activity.title);
      setDescription(activity.description || '');
      setDuration(activity.duration);
      setLearningStyles(activity.learning_styles);
      setMaterials(activity.materials);
      setInstructions(activity.instructions);
    }
  }, [activity]);

  const handleSave = () => {
    if (!activity) return;
    onSave({
      ...activity,
      title,
      description: description || null,
      duration,
      learning_styles: learningStyles,
      materials,
      instructions,
    });
  };

  const toggleLearningStyle = (style: string) => {
    setLearningStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  };

  const addMaterial = () => {
    if (newMaterial.trim()) {
      setMaterials((prev) => [...prev, newMaterial.trim()]);
      setNewMaterial('');
    }
  };

  const removeMaterial = (index: number) => {
    setMaterials((prev) => prev.filter((_, i) => i !== index));
  };

  const addInstruction = () => {
    if (newInstruction.trim()) {
      setInstructions((prev) => [...prev, newInstruction.trim()]);
      setNewInstruction('');
    }
  };

  const removeInstruction = (index: number) => {
    setInstructions((prev) => prev.filter((_, i) => i !== index));
  };

  if (!activity) return null;

  const config = quartileConfig[activity.quartile];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="font-serif flex items-center gap-2">
            <span>{config.icon}</span>
            Edit {config.label} Activity
          </DialogTitle>
          <DialogDescription>
            Modify the activity details for this quartile
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Activity title"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of the activity"
                rows={3}
              />
            </div>

            {/* Duration */}
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                min={5}
                max={120}
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value) || 30)}
              />
            </div>

            {/* Learning Styles */}
            <div className="space-y-2">
              <Label>Learning Styles</Label>
              <div className="flex flex-wrap gap-2">
                {learningStyleOptions.map((style) => (
                  <div key={style} className="flex items-center gap-2">
                    <Checkbox
                      id={style}
                      checked={learningStyles.includes(style)}
                      onCheckedChange={() => toggleLearningStyle(style)}
                    />
                    <label htmlFor={style} className="text-sm cursor-pointer">
                      {style}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div className="space-y-2">
              <Label>Materials</Label>
              <div className="flex gap-2">
                <Input
                  value={newMaterial}
                  onChange={(e) => setNewMaterial(e.target.value)}
                  placeholder="Add a material"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMaterial())}
                />
                <Button type="button" variant="outline" size="icon" onClick={addMaterial}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {materials.map((material, index) => (
                  <Badge key={index} variant="secondary" className="gap-1">
                    {material}
                    <button onClick={() => removeMaterial(index)} className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div className="space-y-2">
              <Label>Instructions</Label>
              <div className="flex gap-2">
                <Input
                  value={newInstruction}
                  onChange={(e) => setNewInstruction(e.target.value)}
                  placeholder="Add an instruction step"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addInstruction())}
                />
                <Button type="button" variant="outline" size="icon" onClick={addInstruction}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2 mt-2">
                {instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm bg-muted/50 p-2 rounded">
                    <span className="font-medium text-muted-foreground">{index + 1}.</span>
                    <span className="flex-1">{instruction}</span>
                    <button onClick={() => removeInstruction(index)} className="hover:text-destructive">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="gold" onClick={handleSave} disabled={isPending || !title.trim()}>
            {isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
