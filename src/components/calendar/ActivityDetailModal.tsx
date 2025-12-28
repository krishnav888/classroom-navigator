import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, Edit2, BookOpen, Users, Check, Filter, Loader2 } from 'lucide-react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useAvailableStrategies, useAssignStrategyToEvent } from '@/hooks/useEventStrategies';
import { EngagementStrategy, EngagementType } from '@/types';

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
  onSelectActivity?: (eventId: string, quartile: string, activity: Omit<CalendarActivity, 'id'>) => Promise<void>;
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

const activityTypes: { value: EngagementType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'inquiry-based', label: 'Inquiry Based' },
  { value: 'primary-sources', label: 'Primary Sources' },
  { value: 'group-activity', label: 'Group Activity' },
  { value: 'close-reading', label: 'Close Reading' },
  { value: 'argumentative-writing', label: 'Argumentative Writing' },
  { value: 'chronological-thinking', label: 'Chronological Thinking' },
  { value: 'cross-disciplinary', label: 'Cross Disciplinary' },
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
  const [selectedStrategyId, setSelectedStrategyId] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<EngagementType | 'all'>('all');
  const [isSavingActivity, setIsSavingActivity] = useState(false);

  // Fetch strategies from database
  const { data: strategies = [], isLoading: isLoadingStrategies } = useAvailableStrategies(
    typeFilter === 'all' ? undefined : typeFilter
  );

  // Mutation to assign strategy to event
  const assignStrategy = useAssignStrategyToEvent();

  // Get current activity for selected quartile
  const currentActivity = useMemo(() => {
    if (!event) return null;
    return event.activities.find((a) => a.quartile === selectedQuartile);
  }, [event, selectedQuartile]);

  // Filter out the current activity from the list
  const availableStrategies = useMemo(() => {
    return strategies.filter((s) => s.title !== currentActivity?.title);
  }, [strategies, currentActivity]);

  if (!event) return null;

  const handleQuartileChange = (quartile: string) => {
    setSelectedQuartile(quartile as typeof selectedQuartile);
    setSelectedStrategyId(null);
  };

  const handleSelectStrategy = async () => {
    if (!selectedStrategyId || !onSelectActivity) return;

    const selectedStrategy = strategies.find((s) => s.id === selectedStrategyId);
    if (!selectedStrategy) return;

    // Create activity from strategy (without id - let DB handle it)
    const activityToSave: Omit<CalendarActivity, 'id'> = {
      calendar_event_id: event.id,
      quartile: selectedQuartile,
      title: selectedStrategy.title,
      description: selectedStrategy.description,
      learning_styles: selectedStrategy.targetLearningStyles,
      duration: selectedStrategy.duration,
      materials: selectedStrategy.materials || [],
      instructions: selectedStrategy.instructions,
    };

    setIsSavingActivity(true);
    try {
      // Assign strategy to event in the junction table
      assignStrategy.mutate({
        eventId: event.id,
        strategyId: selectedStrategyId,
        quartile: selectedQuartile,
      });

      // Also update the calendar activity - await to ensure UI updates after save
      await onSelectActivity(event.id, selectedQuartile, activityToSave);
      setSelectedStrategyId(null);
    } finally {
      setIsSavingActivity(false);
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

        {/* Assign Button - Shown at top when strategy is selected */}
        {selectedStrategyId && onSelectActivity && (
          <div className="pb-2">
            <Button
              onClick={handleSelectStrategy}
              className="w-full"
              variant="gold"
              size="lg"
              disabled={assignStrategy.isPending || isSavingActivity}
            >
              {(assignStrategy.isPending || isSavingActivity) ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Check className="h-4 w-4 mr-2" />
              )}
              Assign Selected Strategy
            </Button>
          </div>
        )}

        {/* Quartile Tabs */}
        <Tabs value={selectedQuartile} onValueChange={handleQuartileChange} className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-12 bg-muted border-2 border-border rounded-lg p-1">
            {quartileOrder.map((quartile) => {
              const config = quartileConfig[quartile];
              const hasActivity = event.activities.some((a) => a.quartile === quartile);
              return (
                <TabsTrigger
                  key={quartile}
                  value={quartile}
                  className={cn(
                    "relative text-sm font-medium rounded-md transition-all",
                    "data-[state=inactive]:bg-transparent data-[state=inactive]:text-muted-foreground",
                    "data-[state=active]:shadow-md",
                    selectedQuartile === quartile && config.color
                  )}
                >
                  <span className="mr-1.5">{config.icon}</span>
                  <span className="hidden sm:inline">{config.label}</span>
                  {hasActivity && (
                    <span className={cn("absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ring-2 ring-background", config.dotColor)} />
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {quartileOrder.map((quartile) => {
            const config = quartileConfig[quartile];
            const activity = event.activities.find((a) => a.quartile === quartile);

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

                    {/* Strategy Selection from Database */}
                    {onSelectActivity && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-medium text-muted-foreground">
                            Choose from Strategy Library:
                          </h5>
                          <Select
                            value={typeFilter}
                            onValueChange={(v) => setTypeFilter(v as EngagementType | 'all')}
                          >
                            <SelectTrigger className="w-[180px] h-8 text-xs">
                              <Filter className="h-3 w-3 mr-1" />
                              <SelectValue placeholder="Filter by type" />
                            </SelectTrigger>
                            <SelectContent>
                              {activityTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {isLoadingStrategies ? (
                          <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                          </div>
                        ) : availableStrategies.length === 0 ? (
                          <div className="text-center py-6 text-muted-foreground border border-dashed rounded-lg">
                            <p className="text-sm">No strategies found. Add strategies on the Strategies page.</p>
                          </div>
                        ) : (
                          <RadioGroup
                            value={selectedStrategyId || ''}
                            onValueChange={setSelectedStrategyId}
                            className="space-y-2"
                          >
                            {availableStrategies.map((strategy) => {
                              const isCurrentActivity = activity && activity.title === strategy.title;
                              return (
                                <div
                                  key={strategy.id}
                                  className={cn(
                                    "flex items-start space-x-3 p-3 rounded-lg border transition-all cursor-pointer",
                                    selectedStrategyId === strategy.id
                                      ? "border-primary bg-primary/5"
                                      : "border-border hover:border-muted-foreground/50",
                                    isCurrentActivity && "opacity-60"
                                  )}
                                  onClick={() => !isCurrentActivity && setSelectedStrategyId(strategy.id)}
                                >
                                  <RadioGroupItem
                                    value={strategy.id}
                                    id={strategy.id}
                                    disabled={isCurrentActivity}
                                    className="mt-1"
                                  />
                                  <Label htmlFor={strategy.id} className="flex-1 cursor-pointer">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">{strategy.icon}</span>
                                      <span className="font-medium">{strategy.title}</span>
                                      {isCurrentActivity && (
                                        <Badge variant="secondary" className="text-xs">
                                          <Check className="h-3 w-3 mr-1" />
                                          Current
                                        </Badge>
                                      )}
                                      <Badge variant="outline" className="text-xs capitalize">
                                        {strategy.type.replace('-', ' ')}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                      {strategy.description}
                                    </p>
                                    <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                                      <span className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        {strategy.duration} min
                                      </span>
                                      <span>{strategy.targetLearningStyles.join(', ')}</span>
                                      {strategy.gamificationPoints && strategy.gamificationPoints > 0 && (
                                        <span className="text-gold">⭐ {strategy.gamificationPoints} pts</span>
                                      )}
                                    </div>
                                  </Label>
                                </div>
                              );
                            })}
                          </RadioGroup>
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
