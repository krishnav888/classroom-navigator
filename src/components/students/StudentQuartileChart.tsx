import { Student } from '@/types';
import { cn } from '@/lib/utils';
import { Users } from 'lucide-react';

interface StudentQuartileChartProps {
  students: Student[];
  selectedQuartile: string | null;
  onQuartileSelect: (quartile: string | null) => void;
}

const quartileConfig = {
  advanced: {
    label: 'Advanced',
    bgClass: 'bg-gold/10',
    borderClass: 'border-gold/30',
    selectedClass: 'ring-2 ring-gold bg-gold/20',
    badgeClass: 'bg-gold/20 text-gold',
  },
  proficient: {
    label: 'Proficient',
    bgClass: 'bg-success/10',
    borderClass: 'border-success/30',
    selectedClass: 'ring-2 ring-success bg-success/20',
    badgeClass: 'bg-success/20 text-success',
  },
  developing: {
    label: 'Developing',
    bgClass: 'bg-warning/10',
    borderClass: 'border-warning/30',
    selectedClass: 'ring-2 ring-warning bg-warning/20',
    badgeClass: 'bg-warning/20 text-warning',
  },
  struggling: {
    label: 'Struggling',
    bgClass: 'bg-destructive/10',
    borderClass: 'border-destructive/30',
    selectedClass: 'ring-2 ring-destructive bg-destructive/20',
    badgeClass: 'bg-destructive/20 text-destructive',
  },
};

const performanceLevels = ['advanced', 'proficient', 'developing', 'struggling'] as const;

export function StudentQuartileChart({ students, selectedQuartile, onQuartileSelect }: StudentQuartileChartProps) {
  const groupedStudents = performanceLevels.reduce((acc, level) => {
    acc[level] = students.filter((s) => s.performanceLevel === level);
    return acc;
  }, {} as Record<typeof performanceLevels[number], Student[]>);

  const totalStudents = students.length;

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* All Students option */}
      <button
        onClick={() => onQuartileSelect(null)}
        className={cn(
          'rounded-lg border-2 p-4 transition-all duration-200 cursor-pointer text-left',
          'hover:shadow-md hover:scale-[1.02]',
          'bg-muted/50 border-border',
          !selectedQuartile && 'ring-2 ring-primary bg-primary/10'
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="font-semibold text-sm">All Students</span>
          </div>
          <span className="text-lg font-bold font-serif">{totalStudents}</span>
        </div>
      </button>

      {/* Quartile cards */}
      {performanceLevels.map((level) => {
        const config = quartileConfig[level];
        const levelStudents = groupedStudents[level];
        const count = levelStudents.length;
        const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
        const isSelected = selectedQuartile === level;

        return (
          <button
            key={level}
            onClick={() => onQuartileSelect(isSelected ? null : level)}
            className={cn(
              'rounded-lg border-2 p-4 transition-all duration-200 cursor-pointer text-left',
              'hover:shadow-md hover:scale-[1.02]',
              config.bgClass,
              config.borderClass,
              isSelected && config.selectedClass
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm">{config.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold font-serif">{count}</span>
                <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', config.badgeClass)}>
                  {percentage}%
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}