import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, Edit2, BookOpen, Users, Check } from 'lucide-react';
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
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { generateActivitiesForEvent } from '@/lib/activityGenerator';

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
  onSelectActivity?: (eventId: string, quartile: string, activity: CalendarActivity) => void;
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
  onSelectActivity,
}: ActivityDetailModalProps) {
  const [selectedQuartile, setSelectedQuartile] = useState<'struggling' | 'developing' | 'proficient' | 'advanced'>('struggling');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);

  if (!event) return null;

  // Get current activity for selected quartile
  const currentActivity = event.activities.find((a) => a.quartile === selectedQuartile);

  // Generate alternative activities for the selected quartile
  const generatedActivities = generateActivitiesForEvent(event.id, event.unit);
  const alternativeActivities = generatedActivities.filter((a) => a.quartile === selectedQuartile);

  const handleQuartileChange = (quartile: string) => {
    setSelectedQuartile(quartile as typeof selectedQuartile);
    setSelectedActivityId(null);
  };

  const handleSelectActivity = () => {
    if (selectedActivityId && onSelectActivity) {
      const selected = alternativeActivities.find((_, idx) => `alt-${idx}` === selectedActivityId);
      if (selected) {
        const activityToSave: CalendarActivity = {
          id: currentActivity?.id || '',
          calendar_event_id: event.id,
          quartile: selectedQuartile,
          title: selected.title,
          description: selected.description,
          learning_styles: selected.learning_styles,
          duration: selected.duration,
          materials: selected.materials,
          instructions: selected.instructions,
        };
        onSelectActivity(event.id, selectedQuartile, activityToSave);
        setSelectedActivityId(null);
      }
    }
  };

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

        {/* Quartile Tabs */}
        <Tabs value={selectedQuartile} onValueChange={handleQuartileChange} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-muted/50">
            {quartileOrder.map((quartile) => {
              const config = quartileConfig[quartile];
              const hasActivity = event.activities.some((a) => a.quartile === quartile);
              return (
                <TabsTrigger
                  key={quartile}
                  value={quartile}
                  className={cn(
                    "text-xs relative",
                    selectedQuartile === quartile && config.color
                  )}
                >
                  <span className="mr-1">{config.icon}</span>
                  <span className="hidden sm:inline">{config.label}</span>
                  {hasActivity && (
                    <span className={cn("absolute -top-1 -right-1 w-2 h-2 rounded-full", config.dotColor)} />
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {quartileOrder.map((quartile) => {
            const config = quartileConfig[quartile];
            const activity = event.activities.find((a) => a.quartile === quartile);
            const alternatives = generatedActivities.filter((a) => a.quartile === quartile);

            return (
              <TabsContent key={quartile} value={quartile} className="mt-4">
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-4">
                    {/* Current Activity */}
                    {activity ? (
                      <div className={cn("p-4 rounded-lg border", config.color)}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className={config.color}>
                                Current Activity
                              </Badge>
                            </div>
                            <h4 className="font-medium text-foreground">{activity.title}</h4>
                            {activity.description && (
                              <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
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
                    ) : (
                      <div className="text-center py-6 text-muted-foreground border border-dashed rounded-lg">
                        <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No activity assigned for this quartile.</p>
                      </div>
                    )}

                    {/* Alternative Activities Selection */}
                    {onSelectActivity && alternatives.length > 0 && (
                      <div className="space-y-3">
                        <h5 className="text-sm font-medium text-muted-foreground">
                          Choose a Different Activity:
                        </h5>
                        <RadioGroup
                          value={selectedActivityId || ''}
                          onValueChange={setSelectedActivityId}
                          className="space-y-2"
                        >
                          {alternatives.map((alt, idx) => {
                            const altId = `alt-${idx}`;
                            const isCurrentActivity = activity && activity.title === alt.title;
                            return (
                              <div
                                key={altId}
                                className={cn(
                                  "flex items-start space-x-3 p-3 rounded-lg border transition-all cursor-pointer",
                                  selectedActivityId === altId
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:border-muted-foreground/50",
                                  isCurrentActivity && "opacity-60"
                                )}
                                onClick={() => !isCurrentActivity && setSelectedActivityId(altId)}
                              >
                                <RadioGroupItem
                                  value={altId}
                                  id={altId}
                                  disabled={isCurrentActivity}
                                  className="mt-1"
                                />
                                <Label htmlFor={altId} className="flex-1 cursor-pointer">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium">{alt.title}</span>
                                    {isCurrentActivity && (
                                      <Badge variant="secondary" className="text-xs">
                                        <Check className="h-3 w-3 mr-1" />
                                        Current
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {alt.description}
                                  </p>
                                  <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                                    <span>{alt.duration} min</span>
                                    <span>{alt.learning_styles.join(', ')}</span>
                                  </div>
                                </Label>
                              </div>
                            );
                          })}
                        </RadioGroup>

                        {selectedActivityId && (
                          <Button
                            onClick={handleSelectActivity}
                            className="w-full"
                            variant="gold"
                          >
                            <Check className="h-4 w-4 mr-2" />
                            Assign Selected Activity
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
            );
          })}
        </Tabs>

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
