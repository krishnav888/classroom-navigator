import { format } from 'date-fns';
import { Calendar, Clock, Edit2, BookOpen, Users } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

export interface CalendarActivity {
  id: string;
  calendar_event_id: string;
  quartile: 'struggling' | 'developing' | 'proficient' | 'advanced';
  title: string;
  description: string | null;
  learning_styles: string[];
  duration: number;
  materials: string[];
  instructions: string[];
}

interface CalendarEventWithActivities {
  id: string;
  title: string;
  date: Date;
  type: string;
  unit: string;
  activities: CalendarActivity[];
}

interface ActivityDetailModalProps {
  event: CalendarEventWithActivities | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEditActivity: (activity: CalendarActivity) => void;
  onDeleteEvent: () => void;
}

const quartileConfig = {
  struggling: {
    label: 'Struggling',
    color: 'bg-destructive/10 border-destructive/30 text-destructive',
    dotColor: 'bg-destructive',
    icon: '🔴',
  },
  developing: {
    label: 'Developing',
    color: 'bg-warning/10 border-warning/30 text-warning',
    dotColor: 'bg-warning',
    icon: '🟡',
  },
  proficient: {
    label: 'Proficient',
    color: 'bg-success/10 border-success/30 text-success',
    dotColor: 'bg-success',
    icon: '🟢',
  },
  advanced: {
    label: 'Advanced',
    color: 'bg-gold/10 border-gold/30 text-gold',
    dotColor: 'bg-gold',
    icon: '🟠',
  },
};

const quartileOrder: Array<'struggling' | 'developing' | 'proficient' | 'advanced'> = [
  'struggling',
  'developing',
  'proficient',
  'advanced',
];

export function ActivityDetailModal({
  event,
  open,
  onOpenChange,
  onEditActivity,
  onDeleteEvent,
}: ActivityDetailModalProps) {
  if (!event) return null;

  const sortedActivities = [...event.activities].sort(
    (a, b) => quartileOrder.indexOf(a.quartile) - quartileOrder.indexOf(b.quartile)
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">{event.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {format(event.date, 'EEEE, MMMM d, yyyy')}
            </span>
            <Badge variant="outline" className="capitalize">
              {event.type.replace('-', ' ')}
            </Badge>
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            {sortedActivities.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No activities created for this event yet.</p>
              </div>
            ) : (
              sortedActivities.map((activity) => {
                const config = quartileConfig[activity.quartile];
                return (
                  <div
                    key={activity.id}
                    className={cn(
                      'p-4 rounded-lg border transition-all hover:shadow-soft',
                      config.color
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{config.icon}</span>
                          <Badge variant="outline" className={config.color}>
                            {config.label}
                          </Badge>
                        </div>
                        <h4 className="font-medium text-foreground">{activity.title}</h4>
                        {activity.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {activity.description}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-3 mt-3 text-sm">
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {activity.duration} min
                          </span>
                          {activity.learning_styles.length > 0 && (
                            <span className="flex items-center gap-1.5">
                              <Users className="h-3.5 w-3.5" />
                              {activity.learning_styles.join(', ')}
                            </span>
                          )}
                        </div>
                        {activity.materials.length > 0 && (
                          <div className="mt-2">
                            <span className="text-xs text-muted-foreground">Materials: </span>
                            <span className="text-xs">{activity.materials.join(', ')}</span>
                          </div>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEditActivity(activity)}
                        className="shrink-0"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Close
          </Button>
          <Button variant="destructive" onClick={onDeleteEvent}>
            Delete Event
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { quartileConfig, quartileOrder };
