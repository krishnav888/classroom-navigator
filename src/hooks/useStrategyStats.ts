import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface StrategyTypeStats {
  type: string;
  strategyCount: number;
  usageCount: number;
}

export function useStrategyStats() {
  return useQuery({
    queryKey: ['strategy-stats'],
    queryFn: async (): Promise<StrategyTypeStats[]> => {
      // Get all strategies grouped by type
      const { data: strategies, error: stratError } = await supabase
        .from('cra_engagement_strategies')
        .select('type');

      if (stratError) throw stratError;

      // Get all event strategies with their strategy types
      const { data: eventStrategies, error: eventError } = await supabase
        .from('cra_event_strategies')
        .select('strategy_id, cra_engagement_strategies(type)');

      if (eventError) throw eventError;

      // Count strategies by type
      const typeCounts: Record<string, { strategyCount: number; usageCount: number }> = {};

      strategies?.forEach((s) => {
        if (!typeCounts[s.type]) {
          typeCounts[s.type] = { strategyCount: 0, usageCount: 0 };
        }
        typeCounts[s.type].strategyCount++;
      });

      // Count usage by type
      eventStrategies?.forEach((es) => {
        const strategy = es.cra_engagement_strategies as { type: string } | null;
        if (strategy?.type && typeCounts[strategy.type]) {
          typeCounts[strategy.type].usageCount++;
        }
      });

      // Convert to array format for chart
      return Object.entries(typeCounts).map(([type, counts]) => ({
        type,
        strategyCount: counts.strategyCount,
        usageCount: counts.usageCount,
      }));
    },
  });
}
