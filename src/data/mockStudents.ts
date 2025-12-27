import { Student } from '@/types';

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Emma Rodriguez',
    grade: 7,
    learningStyles: ['visual', 'kinesthetic'],
    performanceLevel: 'developing',
    engagementScore: 65,
    notes: 'Responds well to hands-on activities and visual aids'
  },
  {
    id: '2',
    name: 'James Chen',
    grade: 7,
    learningStyles: ['reading-writing'],
    performanceLevel: 'proficient',
    engagementScore: 82,
    notes: 'Strong writer, enjoys research projects'
  },
  {
    id: '3',
    name: 'Sophia Williams',
    grade: 8,
    learningStyles: ['auditory', 'visual'],
    performanceLevel: 'advanced',
    engagementScore: 95,
    notes: 'Class leader, helps peers during group work'
  },
  {
    id: '4',
    name: 'Marcus Johnson',
    grade: 8,
    learningStyles: ['kinesthetic'],
    performanceLevel: 'struggling',
    engagementScore: 42,
    notes: 'Needs additional support, benefits from movement activities'
  },
  {
    id: '5',
    name: 'Isabella Martinez',
    grade: 7,
    learningStyles: ['visual', 'reading-writing'],
    performanceLevel: 'developing',
    engagementScore: 58,
    notes: 'Making progress with timeline activities'
  },
  {
    id: '6',
    name: 'Ethan Thompson',
    grade: 8,
    learningStyles: ['auditory'],
    performanceLevel: 'proficient',
    engagementScore: 78,
    notes: 'Excellent in discussions and debates'
  },
  {
    id: '7',
    name: 'Olivia Davis',
    grade: 7,
    learningStyles: ['kinesthetic', 'visual'],
    performanceLevel: 'struggling',
    engagementScore: 38,
    notes: 'Needs scaffolded activities, responds to gamification'
  },
  {
    id: '8',
    name: 'Noah Garcia',
    grade: 8,
    learningStyles: ['reading-writing', 'auditory'],
    performanceLevel: 'developing',
    engagementScore: 61,
    notes: 'Strong verbal skills, working on writing structure'
  },
  {
    id: '9',
    name: 'Ava Anderson',
    grade: 7,
    learningStyles: ['visual'],
    performanceLevel: 'proficient',
    engagementScore: 85,
    notes: 'Creates excellent visual presentations'
  },
  {
    id: '10',
    name: 'Liam Wilson',
    grade: 8,
    learningStyles: ['kinesthetic', 'auditory'],
    performanceLevel: 'struggling',
    engagementScore: 45,
    notes: 'Benefits from role-playing and interactive activities'
  }
];

export const getStudentsByPerformance = (level: Student['performanceLevel']) =>
  mockStudents.filter(s => s.performanceLevel === level);

export const getStrugglingStudents = () =>
  mockStudents.filter(s => s.performanceLevel === 'struggling' || s.engagementScore < 50);

export const getStudentsByGrade = (grade: 7 | 8) =>
  mockStudents.filter(s => s.grade === grade);
