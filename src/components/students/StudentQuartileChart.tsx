import { Student } from '@/types';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface StudentQuartileChartProps {
  students: Student[];
  onStudentClick?: (studentId: string) => void;
}

const quartileConfig = {
  struggling: {
    label: 'Struggling',
    bgClass: 'bg-destructive/10',
    borderClass: 'border-destructive/30',
    avatarClass: 'bg-destructive/20 text-destructive border-destructive/40',
    badgeClass: 'bg-destructive/20 text-destructive',
  },
  developing: {
    label: 'Developing',
    bgClass: 'bg-warning/10',
    borderClass: 'border-warning/30',
    avatarClass: 'bg-warning/20 text-warning border-warning/40',
    badgeClass: 'bg-warning/20 text-warning',
  },
  proficient: {
    label: 'Proficient',
    bgClass: 'bg-success/10',
    borderClass: 'border-success/30',
    avatarClass: 'bg-success/20 text-success border-success/40',
    badgeClass: 'bg-success/20 text-success',
  },
  advanced: {
    label: 'Advanced',
    bgClass: 'bg-gold/10',
    borderClass: 'border-gold/30',
    avatarClass: 'bg-gold/20 text-gold border-gold/40',
    badgeClass: 'bg-gold/20 text-gold',
  },
};

const performanceLevels = ['struggling', 'developing', 'proficient', 'advanced'] as const;

export function StudentQuartileChart({ students, onStudentClick }: StudentQuartileChartProps) {
  const groupedStudents = performanceLevels.reduce((acc, level) => {
    acc[level] = students.filter((s) => s.performanceLevel === level);
    return acc;
  }, {} as Record<typeof performanceLevels[number], Student[]>);

  const totalStudents = students.length;

  return (
    <TooltipProvider>
      {/* Quartile Bands with integrated labels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {performanceLevels.map((level) => {
          const config = quartileConfig[level];
          const levelStudents = groupedStudents[level];
          const count = levelStudents.length;
          const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;

          return (
            <div
              key={level}
              className={cn(
                'rounded-lg border-2 p-4 min-h-[120px] transition-all duration-200',
                config.bgClass,
                config.borderClass
              )}
            >
              {/* Header with label, count, percentage */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-sm">{config.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold font-serif">{count}</span>
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', config.badgeClass)}>
                    {percentage}%
                  </span>
                </div>
              </div>

              {/* Student avatars */}
              <div className="flex flex-wrap gap-2">
                {levelStudents.map((student, index) => (
                  <Tooltip key={student.id}>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => onStudentClick?.(student.id)}
                        className={cn(
                          'w-9 h-9 rounded-full flex items-center justify-center',
                          'text-sm font-semibold border-2 cursor-pointer',
                          'transition-all duration-200 hover:scale-110 hover:shadow-md',
                          'animate-scale-in focus:outline-none focus:ring-2 focus:ring-ring',
                          config.avatarClass
                        )}
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        {student.name.charAt(0)}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="text-xs">
                      <p className="font-medium">{student.name}</p>
                      <p className="text-muted-foreground">
                        Grade {student.grade} • {student.engagementScore}% engagement
                      </p>
                      <p className="text-muted-foreground text-[10px] mt-1">Click to scroll to card</p>
                    </TooltipContent>
                  </Tooltip>
                ))}

                {levelStudents.length === 0 && (
                  <p className="text-xs text-muted-foreground italic">No students</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </TooltipProvider>
  );
}