import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, Plus, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const mockEvents = [
  {
    id: '1',
    title: 'Ancient Rome: Rise & Fall',
    day: 'Monday',
    time: '9:00 AM - 10:30 AM',
    type: 'inquiry-based',
    strategies: ['Historical Mystery Investigation'],
    students: 28,
  },
  {
    id: '2',
    title: 'Civil War Letters',
    day: 'Monday',
    time: '1:00 PM - 2:30 PM',
    type: 'primary-sources',
    strategies: ['Letters from the Past'],
    students: 25,
  },
  {
    id: '3',
    title: 'American Revolution Debate',
    day: 'Tuesday',
    time: '10:00 AM - 11:30 AM',
    type: 'group-activity',
    strategies: ['Historical Debate'],
    students: 30,
  },
  {
    id: '4',
    title: 'Westward Expansion',
    day: 'Wednesday',
    time: '9:00 AM - 10:00 AM',
    type: 'chronological-thinking',
    strategies: ['Migration Mapping'],
    students: 27,
  },
  {
    id: '5',
    title: 'Document Analysis',
    day: 'Thursday',
    time: '11:00 AM - 12:00 PM',
    type: 'close-reading',
    strategies: ['Document Detective'],
    students: 26,
  },
  {
    id: '6',
    title: 'Geography & Power',
    day: 'Friday',
    time: '9:30 AM - 10:30 AM',
    type: 'cross-disciplinary',
    strategies: ['Geography & Power'],
    students: 28,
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

const TeachingPlan = () => {
  const [currentWeek, setCurrentWeek] = useState(0);

  return (
    <MainLayout 
      title="Teaching Plan" 
      subtitle="Plan and organize your weekly lessons with engagement strategies"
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

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button variant="parchment" size="icon" onClick={() => setCurrentWeek(w => w - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-serif text-lg font-bold">
            Week of January {13 + currentWeek * 7}, 2025
          </h2>
          <Button variant="parchment" size="icon" onClick={() => setCurrentWeek(w => w + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="gold">
          <Plus className="h-4 w-4 mr-2" />
          Add Lesson
        </Button>
      </div>

      {/* Weekly Calendar Grid */}
      <div className="grid gap-4 md:grid-cols-5">
        {weekDays.map((day, dayIndex) => {
          const dayEvents = mockEvents.filter(e => e.day === day);
          return (
            <div key={day} className="animate-slide-up" style={{ animationDelay: `${dayIndex * 50}ms` }}>
              <Card variant="parchment" className="h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">{day}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className={cn(
                        "p-3 rounded-lg border-2 cursor-pointer transition-all hover:shadow-soft",
                        typeColors[event.type]
                      )}
                    >
                      <h4 className="font-medium text-sm text-foreground">{event.title}</h4>
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <Users className="h-3 w-3" />
                        {event.students} students
                      </div>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {event.strategies[0]}
                      </Badge>
                    </div>
                  ))}
                  {dayEvents.length === 0 && (
                    <div className="h-24 flex items-center justify-center border-2 border-dashed border-border rounded-lg">
                      <p className="text-sm text-muted-foreground">No lessons</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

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
    </MainLayout>
  );
};

export default TeachingPlan;
