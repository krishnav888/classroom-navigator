-- Add state column to cra_standard_units with default 'CA'
ALTER TABLE cra_standard_units 
ADD COLUMN state text NOT NULL DEFAULT 'CA';