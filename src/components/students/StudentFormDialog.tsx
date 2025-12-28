import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import type { Student, LearningStyle } from '@/types';

interface StudentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student?: Student | null;
  onSave: (data: Omit<Student, 'id'> & { id?: string }) => void;
  isLoading?: boolean;
}

const learningStyleOptions: { value: LearningStyle; label: string }[] = [
  { value: 'visual', label: '👁️ Visual' },
  { value: 'auditory', label: '👂 Auditory' },
  { value: 'kinesthetic', label: '🤚 Kinesthetic' },
  { value: 'reading-writing', label: '📝 Reading/Writing' },
];

const performanceLevels: { value: Student['performanceLevel']; label: string }[] = [
  { value: 'struggling', label: 'Struggling' },
  { value: 'developing', label: 'Developing' },
  { value: 'proficient', label: 'Proficient' },
  { value: 'advanced', label: 'Advanced' },
];

export function StudentFormDialog({
  open,
  onOpenChange,
  student,
  onSave,
  isLoading,
}: StudentFormDialogProps) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState<'7' | '8'>('7');
  const [learningStyles, setLearningStyles] = useState<LearningStyle[]>([]);
  const [performanceLevel, setPerformanceLevel] = useState<Student['performanceLevel']>('developing');
  const [engagementScore, setEngagementScore] = useState(50);
  const [notes, setNotes] = useState('');

  const isEditing = !!student;

  useEffect(() => {
    if (student) {
      setName(student.name);
      setGrade(student.grade.toString() as '7' | '8');
      setLearningStyles(student.learningStyles);
      setPerformanceLevel(student.performanceLevel);
      setEngagementScore(student.engagementScore);
      setNotes(student.notes || '');
    } else {
      setName('');
      setGrade('7');
      setLearningStyles([]);
      setPerformanceLevel('developing');
      setEngagementScore(50);
      setNotes('');
    }
  }, [student, open]);

  const toggleLearningStyle = (style: LearningStyle) => {
    setLearningStyles((prev) =>
      prev.includes(style)
        ? prev.filter((s) => s !== style)
        : [...prev, style]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || learningStyles.length === 0) return;

    onSave({
      id: student?.id,
      name: name.trim(),
      grade: parseInt(grade) as 7 | 8,
      learningStyles,
      performanceLevel,
      engagementScore,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Student' : 'Add New Student'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Student name"
              maxLength={100}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="grade">Grade *</Label>
            <Select value={grade} onValueChange={(v) => setGrade(v as '7' | '8')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Grade 7</SelectItem>
                <SelectItem value="8">Grade 8</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Learning Styles *</Label>
            <div className="grid grid-cols-2 gap-2">
              {learningStyleOptions.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-2"
                >
                  <Checkbox
                    id={option.value}
                    checked={learningStyles.includes(option.value)}
                    onCheckedChange={() => toggleLearningStyle(option.value)}
                  />
                  <label
                    htmlFor={option.value}
                    className="text-sm cursor-pointer"
                  >
                    {option.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="performance">Performance Level</Label>
            <Select
              value={performanceLevel}
              onValueChange={(v) => setPerformanceLevel(v as Student['performanceLevel'])}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {performanceLevels.map((level) => (
                  <SelectItem key={level.value} value={level.value}>
                    {level.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Engagement Score: {engagementScore}%</Label>
            <Slider
              value={[engagementScore]}
              onValueChange={(v) => setEngagementScore(v[0])}
              min={0}
              max={100}
              step={1}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes about this student..."
              maxLength={500}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gold"
              disabled={isLoading || !name.trim() || learningStyles.length === 0}
            >
              {isLoading ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Student'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
