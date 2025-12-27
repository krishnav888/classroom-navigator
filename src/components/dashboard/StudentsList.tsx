import { Student } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { AlertCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StudentsListProps {
  students: Student[];
  title: string;
  showAll?: boolean;
}

const performanceColors = {
  struggling: 'bg-destructive/10 text-destructive border-destructive/30',
  developing: 'bg-warning/10 text-warning border-warning/30',
  proficient: 'bg-success/10 text-success border-success/30',
  advanced: 'bg-gold/10 text-gold border-gold/30',
};

const learningStyleLabels = {
  visual: '👁️ Visual',
  auditory: '👂 Auditory',
  kinesthetic: '🤚 Kinesthetic',
  'reading-writing': '📝 Reading/Writing',
};

export function StudentsList({ students, title, showAll = false }: StudentsListProps) {
  const displayStudents = showAll ? students : students.slice(0, 5);

  return (
    <Card variant="parchment">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          {!showAll && students.length > 5 && (
            <span className="text-sm text-muted-foreground">
              +{students.length - 5} more
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {displayStudents.map((student, index) => (
          <div
            key={student.id}
            className={cn(
              "flex items-center gap-4 p-3 rounded-lg bg-card hover:shadow-soft transition-all duration-200 cursor-pointer",
              "animate-slide-up"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-primary font-serif font-bold">
              {student.name.charAt(0)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-foreground truncate">{student.name}</p>
                <Badge variant="outline" className="text-xs">
                  Grade {student.grade}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-1">
                {student.learningStyles.slice(0, 2).map((style) => (
                  <span key={style} className="text-xs text-muted-foreground">
                    {learningStyleLabels[style]}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <Badge className={cn("text-xs border", performanceColors[student.performanceLevel])}>
                {student.performanceLevel}
              </Badge>
              <div className="flex items-center gap-2">
                <Progress value={student.engagementScore} className="w-16 h-1.5" />
                <span className="text-xs text-muted-foreground">{student.engagementScore}%</span>
              </div>
            </div>

            {student.performanceLevel === 'struggling' && (
              <AlertCircle className="h-4 w-4 text-destructive animate-pulse" />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
