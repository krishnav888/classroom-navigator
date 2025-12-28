import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, Plus, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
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
} from 'date-fns';
import { AddLessonDialog } from '@/components/calendar/AddLessonDialog';
import { CaliforniaStandard } from '@/data/californiaStandards';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Mock events with actual dates in December 2025
const mockEvents = [
  {
    id: '1',
    title: 'Ancient Rome: Rise & Fall',
    date: new Date(2025, 11, 1), // Dec 1
    type: 'inquiry-based',
    unit: 'Unit 5: Ancient Civilizations',
  },
  {
    id: '2',
    title: 'Civil War Letters',
    date: new Date(2025, 11, 3), // Dec 3
    type: 'primary-sources',
    unit: 'Unit 6: Civil War Era',
  },
  {
    id: '3',
    title: 'American Revolution Debate',
    date: new Date(2025, 11, 5), // Dec 5
    type: 'group-activity',
    unit: 'Unit 4: Revolution',
  },
  {
    id: '4',
    title: 'Westward Expansion',
    date: new Date(2025, 11, 8), // Dec 8
    type: 'chronological-thinking',
    unit: 'Unit 7: Expansion',
  },
  {
    id: '5',
    title: 'Document Analysis',
    date: new Date(2025, 11, 10), // Dec 10
    type: 'close-reading',
    unit: 'Unit 5: Ancient Civilizations',
  },
  {
    id: '6',
    title: 'Geography & Power',
    date: new Date(2025, 11, 12), // Dec 12
    type: 'cross-disciplinary',
    unit: 'Unit 8: Geography',
  },
  {
    id: '7',
    title: 'Industrial Revolution',
    date: new Date(2025, 11, 15), // Dec 15
    type: 'inquiry-based',
    unit: 'Unit 9: Industrialization',
  },
  {
    id: '8',
    title: 'Primary Source Workshop',
    date: new Date(2025, 11, 17), // Dec 17
    type: 'primary-sources',
    unit: 'Unit 6: Civil War Era',
  },
  {
    id: '9',
    title: 'Constitutional Debate',
    date: new Date(2025, 11, 19), // Dec 19
    type: 'group-activity',
    unit: 'Unit 4: Revolution',
  },
];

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
}

const PacingCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 11, 1)); // December 2025
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isAddLessonOpen, setIsAddLessonOpen] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(mockEvents);

  // Generate all days for the calendar grid (including padding days from prev/next months)
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getEventsForDay = (day: Date) => {
    return calendarEvents.filter((event) => isSameDay(event.date, day));
  };

  const handleAddLesson = (unit: CaliforniaStandard, startDate: Date, endDate: Date) => {
    const newEvents: CalendarEvent[] = [];
    let currentDate = startDate;
    let eventId = Date.now();

    // Generate events for all weekdays between start and end date
    while (currentDate <= endDate) {
      if (!isWeekend(currentDate)) {
        newEvents.push({
          id: `lesson-${eventId++}`,
          title: unit.title,
          date: new Date(currentDate),
          type: 'inquiry-based', // Default type
          unit: `${unit.id}: ${unit.title}`,
        });
      }
      currentDate = addDays(currentDate, 1);
    }

    setCalendarEvents((prev) => [...prev, ...newEvents]);
  };

  return (
    <MainLayout 
      title="Pacing Calendar" 
      subtitle="Plan and organize your monthly lessons with engagement strategies"
    >
      {/* Calendar Integration Banner */}
      <Card variant="strategy" className="mb-6 border-gold/50">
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
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button 
            variant="parchment" 
            size="icon" 
            onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-serif text-lg font-bold min-w-[180px] text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <Button 
            variant="parchment" 
            size="icon" 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="gold" onClick={() => setIsAddLessonOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Lesson
        </Button>
      </div>

      {/* Monthly Calendar Grid */}
      <Card variant="parchment" className="overflow-hidden">
        <CardContent className="p-0">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 border-b border-border">
            {weekDays.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-sm font-medium text-muted-foreground border-r border-border last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days Grid */}
          <div className="grid grid-cols-7">
            {calendarDays.map((day, index) => {
              const dayEvents = getEventsForDay(day);
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isWeekendDay = isWeekend(day);

              return (
                <div
                  key={day.toISOString()}
                  className={cn(
                    "min-h-[120px] p-2 border-r border-b border-border last:border-r-0",
                    "[&:nth-child(7n)]:border-r-0",
                    !isCurrentMonth && "bg-muted/30",
                    isWeekendDay && isCurrentMonth && "bg-muted/10"
                  )}
                >
                  {/* Day Number */}
                  <div
                    className={cn(
                      "text-sm font-medium mb-1",
                      !isCurrentMonth && "text-muted-foreground/50",
                      isCurrentMonth && "text-foreground"
                    )}
                  >
                    {format(day, 'd')}
                  </div>

                  {/* Events/Units for the day */}
                  {isCurrentMonth && !isWeekendDay && dayEvents.length > 0 && (
                    <div className="space-y-1">
                      {dayEvents.map((event) => (
                        <div
                          key={event.id}
                          onClick={() => setSelectedEvent(event)}
                          className={cn(
                            "p-1.5 rounded text-xs cursor-pointer transition-all hover:shadow-soft hover:scale-[1.02] border",
                            typeColors[event.type]
                          )}
                        >
                          <p className="font-medium text-foreground truncate">{event.unit}</p>
                          <p className="text-muted-foreground truncate">{event.title}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Struggling Students Alert */}
      <Card variant="elevated" className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Personalized Plans for Struggling Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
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

      {/* Event Detail Modal */}
      <Dialog open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif">{selectedEvent?.title}</DialogTitle>
            <DialogDescription>{selectedEvent?.unit}</DialogDescription>
          </DialogHeader>
          
          {selectedEvent && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{format(selectedEvent.date, 'EEEE, MMMM d, yyyy')}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Strategy Type:</span>
                <Badge 
                  variant="outline" 
                  className={cn("capitalize", typeColors[selectedEvent.type])}
                >
                  {selectedEvent.type.replace('-', ' ')}
                </Badge>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button variant="gold" className="flex-1">Edit Lesson</Button>
                <Button variant="outline" className="flex-1">View Details</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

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
