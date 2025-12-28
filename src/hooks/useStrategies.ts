import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { EngagementStrategy, EngagementType, LearningStyle } from '@/types';
import { toast } from 'sonner';

// Database type mapping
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

// Convert database record to frontend type
function toEngagementStrategy(db: DbStrategy): EngagementStrategy {
  return {
    id: db.id,
    type: db.type as EngagementType,
    title: db.title,
    description: db.description,
    duration: db.duration,
    targetLearningStyles: db.target_learning_styles as LearningStyle[],
    difficulty: db.difficulty as 'easy' | 'medium' | 'challenging',
    materials: db.materials || undefined,
    instructions: db.instructions,
    gamificationPoints: db.gamification_points || undefined,
    icon: db.icon,
  };
}

// Convert frontend type to database insert
function toDbInsert(strategy: Omit<EngagementStrategy, 'id'>) {
  return {
    type: strategy.type,
    title: strategy.title,
    description: strategy.description,
    duration: strategy.duration,
    target_learning_styles: strategy.targetLearningStyles,
    difficulty: strategy.difficulty,
    materials: strategy.materials || [],
    instructions: strategy.instructions,
    gamification_points: strategy.gamificationPoints || 0,
    icon: strategy.icon,
    is_custom: true,
  };
}

// Fetch all strategies
export function useStrategies() {
  return useQuery({
    queryKey: ['strategies'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cra_engagement_strategies')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;
      return (data as DbStrategy[]).map(toEngagementStrategy);
    },
  });
}

// Seed strategies from edge function
export function useSeedStrategies() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke('seed-engagement-strategies');
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['strategies'] });
    },
  });
}

// Create a new strategy
export function useCreateStrategy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (strategy: Omit<EngagementStrategy, 'id'>) => {
      const { data, error } = await supabase
        .from('cra_engagement_strategies')
        .insert(toDbInsert(strategy))
        .select()
        .single();

      if (error) throw error;
      return toEngagementStrategy(data as DbStrategy);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['strategies'] });
      toast.success('Strategy created successfully');
    },
    onError: (error) => {
      toast.error('Failed to create strategy: ' + error.message);
    },
  });
}

// Update an existing strategy
export function useUpdateStrategy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...strategy }: EngagementStrategy) => {
      const { data, error } = await supabase
        .from('cra_engagement_strategies')
        .update({
          type: strategy.type,
          title: strategy.title,
          description: strategy.description,
          duration: strategy.duration,
          target_learning_styles: strategy.targetLearningStyles,
          difficulty: strategy.difficulty,
          materials: strategy.materials || [],
          instructions: strategy.instructions,
          gamification_points: strategy.gamificationPoints || 0,
          icon: strategy.icon,
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return toEngagementStrategy(data as DbStrategy);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['strategies'] });
      toast.success('Strategy updated successfully');
    },
    onError: (error) => {
      toast.error('Failed to update strategy: ' + error.message);
    },
  });
}

// Delete a strategy
export function useDeleteStrategy() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('cra_engagement_strategies')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['strategies'] });
      toast.success('Strategy deleted successfully');
    },
    onError: (error) => {
      toast.error('Failed to delete strategy: ' + error.message);
    },
  });
}
