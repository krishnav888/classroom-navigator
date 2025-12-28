import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';

interface UpcomingActivity {
  id: string;
  title: string;
  type: string;
  time: string;
  duration: number;
  students: number;
  icon: string;
}

const typeIcons: Record<string, string> = {
  'inquiry-based': '🔍',
  'primary-sources': '📜',
  'group-activity': '⚖️',
  'chronological-thinking': '🗺️',
  'close-reading': '📖',
  'argumentative-writing': '✍️',
  'cross-disciplinary': '🔗',
};

export function useUpcomingActivities(limit = 4) {
  return useQuery({
    queryKey: ['upcoming-activities', limit],
    queryFn: async (): Promise<UpcomingActivity[]> => {
      const today = format(new Date(), 'yyyy-MM-dd');

      // Get upcoming events
      const { data: events, error: eventsError } = await supabase
        .from('cra_pacing_calendar')
        .select('id, title, event_date, start_time, strategy_type')
        .gte('event_date', today)
        .eq('completed', false)
        .order('event_date', { ascending: true })
        .order('start_time', { ascending: true })
        .limit(limit);

      if (eventsError) throw eventsError;
      if (!events || events.length === 0) return [];

      // Get student count
      const { count: studentCount } = await supabase
        .from('cra_students')
        .select('*', { count: 'exact', head: true });

      // Format activities
      return events.map((event) => {
        const eventDate = parseISO(event.event_date);
        let dateLabel: string;

        if (isToday(eventDate)) {
          dateLabel = 'Today';
        } else if (isTomorrow(eventDate)) {
          dateLabel = 'Tomorrow';
        } else {
          dateLabel = format(eventDate, 'MMM d');
        }

        const timeLabel = event.start_time 
          ? format(new Date(`2000-01-01T${event.start_time}`), 'h:mm a')
          : '';

        const strategyType = event.strategy_type || 'inquiry-based';

        return {
          id: event.id,
          title: event.title,
          type: strategyType,
          time: timeLabel ? `${dateLabel}, ${timeLabel}` : dateLabel,
          duration: 45, // Default duration
          students: studentCount || 0,
          icon: typeIcons[strategyType] || '📚',
        };
      });
    },
  });
}
