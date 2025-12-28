
-- =============================================
-- CRA_ Tables for HistoryHub (No RLS for Development)
-- =============================================

-- 1. CRA_students
CREATE TABLE public.CRA_students (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  grade SMALLINT NOT NULL CHECK (grade IN (7, 8)),
  learning_styles TEXT[] NOT NULL DEFAULT '{}',
  performance_level TEXT NOT NULL DEFAULT 'developing' CHECK (performance_level IN ('struggling', 'developing', 'proficient', 'advanced')),
  engagement_score INTEGER NOT NULL DEFAULT 50 CHECK (engagement_score >= 0 AND engagement_score <= 100),
  notes TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. CRA_engagement_strategies
CREATE TABLE public.CRA_engagement_strategies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  duration INTEGER NOT NULL,
  target_learning_styles TEXT[] NOT NULL DEFAULT '{}',
  difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'challenging')),
  materials TEXT[] DEFAULT '{}',
  instructions TEXT[] NOT NULL DEFAULT '{}',
  gamification_points INTEGER DEFAULT 0,
  icon TEXT NOT NULL DEFAULT 'Lightbulb',
  is_custom BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. CRA_teaching_plan_events
CREATE TABLE public.CRA_teaching_plan_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  topic TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  google_calendar_event_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. CRA_activity_sessions
CREATE TABLE public.CRA_activity_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  strategy_id UUID NOT NULL REFERENCES public.CRA_engagement_strategies(id) ON DELETE CASCADE,
  session_date DATE NOT NULL DEFAULT CURRENT_DATE,
  points_earned INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT false,
  feedback TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. CRA_event_strategies (junction table)
CREATE TABLE public.CRA_event_strategies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID NOT NULL REFERENCES public.CRA_teaching_plan_events(id) ON DELETE CASCADE,
  strategy_id UUID NOT NULL REFERENCES public.CRA_engagement_strategies(id) ON DELETE CASCADE,
  UNIQUE(event_id, strategy_id)
);

-- 6. CRA_event_target_students (junction table)
CREATE TABLE public.CRA_event_target_students (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID NOT NULL REFERENCES public.CRA_teaching_plan_events(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.CRA_students(id) ON DELETE CASCADE,
  UNIQUE(event_id, student_id)
);

-- 7. CRA_session_students (junction table)
CREATE TABLE public.CRA_session_students (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES public.CRA_activity_sessions(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.CRA_students(id) ON DELETE CASCADE,
  individual_points INTEGER DEFAULT 0,
  UNIQUE(session_id, student_id)
);

-- 8. CRA_student_points
CREATE TABLE public.CRA_student_points (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL UNIQUE REFERENCES public.CRA_students(id) ON DELETE CASCADE,
  total_points INTEGER NOT NULL DEFAULT 0,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. CRA_achievements
CREATE TABLE public.CRA_achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'Award',
  criteria_type TEXT NOT NULL CHECK (criteria_type IN ('points', 'streak', 'activities', 'custom')),
  criteria_value INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. CRA_student_achievements (junction table)
CREATE TABLE public.CRA_student_achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES public.CRA_students(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES public.CRA_achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(student_id, achievement_id)
);

-- 11. CRA_rewards
CREATE TABLE public.CRA_rewards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT NOT NULL DEFAULT 'Gift',
  points_cost INTEGER NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. CRA_reward_claims
CREATE TABLE public.CRA_reward_claims (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES public.CRA_students(id) ON DELETE CASCADE,
  reward_id UUID NOT NULL REFERENCES public.CRA_rewards(id) ON DELETE CASCADE,
  claimed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  fulfilled BOOLEAN NOT NULL DEFAULT false,
  fulfilled_at TIMESTAMPTZ
);

-- 13. CRA_resources
CREATE TABLE public.CRA_resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('document', 'map', 'image', 'video', 'artifact')),
  description TEXT,
  url TEXT,
  file_path TEXT,
  grade_levels SMALLINT[] DEFAULT '{7, 8}',
  topics TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- Indexes for performance
-- =============================================
CREATE INDEX idx_cra_students_grade ON public.CRA_students(grade);
CREATE INDEX idx_cra_students_performance ON public.CRA_students(performance_level);
CREATE INDEX idx_cra_activity_sessions_strategy ON public.CRA_activity_sessions(strategy_id);
CREATE INDEX idx_cra_activity_sessions_date ON public.CRA_activity_sessions(session_date);
CREATE INDEX idx_cra_teaching_plan_events_date ON public.CRA_teaching_plan_events(event_date);
CREATE INDEX idx_cra_resources_type ON public.CRA_resources(type);

-- =============================================
-- Triggers for updated_at
-- =============================================
CREATE TRIGGER update_cra_students_updated_at
  BEFORE UPDATE ON public.CRA_students
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_cra_teaching_plan_events_updated_at
  BEFORE UPDATE ON public.CRA_teaching_plan_events
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_cra_student_points_updated_at
  BEFORE UPDATE ON public.CRA_student_points
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- =============================================
-- Seed Data: Engagement Strategies
-- =============================================
INSERT INTO public.CRA_engagement_strategies (type, title, description, duration, target_learning_styles, difficulty, materials, instructions, gamification_points, icon) VALUES
('inquiry-based', 'Historical Detective', 'Students analyze primary sources to solve historical mysteries', 45, ARRAY['visual', 'reading-writing'], 'medium', ARRAY['Primary source documents', 'Detective worksheet', 'Magnifying glasses (optional)'], ARRAY['Introduce the historical mystery', 'Distribute primary sources', 'Students work in pairs to analyze clues', 'Groups share findings', 'Reveal historical context'], 50, 'Search'),
('primary-sources', 'Document Analysis Workshop', 'Deep dive into analyzing historical documents using SOAPS method', 30, ARRAY['reading-writing', 'visual'], 'easy', ARRAY['Historical documents', 'SOAPS worksheet', 'Highlighters'], ARRAY['Explain SOAPS method (Speaker, Occasion, Audience, Purpose, Subject)', 'Model analysis with example document', 'Students practice independently', 'Share and discuss findings'], 35, 'FileText'),
('group-activity', 'Living Timeline', 'Students physically arrange themselves as historical events', 25, ARRAY['kinesthetic', 'visual'], 'easy', ARRAY['Event cards', 'Timeline rope or tape', 'Date markers'], ARRAY['Distribute event cards to students', 'Students must arrange themselves chronologically', 'Discuss connections between events', 'Add context to each event'], 40, 'Users'),
('close-reading', 'Annotation Station', 'Structured close reading with collaborative annotations', 35, ARRAY['reading-writing'], 'medium', ARRAY['Text copies', 'Colored pens', 'Annotation guide'], ARRAY['Distribute texts and annotation guides', 'First read: underline key phrases', 'Second read: margin notes', 'Share annotations in small groups', 'Class discussion of insights'], 45, 'BookOpen'),
('argumentative-writing', 'Debate Prep Workshop', 'Students prepare arguments using historical evidence', 50, ARRAY['reading-writing', 'auditory'], 'challenging', ARRAY['Research materials', 'Argument organizer', 'Evidence cards'], ARRAY['Introduce debate topic', 'Assign positions', 'Research and gather evidence', 'Structure arguments', 'Practice with partner'], 60, 'MessageSquare'),
('chronological-thinking', 'Era Comparison Cards', 'Compare and contrast different historical periods', 30, ARRAY['visual', 'kinesthetic'], 'medium', ARRAY['Era cards', 'Comparison chart', 'Images from each era'], ARRAY['Introduce the eras being compared', 'Distribute era cards', 'Students sort by categories', 'Create visual comparison', 'Discuss patterns and changes'], 40, 'Clock'),
('cross-disciplinary', 'History Meets Math', 'Apply mathematical concepts to historical data', 40, ARRAY['visual', 'reading-writing'], 'challenging', ARRAY['Historical data sets', 'Graphing materials', 'Calculators'], ARRAY['Present historical data context', 'Introduce relevant math concepts', 'Students analyze data', 'Create visual representations', 'Draw historical conclusions'], 55, 'BookOpen'),
('inquiry-based', 'Question Quest', 'Student-generated inquiry questions drive the lesson', 35, ARRAY['auditory', 'reading-writing'], 'easy', ARRAY['Topic overview', 'Question stems', 'Research materials'], ARRAY['Present topic overview', 'Students generate questions', 'Categorize questions', 'Begin investigation', 'Share findings'], 45, 'HelpCircle'),
('primary-sources', 'Artifact Analysis', 'Hands-on examination of historical artifacts or replicas', 40, ARRAY['kinesthetic', 'visual'], 'medium', ARRAY['Artifacts or replicas', 'Analysis worksheet', 'Gloves (if needed)'], ARRAY['Introduce artifact handling procedures', 'Distribute artifacts to groups', 'Complete observation worksheet', 'Hypothesize about artifact use', 'Research actual historical context'], 50, 'Archive'),
('group-activity', 'Historical Role Play', 'Students take on historical personas for discussion', 45, ARRAY['kinesthetic', 'auditory'], 'challenging', ARRAY['Character cards', 'Historical context sheet', 'Props (optional)'], ARRAY['Assign historical characters', 'Research character backgrounds', 'Set the historical scene', 'Conduct role play discussion', 'Debrief as modern students'], 65, 'Theater'),
('close-reading', 'Text Detective', 'Find hidden meanings and bias in historical texts', 30, ARRAY['reading-writing'], 'medium', ARRAY['Historical texts', 'Bias detection guide', 'Highlighters'], ARRAY['Discuss concept of historical bias', 'Distribute texts', 'Identify potential bias indicators', 'Compare different accounts', 'Discuss reliability'], 40, 'Eye'),
('argumentative-writing', 'Evidence Scavenger Hunt', 'Gather evidence to support historical claims', 35, ARRAY['kinesthetic', 'reading-writing'], 'easy', ARRAY['Claim cards', 'Source materials', 'Evidence collection sheet'], ARRAY['Present historical claims', 'Explain evidence criteria', 'Hunt for supporting evidence', 'Evaluate evidence strength', 'Build arguments'], 45, 'Search'),
('chronological-thinking', 'Cause and Effect Chain', 'Map the chain of causes and effects in history', 40, ARRAY['visual', 'kinesthetic'], 'medium', ARRAY['Event cards', 'Chain links or string', 'Cause/effect worksheet'], ARRAY['Introduce the historical outcome', 'Identify contributing events', 'Arrange cause-effect relationships', 'Create visual chain', 'Discuss alternative outcomes'], 50, 'Link'),
('cross-disciplinary', 'Geography of History', 'Explore how geography shaped historical events', 45, ARRAY['visual', 'kinesthetic'], 'medium', ARRAY['Maps', 'Geographic feature cards', 'Colored markers'], ARRAY['Present historical event', 'Examine relevant maps', 'Identify geographic factors', 'Analyze geographic influence', 'Compare to modern geography'], 55, 'Map');

-- =============================================
-- Seed Data: Achievements
-- =============================================
INSERT INTO public.CRA_achievements (name, description, icon, criteria_type, criteria_value) VALUES
('First Steps', 'Complete your first activity', 'Star', 'activities', 1),
('History Buff', 'Earn 100 points', 'Trophy', 'points', 100),
('Dedicated Scholar', 'Maintain a 5-day streak', 'Flame', 'streak', 5),
('Master Historian', 'Earn 500 points', 'Crown', 'points', 500),
('Perfect Week', 'Maintain a 7-day streak', 'Calendar', 'streak', 7),
('Explorer', 'Complete 10 activities', 'Compass', 'activities', 10),
('Knowledge Seeker', 'Complete 25 activities', 'BookOpen', 'activities', 25),
('History Champion', 'Earn 1000 points', 'Medal', 'points', 1000);

-- =============================================
-- Seed Data: Sample Rewards
-- =============================================
INSERT INTO public.CRA_rewards (name, description, icon, points_cost) VALUES
('Homework Pass', 'Skip one homework assignment', 'FileX', 100),
('Extra Credit', 'Earn 5 bonus points on next test', 'Plus', 75),
('Seat Choice', 'Choose your seat for a week', 'Armchair', 50),
('Class DJ', 'Pick the background music for work time', 'Music', 60),
('Lunch with Teacher', 'Special lunch conversation', 'Coffee', 150);
