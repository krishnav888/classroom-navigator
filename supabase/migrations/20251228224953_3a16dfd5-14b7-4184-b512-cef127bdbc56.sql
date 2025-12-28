-- Add unique constraint for upsert to work properly
ALTER TABLE cra_calendar_activities 
ADD CONSTRAINT unique_calendar_event_quartile 
UNIQUE (calendar_event_id, quartile);