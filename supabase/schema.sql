-- ==============================================================================
-- Al-Siraaj Quranic Platform (برنامج السراج القرآني)
-- Complete Production Database Schema for Supabase PostgreSQL
-- Focus: 30-Juz Track, Admissions, Daily Attendance, & Oral Assessments
-- ==============================================================================

-- 1. Applications Table (Registration & Admissions)
CREATE TABLE IF NOT EXISTS public.applications (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  pin VARCHAR(4) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected')),
  current_level TEXT NOT NULL,
  preferred_shift TEXT NOT NULL CHECK (preferred_shift IN ('subax', 'casar', 'habeen', 'gaar')),
  learning_type TEXT NOT NULL DEFAULT 'group' CHECK (learning_type IN ('group', 'one-on-one')),
  applied_at TEXT NOT NULL,
  review_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Students Table (Active & Registered Students)
CREATE TABLE IF NOT EXISTS public.students (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  pin VARCHAR(4) NOT NULL,
  avatar_url TEXT DEFAULT '/logo.jpg',
  enrolled_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'under_review', 'graduated')),
  current_juz INTEGER NOT NULL DEFAULT 0 CHECK (current_juz >= 0 AND current_juz <= 30),
  target_juz INTEGER NOT NULL DEFAULT 30,
  shift TEXT NOT NULL CHECK (shift IN ('subax', 'casar', 'habeen', 'gaar')),
  halaqah_name TEXT NOT NULL,
  teacher_name TEXT NOT NULL,
  attendance_rate NUMERIC(5,2) NOT NULL DEFAULT 100.0,
  tajweed_score NUMERIC(5,2) NOT NULL DEFAULT 90.0,
  hifz_score NUMERIC(5,2) NOT NULL DEFAULT 90.0,
  retention_streak INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Attendance Table (Daily Roll Call)
CREATE TABLE IF NOT EXISTS public.attendance (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  shift TEXT NOT NULL CHECK (shift IN ('subax', 'casar', 'habeen', 'gaar')),
  status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
  recorded_at TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(student_id, date, shift)
);

-- 4. Assessments Table (Oral Examinations & Grading)
CREATE TABLE IF NOT EXISTS public.assessments (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  student_name TEXT,
  date TEXT NOT NULL,
  surah_range TEXT NOT NULL,
  juz_number INTEGER NOT NULL CHECK (juz_number >= 1 AND juz_number <= 30),
  hifz_score NUMERIC(5,2) NOT NULL CHECK (hifz_score >= 0 AND hifz_score <= 50),
  tajweed_score NUMERIC(5,2) NOT NULL CHECK (tajweed_score >= 0 AND tajweed_score <= 30),
  voice_score NUMERIC(5,2) NOT NULL CHECK (voice_score >= 0 AND voice_score <= 20),
  total_score NUMERIC(5,2) NOT NULL CHECK (total_score >= 0 AND total_score <= 100),
  grade TEXT NOT NULL CHECK (grade IN ('Mumtaaz', 'Jayyid Jiddan', 'Jayyid', 'Maqbuul', 'Daciif')),
  examiner TEXT NOT NULL,
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Revisions Table (Muraajaco / Revision Tracking)
CREATE TABLE IF NOT EXISTS public.revisions (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  student_name TEXT,
  date TEXT NOT NULL,
  surah_range TEXT NOT NULL,
  juz_number INTEGER NOT NULL CHECK (juz_number >= 1 AND juz_number <= 30),
  hifz_score NUMERIC(5,2) NOT NULL CHECK (hifz_score >= 0 AND hifz_score <= 50),
  tajweed_score NUMERIC(5,2) NOT NULL CHECK (tajweed_score >= 0 AND tajweed_score <= 30),
  voice_score NUMERIC(5,2) NOT NULL CHECK (voice_score >= 0 AND voice_score <= 20),
  total_score NUMERIC(5,2) NOT NULL CHECK (total_score >= 0 AND total_score <= 100),
  grade TEXT NOT NULL CHECK (grade IN ('Mumtaaz', 'Jayyid Jiddan', 'Jayyid', 'Maqbuul', 'Daciif')),
  examiner TEXT NOT NULL,
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- Indexes for High-Performance Queries
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_students_phone ON public.students(phone);
CREATE INDEX IF NOT EXISTS idx_students_status ON public.students(status);
CREATE INDEX IF NOT EXISTS idx_applications_phone ON public.applications(phone);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(status);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON public.attendance(student_id, date);
CREATE INDEX IF NOT EXISTS idx_assessments_student ON public.assessments(student_id);
CREATE INDEX IF NOT EXISTS idx_revisions_student ON public.revisions(student_id);

-- ==============================================================================
-- Row Level Security (RLS) Policies
-- ==============================================================================
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.revisions ENABLE ROW LEVEL SECURITY;

-- Applications Policies
CREATE POLICY "Allow public read access for applications" ON public.applications FOR SELECT USING (true);
CREATE POLICY "Allow public insert for applications" ON public.applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for applications" ON public.applications FOR UPDATE USING (true);
CREATE POLICY "Allow public delete for applications" ON public.applications FOR DELETE USING (true);

-- Students Policies
CREATE POLICY "Allow public read access for students" ON public.students FOR SELECT USING (true);
CREATE POLICY "Allow public insert for students" ON public.students FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for students" ON public.students FOR UPDATE USING (true);
CREATE POLICY "Allow public delete for students" ON public.students FOR DELETE USING (true);

-- Attendance Policies
CREATE POLICY "Allow public read access for attendance" ON public.attendance FOR SELECT USING (true);
CREATE POLICY "Allow public insert for attendance" ON public.attendance FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for attendance" ON public.attendance FOR UPDATE USING (true);
CREATE POLICY "Allow public delete for attendance" ON public.attendance FOR DELETE USING (true);

-- Assessments Policies
CREATE POLICY "Allow public read access for assessments" ON public.assessments FOR SELECT USING (true);
CREATE POLICY "Allow public insert for assessments" ON public.assessments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for assessments" ON public.assessments FOR UPDATE USING (true);
CREATE POLICY "Allow public delete for assessments" ON public.assessments FOR DELETE USING (true);

-- Revisions Policies (Muraajaco)
CREATE POLICY "Allow public read access for revisions" ON public.revisions FOR SELECT USING (true);
CREATE POLICY "Allow public insert for revisions" ON public.revisions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update for revisions" ON public.revisions FOR UPDATE USING (true);
CREATE POLICY "Allow public delete for revisions" ON public.revisions FOR DELETE USING (true);
