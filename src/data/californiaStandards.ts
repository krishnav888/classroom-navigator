export interface CaliforniaStandard {
  id: string;
  grade: number; // 0 = Kindergarten, 1-8, 10-12 (9 is skipped per CA practice)
  title: string;
  description: string;
}

export const californiaStandards: CaliforniaStandard[] = [
  // Grade 7: World History and Geography: Medieval and Early Modern Times
  { 
    id: '7.1', 
    grade: 7, 
    title: 'Roman Empire', 
    description: 'Students analyze the causes and effects of the vast expansion and ultimate disintegration of the Roman Empire.' 
  },
  { 
    id: '7.2', 
    grade: 7, 
    title: 'Islam in the Middle Ages', 
    description: 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Islam in the Middle Ages.' 
  },
  { 
    id: '7.3', 
    grade: 7, 
    title: 'Medieval China', 
    description: 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of China in the Middle Ages.' 
  },
  { 
    id: '7.4', 
    grade: 7, 
    title: 'Medieval Africa', 
    description: 'Students analyze the geographic, political, economic, religious, and social structures of the sub-Saharan civilizations of Ghana and Mali in Medieval Africa.' 
  },
  { 
    id: '7.5', 
    grade: 7, 
    title: 'Medieval Japan', 
    description: 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Japan.' 
  },
  { 
    id: '7.6', 
    grade: 7, 
    title: 'Medieval Europe', 
    description: 'Students analyze the geographic, political, economic, religious, and social structures of the civilizations of Medieval Europe.' 
  },
  { 
    id: '7.7', 
    grade: 7, 
    title: 'Meso-American & Andean Civilizations', 
    description: 'Students compare and contrast the geographic, political, economic, religious, and social structures of the Meso-American and Andean civilizations.' 
  },
  { 
    id: '7.8', 
    grade: 7, 
    title: 'The Renaissance', 
    description: 'Students analyze the origins, accomplishments, and geographic diffusion of the Renaissance.' 
  },
  { 
    id: '7.9', 
    grade: 7, 
    title: 'The Reformation', 
    description: 'Students analyze the historical developments of the Reformation.' 
  },
  { 
    id: '7.10', 
    grade: 7, 
    title: 'Scientific Revolution', 
    description: 'Students analyze the historical developments of the Scientific Revolution and its lasting effect on religious, political, and cultural institutions.' 
  },
  { 
    id: '7.11', 
    grade: 7, 
    title: 'Age of Exploration & Enlightenment', 
    description: 'Students analyze political and economic change in the sixteenth, seventeenth, and eighteenth centuries (the Age of Exploration, the Enlightenment, and the Age of Reason).' 
  },
  
  // Grade 8: United States History and Geography: Growth and Conflict
  { 
    id: '8.1', 
    grade: 8, 
    title: 'Founding of the Nation', 
    description: 'Students understand the major events preceding the founding of the nation and relate their significance to the development of American constitutional democracy.' 
  },
  { 
    id: '8.2', 
    grade: 8, 
    title: 'U.S. Constitution', 
    description: 'Students analyze the political principles underlying the U.S. Constitution and compare the enumerated and implied powers of the federal government.' 
  },
  { 
    id: '8.3', 
    grade: 8, 
    title: 'American Political System', 
    description: 'Students understand the foundation of the American political system and the ways in which citizens participate in it.' 
  },
  { 
    id: '8.4', 
    grade: 8, 
    title: 'The New Nation', 
    description: 'Students analyze the aspirations and ideals of the people of the new nation.' 
  },
  { 
    id: '8.5', 
    grade: 8, 
    title: 'Early Republic Foreign Policy', 
    description: 'Students analyze U.S. foreign policy in the early Republic.' 
  },
  { 
    id: '8.6', 
    grade: 8, 
    title: 'The Northeast (1800-1850)', 
    description: 'Students analyze the divergent paths of the American people from 1800 to the mid-1800s and the challenges they faced, with emphasis on the Northeast.' 
  },
  { 
    id: '8.7', 
    grade: 8, 
    title: 'The South (1800-1860)', 
    description: 'Students analyze the divergent paths of the American people in the South from 1800 to 1860.' 
  },
  { 
    id: '8.8', 
    grade: 8, 
    title: 'The West (1800-1850)', 
    description: 'Students analyze the divergent paths of the American people in the West from 1800 to the mid-1800s and the challenges they faced.' 
  },
  { 
    id: '8.9', 
    grade: 8, 
    title: 'Abolition Movement', 
    description: 'Students analyze the early and steady attempts to abolish slavery and to realize the ideals of the Declaration of Independence.' 
  },
  { 
    id: '8.10', 
    grade: 8, 
    title: 'Civil War', 
    description: 'Students analyze the multiple causes, key events, and complex consequences of the Civil War.' 
  },
  { 
    id: '8.11', 
    grade: 8, 
    title: 'Reconstruction', 
    description: 'Students analyze the character and lasting consequences of Reconstruction.' 
  },
  { 
    id: '8.12', 
    grade: 8, 
    title: 'Industrial Revolution', 
    description: 'Students analyze the transformation of the American economy and the changing social and political conditions in the United States in response to the Industrial Revolution.' 
  },
];
