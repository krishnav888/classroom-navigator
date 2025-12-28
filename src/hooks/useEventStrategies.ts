import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { EngagementStrategy, EngagementType, LearningStyle } from '@/types';
import { toast } from 'sonner';

// Type for database engagement strategy row
interface DbStrategy {
  id: string;
  type: string;
  title: string;
  description: string;
  duration: number;
  target_learning_styles: string[];
  difficulty: string;
  materials: string[] | null;
  instructions: string[];
  gamification_points: number | null;
  icon: string;
  is_custom: boolean;
  created_at: string;
}

// Convert DB row to frontend type
function toEngagementStrategy(db: DbStrategy): EngagementStrategy {
  return {
    id: db.id,
    type: db.type as EngagementType,
    title: db.title,
    description: db.description,
    duration: db.duration,
    targetLearningStyles: db.target_learning_styles as LearningStyle[],
    difficulty: db.difficulty as 'easy' | 'medium' | 'challenging',
    materials: db.materials || [],
    instructions: db.instructions,
    gamificationPoints: db.gamification_points || 0,
    icon: db.icon,
  };
}

// Fetch all available strategies from the database
export function useAvailableStrategies(type?: EngagementType, learningStyle?: LearningStyle) {
  return useQuery({
    queryKey: ['available-strategies', type, learningStyle],
    queryFn: async () => {
      let query = supabase
        .from('cra_engagement_strategies')
        .select('*')
        .order('title', { ascending: true });

      if (type) {
        query = query.eq('type', type);
      }

      if (learningStyle) {
        query = query.contains('target_learning_styles', [learningStyle]);
      }

      const { data, error } = await query;

      if (error) throw error;
      return (data as DbStrategy[]).map(toEngagementStrategy);
    },
  });
}

// Interface for event-strategy link with strategy details
interface EventStrategyLink {
  id: string;
  event_id: string;
  strategy_id: string;
  quartile: string;
  strategy: EngagementStrategy;
}

// Fetch strategies linked to a specific event
export function useEventStrategies(eventId: string | undefined) {
  return useQuery({
    queryKey: ['event-strategies', eventId],
    queryFn: async () => {
      if (!eventId) return [];

      const { data, error } = await supabase
        .from('cra_event_strategies')
        .select(`
          id,
          event_id,
          strategy_id,
          quartile,
          strategy:cra_engagement_strategies(*)
        `)
        .eq('event_id', eventId);

      if (error) throw error;

      return (data || []).map((link: any) => ({
        id: link.id,
        event_id: link.event_id,
        strategy_id: link.strategy_id,
        quartile: link.quartile,
        strategy: toEngagementStrategy(link.strategy),
      })) as EventStrategyLink[];
    },
    enabled: !!eventId,
  });
}

// Assign a strategy to an event for a specific quartile
export function useAssignStrategyToEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      eventId,
      strategyId,
      quartile,
    }: {
      eventId: string;
      strategyId: string;
      quartile: string;
    }) => {
      // Upsert: insert or update if exists (unique constraint on event_id + quartile)
      const { data, error } = await supabase
        .from('cra_event_strategies')
        .upsert(
          {
            event_id: eventId,
            strategy_id: strategyId,
            quartile: quartile,
          },
          {
            onConflict: 'event_id,quartile',
          }
        )
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['event-strategies', variables.eventId] });
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast.success('Strategy assigned successfully');
    },
    onError: (error) => {
      console.error('Error assigning strategy:', error);
      toast.error('Failed to assign strategy');
    },
  });
}

// Remove a strategy link from an event
export function useRemoveEventStrategy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ linkId, eventId }: { linkId: string; eventId: string }) => {
      const { error } = await supabase
        .from('cra_event_strategies')
        .delete()
        .eq('id', linkId);

      if (error) throw error;
      return { linkId, eventId };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['event-strategies', variables.eventId] });
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast.success('Strategy removed');
    },
    onError: (error) => {
      console.error('Error removing strategy:', error);
      toast.error('Failed to remove strategy');
    },
  });
}
