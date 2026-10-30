import { Student, Application, AttendanceRecord, AssessmentRecord } from '../types';

export const CURRENT_USER_STUDENT: Student = {
  id: '',
  fullName: 'Arday',
  phone: '',
  pin: '',
  phoneNumber: '',
  username: '',
  avatarUrl: '/logo.jpg',
  enrolledAt: '',
  status: 'active',
  currentJuz: 0,
  targetJuz: 30,
  shift: 'subax',
  halaqahName: 'Al-Siraaj',
  teacherName: 'Macallin Siraaj',
  attendanceRate: 100,
  tajweedScore: 100,
  hifzScore: 100,
  retentionStreak: 0,
};

// 100% Clean Production Data (No demo/fake records)
export const MOCK_STUDENTS: Student[] = [];

export const MOCK_APPLICATIONS: Application[] = [];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [];

export const MOCK_ASSESSMENTS: AssessmentRecord[] = [];
