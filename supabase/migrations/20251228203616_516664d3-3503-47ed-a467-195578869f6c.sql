-- Create table for California standard units
CREATE TABLE cra_standard_units (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  standard_id text NOT NULL UNIQUE,
  grade smallint NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS with public read access
ALTER TABLE cra_standard_units ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to standard units" 
  ON cra_standard_units FOR SELECT USING (true);

-- Seed all 23 California standards (ON CONFLICT prevents duplicates)
INSERT INTO cra_standard_units (standard_id, grade, title, description) VALUES
  ('7.1', 7, 'Roman Empire', 'Students analyze the causes and effects of the vast expansion and ultimate disintegration of the Roman Empire.'),
  ('7.2', 7, 'Islam in the Middle Ages', 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Islam in the Middle Ages.'),
  ('7.3', 7, 'Medieval China', 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of China in the Middle Ages.'),
  ('7.4', 7, 'Medieval Africa', 'Students analyze the geographic, political, economic, religious, and social structures of the sub-Saharan civilizations of Ghana and Mali in Medieval Africa.'),
  ('7.5', 7, 'Medieval Japan', 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Japan.'),
  ('7.6', 7, 'Medieval Europe', 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Europe.'),
  ('7.7', 7, 'Meso-American & Andean Civilizations', 'Students compare and contrast the geographic, political, economic, religious, and social structures of the Meso-American and Andean civilizations.'),
  ('7.8', 7, 'The Renaissance', 'Students analyze the origins, accomplishments, and geographic diffusion of the Renaissance.'),
  ('7.9', 7, 'The Reformation', 'Students analyze the historical developments of the Reformation.'),
  ('7.10', 7, 'Scientific Revolution', 'Students analyze the historical developments of the Scientific Revolution and its lasting effect on religious, political, and cultural institutions.'),
  ('7.11', 7, 'Age of Exploration & Enlightenment', 'Students analyze political and economic change in the sixteenth, seventeenth, and eighteenth centuries (the Age of Exploration, the Enlightenment, and the Age of Reason).'),
  ('8.1', 8, 'Founding of the Nation', 'Students understand the major events preceding the founding of the nation and relate their significance to the development of American constitutional democracy.'),
  ('8.2', 8, 'U.S. Constitution', 'Students analyze the political principles underlying the U.S. Constitution and compare the enumerated and implied powers of the federal government.'),
  ('8.3', 8, 'American Political System', 'Students understand the foundation of the American political system and the ways in which citizens participate in it.'),
  ('8.4', 8, 'The New Nation', 'Students analyze the aspirations and ideals of the people of the new nation.'),
  ('8.5', 8, 'Early Republic Foreign Policy', 'Students analyze U.S. foreign policy in the early Republic.'),
  ('8.6', 8, 'The Northeast (1800-1850)', 'Students analyze the divergent paths of the American people from 1800 to the mid-1800s and the challenges they faced, with emphasis on the Northeast.'),
  ('8.7', 8, 'The South (1800-1860)', 'Students analyze the divergent paths of the American people in the South from 1800 to 1860.'),
  ('8.8', 8, 'The West (1800-1850)', 'Students analyze the divergent paths of the American people in the West from 1800 to the mid-1800s and the challenges they faced.'),
  ('8.9', 8, 'Abolition Movement', 'Students analyze the early and steady attempts to abolish slavery and to realize the ideals of the Declaration of Independence.'),
  ('8.10', 8, 'Civil War', 'Students analyze the multiple causes, key events, and complex consequences of the Civil War.'),
  ('8.11', 8, 'Reconstruction', 'Students analyze the character and lasting consequences of Reconstruction.'),
  ('8.12', 8, 'Industrial Revolution', 'Students analyze the transformation of the American economy and the changing social and political conditions in the United States in response to the Industrial Revolution.')
ON CONFLICT (standard_id) DO NOTHING;