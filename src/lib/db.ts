import { Student, Application, AttendanceRecord, AssessmentRecord, RevisionRecord, ShiftType } from '@/types';
import {
  MOCK_STUDENTS,
  MOCK_APPLICATIONS,
  MOCK_ATTENDANCE,
  MOCK_ASSESSMENTS,
  CURRENT_USER_STUDENT,
} from '@/data/mock-data';
import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEYS = {
  STUDENTS: 'siraaj_students_data',
  APPLICATIONS: 'siraaj_applications_data',
  ATTENDANCE: 'siraaj_attendance_data',
  ASSESSMENTS: 'siraaj_assessments_data',
  REVISIONS: 'siraaj_revisions_data',
  CURRENT_STUDENT_ID: 'siraaj_current_student_id',
};

// ============================================================================
// Local Storage Helper Utilities (SSR Safe)
// ============================================================================
function getLocal<T>(key: string, defaultVal: T): T {
  if (typeof window === 'undefined') return defaultVal;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultVal;
  } catch (err) {
    console.warn(`[db:local] Error reading ${key}`, err);
    return defaultVal;
  }
}

function setLocal<T>(key: string, val: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (err) {
    console.warn(`[db:local] Error writing ${key}`, err);
  }
}

// Ensure local storage starts clean and purges any legacy demo data
export function initializeLocalDatabase(): void {
  if (typeof window === 'undefined') return;

  // Purge any stale mock records from earlier development sessions
  const storedStudents = localStorage.getItem(STORAGE_KEYS.STUDENTS);
  if (storedStudents && (storedStudents.includes('std_001') || storedStudents.includes('Cabdiraxmaan Axmed Nuur'))) {
    localStorage.removeItem(STORAGE_KEYS.STUDENTS);
    localStorage.removeItem(STORAGE_KEYS.APPLICATIONS);
    localStorage.removeItem(STORAGE_KEYS.ATTENDANCE);
    localStorage.removeItem(STORAGE_KEYS.ASSESSMENTS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_STUDENT_ID);
  }

  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
    setLocal(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
    setLocal(STORAGE_KEYS.APPLICATIONS, MOCK_APPLICATIONS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ATTENDANCE)) {
    setLocal(STORAGE_KEYS.ATTENDANCE, MOCK_ATTENDANCE);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ASSESSMENTS)) {
    setLocal(STORAGE_KEYS.ASSESSMENTS, MOCK_ASSESSMENTS);
  }
}

// ============================================================================
// 1. STUDENTS API
// ============================================================================
export async function getStudents(): Promise<Student[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.from('students').select('*').order('created_at', { ascending: false });
      if (!error && data) {
        return data.map((d) => ({
          id: d.id,
          fullName: d.full_name,
          phone: d.phone,
          pin: d.pin,
          avatarUrl: d.avatar_url || '/logo.jpg',
          enrolledAt: d.enrolled_at,
          status: d.status,
          currentJuz: d.current_juz,
          targetJuz: d.target_juz,
          shift: d.shift,
          halaqahName: d.halaqah_name,
          teacherName: d.teacher_name,
          attendanceRate: Number(d.attendance_rate || 100),
          tajweedScore: Number(d.tajweed_score || 90),
          hifzScore: Number(d.hifz_score || 90),
          retentionStreak: d.retention_streak || 0,
          notes: d.notes,
        }));
      }
    } catch (e) {
      console.warn('[db:supabase] Fallback to local students:', e);
    }
  }

  return getLocal<Student[]>(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
}

export async function getStudentById(id: string): Promise<Student | null> {
  const students = await getStudents();
  return students.find((s) => s.id === id) || null;
}

export async function getStudentByPhone(phone: string): Promise<Student | null> {
  const students = await getStudents();
  return students.find((s) => s.phone === phone) || null;
}

export async function createStudent(studentData: Omit<Student, 'id'> & { id?: string }): Promise<Student> {
  const newStudent: Student = {
    ...studentData,
    id: studentData.id || `std_${Date.now()}`,
    currentJuz: studentData.currentJuz ?? 0,
    targetJuz: 30,
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('students').insert({
        id: newStudent.id,
        full_name: newStudent.fullName,
        phone: newStudent.phone,
        pin: newStudent.pin,
        avatar_url: newStudent.avatarUrl,
        enrolled_at: newStudent.enrolledAt,
        status: newStudent.status,
        current_juz: newStudent.currentJuz,
        target_juz: newStudent.targetJuz,
        shift: newStudent.shift,
        halaqah_name: newStudent.halaqahName,
        teacher_name: newStudent.teacherName,
        attendance_rate: newStudent.attendanceRate,
        tajweed_score: newStudent.tajweedScore,
        hifz_score: newStudent.hifzScore,
        retention_streak: newStudent.retentionStreak,
        notes: newStudent.notes,
      });
      if (!error) return newStudent;
    } catch (e) {
      console.warn('[db:supabase] Failed student insert, using local storage:', e);
    }
  }

  const current = getLocal<Student[]>(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
  const updated = [newStudent, ...current.filter((s) => s.id !== newStudent.id)];
  setLocal(STORAGE_KEYS.STUDENTS, updated);
  return newStudent;
}

export async function updateStudentJuz(studentId: string, delta: number): Promise<Student | null> {
  const students = await getStudents();
  const target = students.find((s) => s.id === studentId);
  if (!target) return null;

  const nextJuz = Math.min(30, Math.max(0, target.currentJuz + delta));
  const updated: Student = { ...target, currentJuz: nextJuz };

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('students').update({ current_juz: nextJuz }).eq('id', studentId);
    } catch (e) {
      console.warn('[db:supabase] Failed updating student juz:', e);
    }
  }

  const localList = getLocal<Student[]>(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
  setLocal(
    STORAGE_KEYS.STUDENTS,
    localList.map((s) => (s.id === studentId ? updated : s))
  );

  return updated;
}

export async function updateStudentPin(studentId: string, pin: string): Promise<Student | null> {
  const students = await getStudents();
  const target = students.find((s) => s.id === studentId);
  if (!target) return null;

  const updated: Student = { ...target, pin };

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('students').update({ pin }).eq('id', studentId);
    } catch (e) {
      console.warn('[db:supabase] Failed updating student pin:', e);
    }
  }

  const localList = getLocal<Student[]>(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
  setLocal(
    STORAGE_KEYS.STUDENTS,
    localList.map((s) => (s.id === studentId ? updated : s))
  );

  return updated;
}

export async function updateStudentHalaqah(
  studentId: string,
  halaqahName: string,
  shift?: ShiftType
): Promise<Student | null> {
  const students = await getStudents();
  const target = students.find((s) => s.id === studentId);
  if (!target) return null;

  const updated: Student = {
    ...target,
    halaqahName: halaqahName.trim(),
    ...(shift ? { shift } : {}),
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const dbPayload: Record<string, any> = { halaqah_name: halaqahName.trim() };
      if (shift) dbPayload.shift = shift;
      await supabase.from('students').update(dbPayload).eq('id', studentId);
    } catch (e) {
      console.warn('[db:supabase] Failed updating student halaqah:', e);
    }
  }

  const localList = getLocal<Student[]>(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
  setLocal(
    STORAGE_KEYS.STUDENTS,
    localList.map((s) => (s.id === studentId ? updated : s))
  );

  return updated;
}

export async function deleteStudent(studentId: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('students').delete().eq('id', studentId);
    } catch (e) {
      console.warn('[db:supabase] Failed deleting student:', e);
    }
  }

  const localList = getLocal<Student[]>(STORAGE_KEYS.STUDENTS, MOCK_STUDENTS);
  setLocal(
    STORAGE_KEYS.STUDENTS,
    localList.filter((s) => s.id !== studentId)
  );

  return true;
}

// ============================================================================
// 2. APPLICATIONS API (Admissions)
// ============================================================================
export async function getApplications(): Promise<Application[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.from('applications').select('*').order('created_at', { ascending: false });
      if (!error && data) {
        return data.map((d) => ({
          id: d.id,
          fullName: d.full_name,
          phone: d.phone,
          pin: d.pin,
          status: d.status,
          currentLevel: d.current_level,
          preferredShift: d.preferred_shift,
          learningType: d.learning_type,
          appliedAt: d.applied_at,
          reviewNotes: d.review_notes,
        }));
      }
    } catch (e) {
      console.warn('[db:supabase] Fallback to local applications:', e);
    }
  }

  return getLocal<Application[]>(STORAGE_KEYS.APPLICATIONS, MOCK_APPLICATIONS);
}

export async function deleteApplication(applicationId: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('applications').delete().eq('id', applicationId);
    } catch (e) {
      console.warn('[db:supabase] Failed deleting application:', e);
    }
  }

  const localList = getLocal<Application[]>(STORAGE_KEYS.APPLICATIONS, MOCK_APPLICATIONS);
  setLocal(
    STORAGE_KEYS.APPLICATIONS,
    localList.filter((a) => a.id !== applicationId)
  );

  return true;
}

export async function getApplicationByPhone(phone: string): Promise<Application | null> {
  const apps = await getApplications();
  return apps.find((a) => a.phone === phone) || null;
}

export async function createApplication(appData: Omit<Application, 'id'> & { id?: string }): Promise<Application> {
  const newApp: Application = {
    ...appData,
    id: appData.id || `app_${Date.now()}`,
    status: appData.status || 'pending',
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('applications').insert({
        id: newApp.id,
        full_name: newApp.fullName,
        phone: newApp.phone,
        pin: newApp.pin,
        status: newApp.status,
        current_level: newApp.currentLevel,
        preferred_shift: newApp.preferredShift,
        learning_type: newApp.learningType,
        applied_at: newApp.appliedAt,
        review_notes: newApp.reviewNotes,
      });
      if (!error) return newApp;
    } catch (e) {
      console.warn('[db:supabase] Failed app insert, using local storage:', e);
    }
  }

  const current = getLocal<Application[]>(STORAGE_KEYS.APPLICATIONS, MOCK_APPLICATIONS);
  const updated = [newApp, ...current.filter((a) => a.id !== newApp.id)];
  setLocal(STORAGE_KEYS.APPLICATIONS, updated);
  return newApp;
}

export async function updateApplicationStatus(
  id: string,
  status: Application['status'],
  reviewNotes?: string
): Promise<Application | null> {
  const apps = await getApplications();
  const target = apps.find((a) => a.id === id);
  if (!target) return null;

  const updated: Application = {
    ...target,
    status,
    reviewNotes: reviewNotes !== undefined ? reviewNotes : target.reviewNotes,
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('applications').update({ status, review_notes: updated.reviewNotes }).eq('id', id);
    } catch (e) {
      console.warn('[db:supabase] Failed updating app status:', e);
    }
  }

  const localList = getLocal<Application[]>(STORAGE_KEYS.APPLICATIONS, MOCK_APPLICATIONS);
  setLocal(
    STORAGE_KEYS.APPLICATIONS,
    localList.map((a) => (a.id === id ? updated : a))
  );

  return updated;
}

// ============================================================================
// 3. ATTENDANCE API
// ============================================================================
export async function getAttendance(date?: string, shift?: string): Promise<AttendanceRecord[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      let query = supabase.from('attendance').select('*');
      if (date) query = query.eq('date', date);
      if (shift) query = query.eq('shift', shift);
      const { data, error } = await query;
      if (!error && data) {
        return data.map((d) => ({
          id: d.id,
          studentId: d.student_id,
          date: d.date,
          shift: d.shift,
          status: d.status,
          recordedAt: d.recorded_at,
          notes: d.notes,
        }));
      }
    } catch (e) {
      console.warn('[db:supabase] Fallback to local attendance:', e);
    }
  }

  const local = getLocal<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, MOCK_ATTENDANCE);
  return local.filter((r) => {
    if (date && r.date !== date) return false;
    if (shift && r.shift !== shift) return false;
    return true;
  });
}

export async function saveAttendanceRecords(records: AttendanceRecord[]): Promise<AttendanceRecord[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = records.map((r) => ({
        id: r.id,
        student_id: r.studentId,
        date: r.date,
        shift: r.shift,
        status: r.status,
        recorded_at: r.recordedAt,
        notes: r.notes,
      }));
      await supabase.from('attendance').upsert(payload, { onConflict: 'student_id,date,shift' });
    } catch (e) {
      console.warn('[db:supabase] Failed upserting attendance:', e);
    }
  }

  const local = getLocal<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, MOCK_ATTENDANCE);
  const ids = new Set(records.map((r) => `${r.studentId}_${r.date}_${r.shift}`));
  const retained = local.filter((r) => !ids.has(`${r.studentId}_${r.date}_${r.shift}`));
  const updated = [...records, ...retained];
  setLocal(STORAGE_KEYS.ATTENDANCE, updated);
  return records;
}

// ============================================================================
// 4. ASSESSMENTS API (Oral Exams)
// ============================================================================
export async function getAssessments(studentId?: string): Promise<AssessmentRecord[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      let query = supabase.from('assessments').select('*').order('created_at', { ascending: false });
      if (studentId) query = query.eq('student_id', studentId);
      const { data, error } = await query;
      if (!error && data) {
        return data.map((d) => ({
          id: d.id,
          studentId: d.student_id,
          studentName: d.student_name,
          date: d.date,
          surahRange: d.surah_range,
          juzNumber: d.juz_number,
          hifzScore: Number(d.hifz_score),
          tajweedScore: Number(d.tajweed_score),
          voiceScore: Number(d.voice_score),
          totalScore: Number(d.total_score),
          grade: d.grade,
          examiner: d.examiner,
          feedback: d.feedback,
        }));
      }
    } catch (e) {
      console.warn('[db:supabase] Fallback to local assessments:', e);
    }
  }

  const local = getLocal<AssessmentRecord[]>(STORAGE_KEYS.ASSESSMENTS, MOCK_ASSESSMENTS);
  if (studentId) {
    return local.filter((a) => a.studentId === studentId);
  }
  return local;
}

export async function createAssessment(
  assessmentData: Omit<AssessmentRecord, 'id'> & { id?: string }
): Promise<AssessmentRecord> {
  const newAssessment: AssessmentRecord = {
    ...assessmentData,
    id: assessmentData.id || `asm_${Date.now()}`,
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('assessments').insert({
        id: newAssessment.id,
        student_id: newAssessment.studentId,
        student_name: newAssessment.studentName,
        date: newAssessment.date,
        surah_range: newAssessment.surahRange,
        juz_number: newAssessment.juzNumber,
        hifz_score: newAssessment.hifzScore,
        tajweed_score: newAssessment.tajweedScore,
        voice_score: newAssessment.voiceScore,
        total_score: newAssessment.totalScore,
        grade: newAssessment.grade,
        examiner: newAssessment.examiner,
        feedback: newAssessment.feedback,
      });
      return newAssessment;
    } catch (e) {
      console.warn('[db:supabase] Failed creating assessment, saving locally:', e);
    }
  }

  const local = getLocal<AssessmentRecord[]>(STORAGE_KEYS.ASSESSMENTS, MOCK_ASSESSMENTS);
  const updated = [newAssessment, ...local];
  setLocal(STORAGE_KEYS.ASSESSMENTS, updated);
  return newAssessment;
}

// ============================================================================
// 5. REVISIONS API (Muraajaco)
// ============================================================================
export async function getRevisions(studentId?: string): Promise<RevisionRecord[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      let query = supabase.from('revisions').select('*').order('created_at', { ascending: false });
      if (studentId) query = query.eq('student_id', studentId);
      const { data, error } = await query;
      if (!error && data) {
        return data.map((d) => ({
          id: d.id,
          studentId: d.student_id,
          studentName: d.student_name,
          date: d.date,
          surahRange: d.surah_range,
          juzNumber: d.juz_number,
          hifzScore: Number(d.hifz_score),
          tajweedScore: Number(d.tajweed_score),
          voiceScore: Number(d.voice_score),
          totalScore: Number(d.total_score),
          grade: d.grade,
          examiner: d.examiner,
          feedback: d.feedback,
        }));
      }
    } catch (e) {
      console.warn('[db:supabase] Fallback to local revisions:', e);
    }
  }

  const local = getLocal<RevisionRecord[]>(STORAGE_KEYS.REVISIONS, []);
  if (studentId) {
    return local.filter((r) => r.studentId === studentId);
  }
  return local;
}

export async function createRevision(
  revisionData: Omit<RevisionRecord, 'id'> & { id?: string }
): Promise<RevisionRecord> {
  const newRevision: RevisionRecord = {
    ...revisionData,
    id: revisionData.id || `rev_${Date.now()}`,
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('revisions').insert({
        id: newRevision.id,
        student_id: newRevision.studentId,
        student_name: newRevision.studentName,
        date: newRevision.date,
        surah_range: newRevision.surahRange,
        juz_number: newRevision.juzNumber,
        hifz_score: newRevision.hifzScore,
        tajweed_score: newRevision.tajweedScore,
        voice_score: newRevision.voiceScore,
        total_score: newRevision.totalScore,
        grade: newRevision.grade,
        examiner: newRevision.examiner,
        feedback: newRevision.feedback,
      });
      return newRevision;
    } catch (e) {
      console.warn('[db:supabase] Failed creating revision, saving locally:', e);
    }
  }

  const local = getLocal<RevisionRecord[]>(STORAGE_KEYS.REVISIONS, []);
  const updated = [newRevision, ...local];
  setLocal(STORAGE_KEYS.REVISIONS, updated);
  return newRevision;
}

// ============================================================================
// 6. CURRENT SESSION CONTEXT
// ============================================================================
export async function getCurrentStudent(): Promise<Student | null> {
  const currentId = getLocal<string>(STORAGE_KEYS.CURRENT_STUDENT_ID, '');
  if (!currentId) return null;
  const student = await getStudentById(currentId);
  return student || null;
}

export function setCurrentStudentId(studentId: string): void {
  setLocal(STORAGE_KEYS.CURRENT_STUDENT_ID, studentId);
}
