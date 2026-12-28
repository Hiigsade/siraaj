export type UserRole = 'student' | 'teacher' | 'admin';

export type StudentStatus = 'active' | 'pending' | 'under_review' | 'graduated';

export type ShiftType = 'subax' | 'casar' | 'habeen' | 'gaar';

export interface Student {
  id: string;
  fullName: string;
  phone: string; // Standard E.164 e.g. +252612345678
  pin: string; // 4-digit PIN e.g. "1234"
  phoneNumber?: string; // Optional alias for phone
  username?: string; // Optional
  avatarUrl: string;
  enrolledAt: string;
  status: StudentStatus;
  currentJuz: number; // 0-30 Juz mastery
  targetJuz: number; // 30 Juz
  shift: ShiftType;
  halaqahName: string;
  teacherName: string;
  attendanceRate: number;
  tajweedScore: number;
  hifzScore: number;
  retentionStreak: number;
  notes?: string;
}

export interface Application {
  id: string;
  fullName: string;
  phone: string; // Standard E.164 e.g. +252611122334
  pin: string; // 4-digit PIN e.g. "1234"
  phoneNumber?: string; // Optional alias
  username?: string; // Optional
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  currentLevel: string;
  preferredShift: ShiftType;
  learningType: 'group' | 'one-on-one';
  appliedAt: string;
  reviewNotes?: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  shift: ShiftType;
  status: AttendanceStatus;
  recordedAt: string;
  notes?: string;
}

export type GradeLevel = 'Mumtaaz' | 'Jayyid Jiddan' | 'Jayyid' | 'Maqbuul' | 'Daciif';

export interface AssessmentRecord {
  id: string;
  studentId: string;
  studentName?: string;
  date: string;
  surahRange: string;
  juzNumber: number;
  hifzScore: number; // 0-50
  tajweedScore: number; // 0-30
  voiceScore: number; // 0-20
  totalScore: number; // 0-100
  grade: GradeLevel;
  examiner: string;
  feedback: string;
}

export interface RevisionRecord {
  id: string;
  studentId: string;
  studentName?: string;
  date: string;
  surahRange: string;
  juzNumber: number;
  hifzScore: number; // 0-50
  tajweedScore: number; // 0-30
  voiceScore: number; // 0-20
  totalScore: number; // 0-100
  grade: GradeLevel;
  examiner: string;
  feedback: string;
}
