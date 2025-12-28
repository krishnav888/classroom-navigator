import { Student } from '@/types';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface StudentQuartileChartProps {
  students: Student[];
}

const quartileConfig = {
  struggling: {
    label: 'Struggling',
    bgClass: 'bg-destructive/10',
    borderClass: 'border-destructive/30',
    avatarClass: 'bg-destructive/20 text-destructive border-destructive/40',
  },
  developing: {
    label: 'Developing',
    bgClass: 'bg-warning/10',
    borderClass: 'border-warning/30',
    avatarClass: 'bg-warning/20 text-warning border-warning/40',
  },
  proficient: {
    label: 'Proficient',
    bgClass: 'bg-success/10',
    borderClass: 'border-success/30',
    avatarClass: 'bg-success/20 text-success border-success/40',
  },
  advanced: {
    label: 'Advanced',
    bgClass: 'bg-gold/10',
    borderClass: 'border-gold/30',
    avatarClass: 'bg-gold/20 text-gold border-gold/40',
  },
};

const performanceLevels = ['struggling', 'developing', 'proficient', 'advanced'] as const;

export function StudentQuartileChart({ students }: StudentQuartileChartProps) {
  const groupedStudents = performanceLevels.reduce((acc, level) => {
    acc[level] = students.filter((s) => s.performanceLevel === level);
    return acc;
  }, {} as Record<typeof performanceLevels[number], Student[]>);

  return (
    <TooltipProvider>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {performanceLevels.map((level) => {
          const config = quartileConfig[level];
          const levelStudents = groupedStudents[level];

          return (
            <div
              key={level}
              className={cn(
                'rounded-lg border-2 p-4 min-h-[140px] transition-all duration-200',
                config.bgClass,
                config.borderClass
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-sm capitalize">{config.label}</h4>
                <span className="text-xs text-muted-foreground">
                  {levelStudents.length} student{levelStudents.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {levelStudents.map((student, index) => (
                  <Tooltip key={student.id}>
                    <TooltipTrigger asChild>
                      <div
                        className={cn(
                          'w-9 h-9 rounded-full flex items-center justify-center',
                          'text-sm font-semibold border-2 cursor-pointer',
                          'transition-transform duration-200 hover:scale-110',
                          'animate-scale-in',
                          config.avatarClass
                        )}
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        {student.name.charAt(0)}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="text-xs">
                      <p className="font-medium">{student.name}</p>
                      <p className="text-muted-foreground">
                        Grade {student.grade} • {student.engagementScore}% engagement
                      </p>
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
