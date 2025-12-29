import { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, Plus, ChevronLeft, ChevronRight, ExternalLink, Loader2, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  addMonths,
  isSameMonth,
  isWeekend,
  isSameDay,
  addDays,
  parseISO,
} from 'date-fns';
import { AddLessonDialog } from '@/components/calendar/AddLessonDialog';
import { ActivityDetailModal, CalendarActivity, quartileConfig, quartileOrder } from '@/components/calendar/ActivityDetailModal';
import { EditActivityDialog } from '@/components/calendar/EditActivityDialog';
import { CaliforniaStandard } from '@/data/californiaStandards';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { generateActivitiesForEvent } from '@/lib/activityGenerator';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const weekDaysMobile = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const typeColors: Record<string, string> = {
  'inquiry-based': 'bg-gold/20 border-gold/40 text-gold',
  'primary-sources': 'bg-navy/20 border-navy/40 text-navy',
  'group-activity': 'bg-success/20 border-success/40 text-success',
  'close-reading': 'bg-terracotta/20 border-terracotta/40 text-terracotta',
  'chronological-thinking': 'bg-secondary/50 border-secondary text-secondary-foreground',
  'cross-disciplinary': 'bg-sage/20 border-sage/40 text-sage',
};

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: string;
  unit: string;
  activities: CalendarActivity[];
}

const PacingCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 11, 1)); // December 2025
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [isAddLessonOpen, setIsAddLessonOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<CalendarActivity | null>(null);
  
  const queryClient = useQueryClient();

  // Fetch calendar events with activities from Supabase
  const { data: calendarEvents = [], isLoading } = useQuery({
    queryKey: ['pacing-calendar-events'],
    queryFn: async () => {
      // Fetch events
      const { data: events, error: eventsError } = await supabase
        .from('cra_pacing_calendar')
        .select('id, title, event_date, strategy_type, unit, topic')
        .order('event_date', { ascending: true });

      if (eventsError) throw eventsError;

      // Fetch all activities
      const { data: activities, error: activitiesError } = await supabase
        .from('cra_calendar_activities')
        .select('*');

      if (activitiesError) throw activitiesError;

      // Map activities to events
      return events.map((event) => ({
        id: event.id,
        title: event.title,
        date: parseISO(event.event_date),
        type: event.strategy_type || 'inquiry-based',
        unit: event.unit || event.topic,
        activities: activities
          .filter((a) => a.calendar_event_id === event.id)
          .map((a) => ({
            id: a.id,
            calendar_event_id: a.calendar_event_id,
            quartile: a.quartile as CalendarActivity['quartile'],
            title: a.title,
            description: a.description,
            learning_styles: a.learning_styles || [],
            duration: a.duration,
            materials: a.materials || [],
            instructions: a.instructions || [],
          })),
      }));
    },
  });

  // Derive selectedEvent from the latest query data to avoid stale state
  const selectedEvent = useMemo(() => {
    if (!selectedEventId) return null;
    return calendarEvents.find(e => e.id === selectedEventId) ?? null;
  }, [calendarEvents, selectedEventId]);

  // Mutation for creating new lessons with activities
  const createLessonMutation = useMutation({
    mutationFn: async (events: Array<{ title: string; event_date: string; topic: string; unit: string; strategy_type: string }>) => {
      // Insert calendar events
      const { data: createdEvents, error: eventsError } = await supabase
        .from('cra_pacing_calendar')
        .insert(events)
        .select();

      if (eventsError) throw eventsError;

      // Generate and insert activities for each event
      const allActivities: Array<{
        calendar_event_id: string;
        quartile: string;
        title: string;
        description: string;
        learning_styles: string[];
        duration: number;
        materials: string[];
        instructions: string[];
      }> = [];

      for (const event of createdEvents) {
        const generatedActivities = generateActivitiesForEvent(event.id, event.topic);
        allActivities.push(
          ...generatedActivities.map((activity) => ({
            calendar_event_id: event.id,
            quartile: activity.quartile,
            title: activity.title,
            description: activity.description,
            learning_styles: activity.learning_styles,
            duration: activity.duration,
            materials: activity.materials,
            instructions: activity.instructions,
          }))
        );
      }

      if (allActivities.length > 0) {
        const { error: activitiesError } = await supabase
          .from('cra_calendar_activities')
          .insert(allActivities);

        if (activitiesError) throw activitiesError;
      }

      return createdEvents;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pacing-calendar-events'] });
      toast.success('Lessons and activities added to calendar!');
    },
    onError: (error) => {
      toast.error('Failed to add lessons: ' + error.message);
    },
  });

  // Mutation for updating an activity
  const updateActivityMutation = useMutation({
    mutationFn: async (activity: CalendarActivity) => {
      const { error } = await supabase
        .from('cra_calendar_activities')
        .update({
          title: activity.title,
          description: activity.description,
          duration: activity.duration,
          learning_styles: activity.learning_styles,
          materials: activity.materials,
          instructions: activity.instructions,
        })
        .eq('id', activity.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pacing-calendar-events'] });
      toast.success('Activity updated!');
      setEditingActivity(null);
    },
    onError: (error) => {
      toast.error('Failed to update activity: ' + error.message);
    },
  });

  // Handler for selecting a different activity for a quartile
  const handleSelectActivity = async (eventId: string, quartile: string, activity: Omit<CalendarActivity, 'id'>) => {
    // Always use upsert - the unique constraint will handle update vs insert
    const { error } = await supabase
      .from('cra_calendar_activities')
      .upsert({
        calendar_event_id: eventId,
        quartile: quartile,
        title: activity.title,
        description: activity.description,
        duration: activity.duration,
        learning_styles: activity.learning_styles,
        materials: activity.materials,
        instructions: activity.instructions,
      }, { 
        onConflict: 'calendar_event_id,quartile',
        ignoreDuplicates: false 
      });

    if (error) {
      toast.error('Failed to assign activity: ' + error.message);
    } else {
      queryClient.invalidateQueries({ queryKey: ['pacing-calendar-events'] });
      toast.success('Activity assigned!');
    }
  };

  // Mutation for deleting a single lesson
  const deleteLessonMutation = useMutation({
    mutationFn: async (eventId: string) => {
      const { error } = await supabase
        .from('cra_pacing_calendar')
        .delete()
        .eq('id', eventId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pacing-calendar-events'] });
      toast.success('Lesson deleted from calendar');
      setSelectedEventId(null);
      setIsDeleteDialogOpen(false);
      setIsActivityModalOpen(false);
    },
    onError: (error) => {
      toast.error('Failed to delete lesson: ' + error.message);
    },
  });

  // Mutation for deleting all lessons in a unit
  const deleteUnitMutation = useMutation({
    mutationFn: async (unit: string) => {
      const { error } = await supabase
        .from('cra_pacing_calendar')
        .delete()
        .eq('unit', unit);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pacing-calendar-events'] });
      toast.success('All lessons for this unit deleted from calendar');
      setSelectedEventId(null);
      setIsDeleteDialogOpen(false);
      setIsActivityModalOpen(false);
    },
    onError: (error) => {
      toast.error('Failed to delete unit lessons: ' + error.message);
    },
  });

  const handleDeleteSingleLesson = () => {
    if (selectedEvent) {
      deleteLessonMutation.mutate(selectedEvent.id);
    }
  };

  const handleDeleteUnitLessons = () => {
    if (selectedEvent) {
      deleteUnitMutation.mutate(selectedEvent.unit);
    }
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEventId(event.id);
    setIsActivityModalOpen(true);
  };

  const handleEditActivity = (activity: CalendarActivity) => {
    setEditingActivity(activity);
  };

  const handleSaveActivity = (activity: CalendarActivity) => {
    updateActivityMutation.mutate(activity);
  };

  // Count events in the same unit as the selected event
  const eventsInUnit = selectedEvent 
    ? calendarEvents.filter(e => e.unit === selectedEvent.unit).length 
    : 0;

  // Generate all days for the calendar grid (including padding days from prev/next months)
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getEventsForDay = (day: Date) => {
    return calendarEvents.filter((event) => isSameDay(event.date, day));
  };

  const handleAddLesson = async (unit: CaliforniaStandard, startDate: Date, endDate: Date) => {
    const newEvents: Array<{ title: string; event_date: string; topic: string; unit: string; strategy_type: string }> = [];
    let currentDate = startDate;

    // Generate events for all weekdays between start and end date
    while (currentDate <= endDate) {
      if (!isWeekend(currentDate)) {
        newEvents.push({
          title: unit.title,
          event_date: format(currentDate, 'yyyy-MM-dd'),
          topic: `${unit.id}: ${unit.title}`,
          unit: `${unit.id}: ${unit.title}`,
          strategy_type: 'inquiry-based',
        });
      }
      currentDate = addDays(currentDate, 1);
    }

    await createLessonMutation.mutateAsync(newEvents);
  };

  return (
    <MainLayout 
      title="Pacing Calendar" 
      subtitle="Plan and organize your monthly lessons with engagement strategies"
    >
      {/* Calendar Integration Banner - Hidden on mobile */}
      <Card variant="strategy" className="mb-6 border-gold/50 hidden sm:block">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gold/10">
              <Calendar className="h-5 w-5 text-gold" />
            </div>
            <div>
              <h3 className="font-medium">Connect Google Calendar</h3>
              <p className="text-sm text-muted-foreground">
                Sync your teaching schedule to auto-generate engagement strategies
              </p>
            </div>
          </div>
          <Button variant="gold">
            <ExternalLink className="h-4 w-4 mr-2" />
            Connect Calendar
          </Button>
        </CardContent>
      </Card>

      {/* Month Navigation */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <Button 
            variant="parchment" 
            size="icon" 
            className="h-8 w-8 sm:h-10 sm:w-10"
            onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-serif text-base sm:text-lg font-bold min-w-[140px] sm:min-w-[180px] text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <Button 
            variant="parchment" 
            size="icon" 
            className="h-8 w-8 sm:h-10 sm:w-10"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="gold" size="sm" className="w-full sm:w-auto" onClick={() => setIsAddLessonOpen(true)} disabled={createLessonMutation.isPending}>
          {createLessonMutation.isPending ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Plus className="h-4 w-4 mr-2" />
          )}
          Add Lesson
        </Button>
      </div>

      {/* Monthly Calendar Grid */}
      <Card variant="parchment" className="overflow-hidden">
        <CardContent className="p-0">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 border-b border-border">
            {weekDays.map((day, index) => (
              <div
                key={day}
                className="py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-muted-foreground border-r border-border last:border-r-0"
              >
                <span className="hidden sm:inline">{day}</span>
                <span className="sm:hidden">{weekDaysMobile[index]}</span>
              </div>
            ))}
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            /* Calendar Days Grid */
            <div className="grid grid-cols-7">
              {calendarDays.map((day, index) => {
                const dayEvents = getEventsForDay(day);
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isWeekendDay = isWeekend(day);

                return (
                  <div
                    key={day.toISOString()}
                    className={cn(
                      "min-h-[60px] sm:min-h-[120px] p-1 sm:p-2 border-r border-b border-border last:border-r-0",
                      "[&:nth-child(7n)]:border-r-0",
                      !isCurrentMonth && "bg-muted/30",
                      isWeekendDay && isCurrentMonth && "bg-muted/10"
                    )}
                  >
                    {/* Day Number */}
                    <div
                      className={cn(
                        "text-xs sm:text-sm font-medium mb-0.5 sm:mb-1",
                        !isCurrentMonth && "text-muted-foreground/50",
                        isCurrentMonth && "text-foreground"
                      )}
                    >
                      {format(day, 'd')}
                    </div>

                    {/* Events/Units for the day */}
                    {isCurrentMonth && !isWeekendDay && dayEvents.length > 0 && (
                      <div className="space-y-0.5 sm:space-y-1">
                        {dayEvents.map((event) => (
                          <div
                            key={event.id}
                            onClick={() => handleEventClick(event)}
                            className={cn(
                              "p-0.5 sm:p-1.5 rounded text-[10px] sm:text-xs cursor-pointer transition-all hover:shadow-soft hover:scale-[1.02] border",
                              typeColors[event.type] || typeColors['inquiry-based']
                            )}
                          >
                            {/* Hide text on mobile, show dot indicator instead */}
                            <p className="font-medium text-foreground truncate hidden sm:block">{event.unit}</p>
                            {/* Activity Indicators */}
                            <div className="flex gap-0.5 sm:gap-1 sm:mt-1 justify-center sm:justify-start">
                              {quartileOrder.map((quartile) => {
                                const hasActivity = event.activities.some(a => a.quartile === quartile);
                                const config = quartileConfig[quartile];
                                return (
                                  <div
                                    key={quartile}
                                    className={cn(
                                      "w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full",
                                      hasActivity ? config.dotColor : "bg-muted"
                                    )}
                                    title={config.label}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Struggling Students Alert */}
      <Card variant="elevated" className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Personalized Plans for Struggling Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {[
              { name: 'Marcus Johnson', strategy: 'Living Timeline', style: 'Kinesthetic', note: 'Responds to movement activities' },
              { name: 'Olivia Davis', strategy: 'Artifact Analysis', style: 'Visual + Kinesthetic', note: 'Needs scaffolded activities' },
              { name: 'Liam Wilson', strategy: 'Historical Debate', style: 'Auditory', note: 'Benefits from role-playing' },
            ].map((student, index) => (
              <div
                key={student.name}
                className="p-4 rounded-lg bg-destructive/5 border border-destructive/20 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h4 className="font-medium">{student.name}</h4>
                <p className="text-sm text-muted-foreground mt-1">{student.note}</p>
                <div className="mt-3 space-y-2">
                  <Badge variant="outline" className="bg-gold/10 text-gold border-gold/30">
                    {student.strategy}
                  </Badge>
                  <p className="text-xs text-muted-foreground">Best for: {student.style}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activity Detail Modal */}
      <ActivityDetailModal
        event={selectedEvent}
        open={isActivityModalOpen}
        onOpenChange={setIsActivityModalOpen}
        onEditActivity={handleEditActivity}
        onDeleteEvent={() => setIsDeleteDialogOpen(true)}
        onSelectActivity={handleSelectActivity}
      />

      {/* Edit Activity Dialog */}
      <EditActivityDialog
        activity={editingActivity}
        open={!!editingActivity}
        onOpenChange={(open) => !open && setEditingActivity(null)}
        onSave={handleSaveActivity}
        isPending={updateActivityMutation.isPending}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Lesson</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2">
                <p>
                  <strong>"{selectedEvent?.title}"</strong> scheduled for {selectedEvent && format(selectedEvent.date, 'MMMM d, yyyy')}
                </p>
                <p>
                  This unit has <strong>{eventsInUnit} event{eventsInUnit !== 1 ? 's' : ''}</strong> on the calendar. What would you like to delete?
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="sm:mr-auto">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteSingleLesson}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteLessonMutation.isPending || deleteUnitMutation.isPending}
            >
              {deleteLessonMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              This Event Only
            </AlertDialogAction>
            <AlertDialogAction 
              onClick={handleDeleteUnitLessons}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteLessonMutation.isPending || deleteUnitMutation.isPending}
            >
              {deleteUnitMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              All {eventsInUnit} Unit Events
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Add Lesson Dialog */}
      <AddLessonDialog
        open={isAddLessonOpen}
        onOpenChange={setIsAddLessonOpen}
        onAddLesson={handleAddLesson}
      />
    </MainLayout>
  );
};

export default PacingCalendar;
