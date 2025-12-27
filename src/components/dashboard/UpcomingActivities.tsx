import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const upcomingActivities = [
  {
    id: '1',
    title: 'Historical Mystery: Fall of Rome',
    type: 'inquiry-based',
    time: 'Today, 10:00 AM',
    duration: 45,
    students: 28,
    icon: '🔍',
  },
  {
    id: '2',
    title: 'Letters from the Past: Civil War',
    type: 'primary-sources',
    time: 'Today, 1:30 PM',
    duration: 40,
    students: 25,
    icon: '📜',
  },
  {
    id: '3',
    title: 'Historical Debate: American Revolution',
    type: 'group-activity',
    time: 'Tomorrow, 9:00 AM',
    duration: 45,
    students: 30,
    icon: '⚖️',
  },
  {
    id: '4',
    title: 'Migration Mapping: Westward Expansion',
    type: 'chronological-thinking',
    time: 'Tomorrow, 2:00 PM',
    duration: 45,
    students: 27,
    icon: '🗺️',
  },
];

const typeColors: Record<string, string> = {
  'inquiry-based': 'bg-gold/10 text-gold border-gold/30',
  'primary-sources': 'bg-navy/10 text-navy border-navy/30',
  'group-activity': 'bg-success/10 text-success border-success/30',
  'chronological-thinking': 'bg-terracotta/10 text-terracotta border-terracotta/30',
};

export function UpcomingActivities() {
  return (
    <Card variant="parchment">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-gold" />
          <CardTitle className="text-lg">Upcoming Activities</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcomingActivities.map((activity, index) => (
          <div
            key={activity.id}
            className={cn(
              "p-4 rounded-lg bg-card border border-border/50 hover:border-gold/50 hover:shadow-soft transition-all duration-200 cursor-pointer",
              "animate-slide-up"
            )}
            style={{ animationDelay: `${index * 75}ms` }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{activity.icon}</span>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{activity.title}</h4>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <Badge variant="outline" className={cn("text-xs border", typeColors[activity.type])}>
                    {activity.type.replace('-', ' ')}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {activity.duration} min
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {activity.students} students
                  </span>
                </div>
                <p className="text-sm text-gold mt-2 font-medium">{activity.time}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
