export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic' | 'reading-writing';

export type EngagementType = 
  | 'inquiry-based'
  | 'primary-sources'
  | 'group-activity'
  | 'close-reading'
  | 'argumentative-writing'
  | 'chronological-thinking'
  | 'cross-disciplinary';

export interface Student {
  id: string;
  name: string;
  grade: 7 | 8;
  learningStyles: LearningStyle[];
  performanceLevel: 'struggling' | 'developing' | 'proficient' | 'advanced';
  engagementScore: number; // 0-100
  notes?: string;
  avatar?: string;
}

export interface EngagementStrategy {
  id: string;
  type: EngagementType;
  title: string;
  description: string;
  duration: number; // in minutes
  targetLearningStyles: LearningStyle[];
  difficulty: 'easy' | 'medium' | 'challenging';
  materials?: string[];
  instructions: string[];
  gamificationPoints?: number;
  icon: string;
}

export interface TeachingPlanEvent {
  id: string;
  title: string;
  description?: string;
  date: Date;
  startTime: string;
  endTime: string;
  topic: string;
  strategies: EngagementStrategy[];
  targetStudents?: string[]; // student IDs
  completed: boolean;
}

export interface ActivitySession {
  id: string;
  strategyId: string;
  studentIds: string[];
  date: Date;
  pointsEarned: number;
  completed: boolean;
  feedback?: string;
}

export interface CalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: {
    dateTime: string;
    timeZone?: string;
  };
  end: {
    dateTime: string;
    timeZone?: string;
  };
}
