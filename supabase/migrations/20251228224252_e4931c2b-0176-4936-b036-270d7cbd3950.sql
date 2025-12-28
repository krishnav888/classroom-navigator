-- Add quartile column to cra_event_strategies
ALTER TABLE public.cra_event_strategies 
ADD COLUMN IF NOT EXISTS quartile text NOT NULL DEFAULT 'developing';

-- Create unique constraint to prevent duplicate strategy assignments per event/quartile
ALTER TABLE public.cra_event_strategies 
ADD CONSTRAINT unique_event_quartile_strategy UNIQUE (event_id, quartile);

-- Enable RLS
ALTER TABLE public.cra_event_strategies ENABLE ROW LEVEL SECURITY;

-- Allow all operations on event strategies (public access for now, like other cra_ tables)
CREATE POLICY "Allow all operations on event strategies" 
ON public.cra_event_strategies 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- Add foreign key constraints if not already present
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'cra_event_strategies_event_id_fkey'
  ) THEN
    ALTER TABLE public.cra_event_strategies 
    ADD CONSTRAINT cra_event_strategies_event_id_fkey 
    FOREIGN KEY (event_id) REFERENCES public.cra_pacing_calendar(id) ON DELETE CASCADE;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'cra_event_strategies_strategy_id_fkey'
  ) THEN
    ALTER TABLE public.cra_event_strategies 
    ADD CONSTRAINT cra_event_strategies_strategy_id_fkey 
    FOREIGN KEY (strategy_id) REFERENCES public.cra_engagement_strategies(id) ON DELETE CASCADE;
  END IF;
END $$;