-- Add RLS policies for cra_engagement_strategies
-- Public read access
CREATE POLICY "Anyone can view engagement strategies" 
ON public.cra_engagement_strategies 
FOR SELECT 
USING (true);

-- Public write access (since no auth implemented yet)
CREATE POLICY "Anyone can create engagement strategies" 
ON public.cra_engagement_strategies 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update engagement strategies" 
ON public.cra_engagement_strategies 
FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete engagement strategies" 
ON public.cra_engagement_strategies 
FOR DELETE 
USING (true);

-- Enable RLS on the table
ALTER TABLE public.cra_engagement_strategies ENABLE ROW LEVEL SECURITY;