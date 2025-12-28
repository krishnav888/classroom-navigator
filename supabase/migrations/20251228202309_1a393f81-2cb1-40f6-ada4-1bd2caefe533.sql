-- Insert mock students into cra_students table
INSERT INTO cra_students (name, grade, learning_styles, performance_level, engagement_score, notes)
VALUES 
  ('Emma Rodriguez', 7, ARRAY['visual', 'kinesthetic'], 'developing', 65, 'Responds well to hands-on activities and visual aids'),
  ('James Chen', 7, ARRAY['reading-writing'], 'proficient', 82, 'Strong writer, enjoys research projects'),
  ('Sophia Williams', 8, ARRAY['auditory', 'visual'], 'advanced', 95, 'Class leader, helps peers during group work'),
  ('Marcus Johnson', 8, ARRAY['kinesthetic'], 'struggling', 42, 'Needs additional support, benefits from movement activities'),
  ('Isabella Martinez', 7, ARRAY['visual', 'reading-writing'], 'developing', 58, 'Making progress with timeline activities'),
  ('Ethan Thompson', 8, ARRAY['auditory'], 'proficient', 78, 'Excellent in discussions and debates'),
  ('Olivia Davis', 7, ARRAY['kinesthetic', 'visual'], 'struggling', 38, 'Needs scaffolded activities, responds to gamification'),
  ('Noah Garcia', 8, ARRAY['reading-writing', 'auditory'], 'developing', 61, 'Strong verbal skills, working on writing structure'),
  ('Ava Anderson', 7, ARRAY['visual'], 'proficient', 85, 'Creates excellent visual presentations'),
  ('Liam Wilson', 8, ARRAY['kinesthetic', 'auditory'], 'struggling', 45, 'Benefits from role-playing and interactive activities');