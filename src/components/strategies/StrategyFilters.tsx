import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { EngagementType, LearningStyle } from '@/types';

interface StrategyFiltersProps {
  selectedType: EngagementType | 'all';
  selectedStyle: LearningStyle | 'all';
  onTypeChange: (type: EngagementType | 'all') => void;
  onStyleChange: (style: LearningStyle | 'all') => void;
}

const types: { value: EngagementType | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All Strategies', icon: '📚' },
  { value: 'inquiry-based', label: 'Inquiry-Based', icon: '🔍' },
  { value: 'primary-sources', label: 'Primary Sources', icon: '📜' },
  { value: 'group-activity', label: 'Group Activities', icon: '🧩' },
  { value: 'close-reading', label: 'Close Reading', icon: '📖' },
  { value: 'argumentative-writing', label: 'Writing', icon: '✍️' },
  { value: 'chronological-thinking', label: 'Timelines', icon: '📅' },
  { value: 'cross-disciplinary', label: 'Cross-Disciplinary', icon: '🌍' },
];

const styles: { value: LearningStyle | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All Styles', icon: '✨' },
  { value: 'visual', label: 'Visual', icon: '👁️' },
  { value: 'auditory', label: 'Auditory', icon: '👂' },
  { value: 'kinesthetic', label: 'Kinesthetic', icon: '🤚' },
  { value: 'reading-writing', label: 'Reading/Writing', icon: '📝' },
];

export function StrategyFilters({
  selectedType,
  selectedStyle,
  onTypeChange,
  onStyleChange,
}: StrategyFiltersProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Activity Type</h3>
        <div className="flex flex-wrap gap-2">
          {types.map((type) => (
            <Button
              key={type.value}
              variant={selectedType === type.value ? 'gold' : 'parchment'}
              size="sm"
              onClick={() => onTypeChange(type.value)}
              className="gap-1.5"
            >
              <span>{type.icon}</span>
              <span>{type.label}</span>
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Learning Style</h3>
        <div className="flex flex-wrap gap-2">
          {styles.map((style) => (
            <Button
              key={style.value}
              variant={selectedStyle === style.value ? 'navy' : 'parchment'}
              size="sm"
              onClick={() => onStyleChange(style.value)}
              className="gap-1.5"
            >
              <span>{style.icon}</span>
              <span>{style.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
