-- Rename table from cra_teaching_plan_events to cra_pacing_calendar
ALTER TABLE cra_teaching_plan_events RENAME TO cra_pacing_calendar;

-- Update foreign key references in cra_event_strategies
ALTER TABLE cra_event_strategies DROP CONSTRAINT cra_event_strategies_event_id_fkey;
ALTER TABLE cra_event_strategies 
ADD CONSTRAINT cra_event_strategies_event_id_fkey 
FOREIGN KEY (event_id) REFERENCES cra_pacing_calendar(id) ON DELETE CASCADE;

-- Update foreign key references in cra_event_target_students
ALTER TABLE cra_event_target_students DROP CONSTRAINT cra_event_target_students_event_id_fkey;
ALTER TABLE cra_event_target_students 
ADD CONSTRAINT cra_event_target_students_event_id_fkey 
FOREIGN KEY (event_id) REFERENCES cra_pacing_calendar(id) ON DELETE CASCADE;

-- Add new columns for unit and strategy_type
ALTER TABLE cra_pacing_calendar 
ADD COLUMN unit text,
ADD COLUMN strategy_type text DEFAULT 'inquiry-based';

-- Make start_time and end_time nullable (not needed for pacing calendar entries)
ALTER TABLE cra_pacing_calendar 
ALTER COLUMN start_time DROP NOT NULL,
ALTER COLUMN end_time DROP NOT NULL;

-- Enable RLS on the table
ALTER TABLE cra_pacing_calendar ENABLE ROW LEVEL SECURITY;

-- Create permissive policy for all operations (can be restricted later with auth)
CREATE POLICY "Allow all operations on pacing calendar" 
ON cra_pacing_calendar FOR ALL 
USING (true) 
WITH CHECK (true);