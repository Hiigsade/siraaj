# Al-Siraaj Educational Management System

A full-stack educational institute management platform built to digitize student admissions, shift-based attendance tracking, Halaqah grouping, and weighted oral examination grading.

**Live Application:** [sirajquran.com](https://sirajquran.com)

---

## Overview & Practical Purpose

Developed for an educational institute to replace fragmented paper and spreadsheet records, **Al-Siraaj** provides a unified, localized (Af-Soomaali) operational platform for administrators, teachers, and students. It manages the complete student lifecycle—from initial enrollment applications to daily roll-call attendance and Juz-by-Juz academic assessments.

## Technology Stack

- **Frontend & Framework:** Next.js 14 (`^14.2.15`, App Router), React 18 (`^18.3.1`), TypeScript (`^5.6.3`)
- **Styling & UI:** Tailwind CSS (`^3.4.14`), Lucide React (`^0.453.0`), `clsx`, `tailwind-merge`
- **Database & Backend:** SQL / PostgreSQL hosted on Supabase (`@supabase/supabase-js`), Next.js Route Handlers (`/api/auth`, `/api/keep-alive`)
- **Deployment:** Vercel ([sirajquran.com](https://sirajquran.com))

## System Architecture & Database Schema

The relational database schema (`supabase/schema.sql`) is structured around four core PostgreSQL tables:

1. **`public.applications`** — Captures prospective student registrations (`full_name`, normalized `phone`, 4-digit `pin`, `current_level`, `preferred_shift` [`subax`, `casar`, `habeen`, `gaar`], `learning_type` [`group`, `one-on-one`], and admission `status` [`pending`, `under review`, `approved`, `rejected`]).
2. **`public.students`** — Stores active and graduated student records (`current_juz` 0-30, `target_juz`, assigned `shift`, `halaqah_name`, `teacher_name`, `attendance_rate`, `tajweed_score`, `hifz_score`, and `retention_streak`).
3. **`public.attendance`** — Enforces daily shift-level attendance (`present`, `absent`, `late`, `excused`) with a composite uniqueness constraint on `(student_id, date, shift)`.
4. **`public.assessments`** — Logs structured oral examinations across Juz 1-30 with weighted scoring (`hifz_score` 0-50, `tajweed_score` 0-30, `voice_score` 0-20, `total_score` 0-100) and automated grade tiers (`Mumtaaz`, `Jayyid Jiddan`, `Jayyid`, `Maqbuul`, `Daciif`).

## Key Features

- **Custom Phone + PIN Authentication:** Comprehensive global country codes for registration and international phone number normalization (`src/lib/phone.ts`) paired with a 4-digit PIN authentication workflow (`/login`, `/register`, `/pending`, `/api/auth`).
- **Teacher Portal (`/teacher/*`):**
  - Dynamic Executive KPI dashboard (`/teacher/dashboard`) displaying live database-driven metrics for active students, pending applications, exams, and attendance trends.
  - Student & Halaqah directory (`/teacher/students`) for admission approvals, custom Halaqah creation, dynamic student Halaqah reassignments, and authentic madrasa Halaqahs across all shifts (morning 6:00 AM – 9:00 AM, afternoon 4:00 PM – 6:00 PM).
  - Daily roll-call manager (`/teacher/attendance`) filtered by shift and class group.
  - Oral assessment grading console (`/teacher/assessments`) calculating composite Hifz, Tajweed, and Voice scores.
- **Student Portal (`/student/*`):**
  - Personal progress dashboard (`/student/dashboard`) displaying current Juz progress (0-30), attendance rate, and retention streaks.
  - Detailed assessment history and examiner feedback (`/student/grades` & `/student/profile`).

## Local Development & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and provide your Supabase project URL and anonymous key (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
3. **Initialize the PostgreSQL schema:**
   Execute `supabase/schema.sql` in the Supabase SQL Editor to create the `applications`, `students`, `attendance`, and `assessments` tables.
4. **Run the development server:**
   ```bash
   npm run dev
   ```

---

## Overview & Practical Purpose

Developed for an educational institute to replace fragmented paper and spreadsheet records, **Al-Siraaj** provides a unified, localized (Af-Soomaali) operational platform for administrators, teachers, and students. It manages the complete student lifecycle—from initial enrollment applications to daily roll-call attendance and Juz-by-Juz academic assessments.

## Technology Stack

- **Frontend & Framework:** Next.js 14 (`^14.2.15`, App Router), React 18 (`^18.3.1`), TypeScript (`^5.6.3`)
- **Styling & UI:** Tailwind CSS (`^3.4.14`), Lucide React (`^0.453.0`), `clsx`, `tailwind-merge`
- **Database & Backend:** SQL / PostgreSQL hosted on Supabase (`@supabase/supabase-js`), Next.js Route Handlers (`/api/auth`, `/api/keep-alive`)
- **Deployment:** Vercel

## System Architecture & Database Schema

The relational database schema (`supabase/schema.sql`) is structured around four core PostgreSQL tables:

1. **`public.applications`** — Captures prospective student registrations (`full_name`, normalized `phone`, 4-digit `pin`, `current_level`, `preferred_shift` [`subax`, `casar`, `habeen`, `gaar`], `learning_type` [`group`, `one-on-one`], and admission `status` [`pending`, `under_review`, `approved`, `rejected`]).
2. **`public.students`** — Stores active and graduated student records (`current_juz` 0–30, `target_juz`, assigned `shift`, `halaqah_name`, `teacher_name`, `attendance_rate`, `tajweed_score`, `hifz_score`, and `retention_streak`).
3. **`public.attendance`** — Enforces daily shift-level attendance (`present`, `absent`, `late`, `excused`) with a composite uniqueness constraint on `(student_id, date, shift)`.
4. **`public.assessments`** — Logs structured oral examinations across Juz 1–30 with weighted scoring (`hifz_score` 0–50, `tajweed_score` 0–30, `voice_score` 0–20, `total_score` 0–100) and automated grade tiers (`Mumtaaz`, `Jayyid Jiddan`, `Jayyid`, `Maqbuul`, `Daciif`).

## Key Features

- **Custom Phone + PIN Authentication:** International phone number normalization (`src/lib/phone.ts`) paired with a 4-digit PIN authentication workflow (`/login`, `/register`, `/pending`, `/api/auth`).
- **Teacher Portal (`/teacher/*`):**
  - Executive KPI dashboard (`/teacher/dashboard`) monitoring active students, pending applications, and attendance trends.
  - Student & Halaqah directory (`/teacher/students`) for admission approvals and class assignments.
  - Daily roll-call manager (`/teacher/attendance`) filtered by shift and class group.
  - Oral assessment grading console (`/teacher/assessments`) calculating composite Hifz, Tajweed, and Voice scores.
- **Student Portal (`/student/*`):**
  - Personal progress dashboard (`/student/dashboard`) displaying current Juz progress (0–30), attendance rate, and retention streaks.
  - Detailed assessment history and examiner feedback (`/student/grades` & `/student/profile`).

## Local Development & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and provide your Supabase project URL and anonymous key (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
3. **Initialize the PostgreSQL schema:**
   Execute `supabase/schema.sql` in the Supabase SQL Editor to create the `applications`, `students`, `attendance`, and `assessments` tables.
4. **Run the development server:**
   ```bash
   npm run dev
   ```
