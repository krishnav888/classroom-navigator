-- Create table for differentiated activities linked to calendar events
CREATE TABLE public.cra_calendar_activities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  calendar_event_id UUID NOT NULL REFERENCES public.cra_pacing_calendar(id) ON DELETE CASCADE,
  quartile TEXT NOT NULL CHECK (quartile IN ('struggling', 'developing', 'proficient', 'advanced')),
  title TEXT NOT NULL,
  description TEXT,
  learning_styles TEXT[] DEFAULT '{}',
  duration INTEGER DEFAULT 30,
  materials TEXT[] DEFAULT '{}',
  instructions TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for efficient lookups by calendar event
CREATE INDEX idx_cra_calendar_activities_event ON public.cra_calendar_activities(calendar_event_id);

-- Enable Row Level Security
ALTER TABLE public.cra_calendar_activities ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (matching the pacing calendar pattern)
CREATE POLICY "Allow all operations on calendar activities" 
ON public.cra_calendar_activities 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_cra_calendar_activities_updated_at
BEFORE UPDATE ON public.cra_calendar_activities
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();