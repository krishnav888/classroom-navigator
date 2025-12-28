import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Clock, Users, Lightbulb, CalendarX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUpcomingActivities } from '@/hooks/useUpcomingActivities';

const typeColors: Record<string, string> = {
  'inquiry-based': 'bg-gold/10 text-gold border-gold/30',
  'primary-sources': 'bg-navy/10 text-navy border-navy/30',
  'group-activity': 'bg-success/10 text-success border-success/30',
  'chronological-thinking': 'bg-terracotta/10 text-terracotta border-terracotta/30',
  'close-reading': 'bg-sage/10 text-sage border-sage/30',
  'argumentative-writing': 'bg-secondary/50 text-secondary-foreground border-secondary',
  'cross-disciplinary': 'bg-accent/30 text-accent-foreground border-accent',
};

export function UpcomingActivities() {
  const { data: activities, isLoading, error } = useUpcomingActivities(4);

  return (
    <Card variant="parchment">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-gold" />
          <CardTitle className="text-lg">Upcoming Activities</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 rounded-lg bg-card border border-border/50">
                <div className="flex items-start gap-3">
                  <Skeleton className="h-8 w-8 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : error ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>Failed to load activities</p>
          </div>
        ) : !activities || activities.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <CalendarX className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="font-medium">No upcoming activities</p>
            <p className="text-sm">Schedule lessons in the Pacing Calendar</p>
          </div>
        ) : (
          activities.map((activity, index) => (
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
                    <Badge variant="outline" className={cn("text-xs border", typeColors[activity.type] || typeColors['inquiry-based'])}>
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
          ))
        )}
      </CardContent>
    </Card>
  );
}
