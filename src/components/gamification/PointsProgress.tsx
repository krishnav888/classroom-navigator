import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Star, Target, Zap } from 'lucide-react';

interface ProgressItem {
  label: string;
  current: number;
  target: number;
  reward: string;
  icon: React.ReactNode;
}

const progressItems: ProgressItem[] = [
  {
    label: 'Weekly Goal',
    current: 320,
    target: 500,
    reward: '🏆 Weekly Champion',
    icon: <Target className="h-4 w-4 text-gold" />,
  },
  {
    label: 'Monthly Challenge',
    current: 1250,
    target: 2000,
    reward: '⭐ History Star',
    icon: <Star className="h-4 w-4 text-gold" />,
  },
  {
    label: 'Streak Bonus',
    current: 7,
    target: 10,
    reward: '🔥 Fire Keeper',
    icon: <Zap className="h-4 w-4 text-terracotta" />,
  },
];

export function PointsProgress() {
  return (
    <Card variant="strategy">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5 text-gold fill-gold" />
          Progress & Goals
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {progressItems.map((item, index) => {
          const percentage = Math.round((item.current / item.target) * 100);
          return (
            <div
              key={item.label}
              className="space-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {item.current} / {item.target}
                </span>
              </div>
              <Progress value={percentage} className="h-2" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {percentage}% complete
                </span>
                <span className="text-xs text-gold">
                  Reward: {item.reward}
                </span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
