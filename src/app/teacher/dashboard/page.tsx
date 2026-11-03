'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { AmbientGlow } from '@/components/layout/IslamicGeometry';
import {
  getApplications,
  updateApplicationStatus,
  createStudent,
  deleteApplication,
  getStudents,
  getAssessments,
  getAttendance,
} from '@/lib/db';
import { Application, Student, AssessmentRecord, AttendanceRecord } from '@/types';
import { formatSomaliGregorianDate } from '@/lib/date';

const DEFAULT_HALAQAHS = [
  'Xalqada Maymuuna (Aroor)',
  'Xalqada Ummu Saliim (Aroor)',
  'Xalqada Ummu Salama (Casar)',
  'Xalqada Xafsa (Habeen)',
  'Xalqada Khadiija (Habeen)',
  'Ardayda Gaarka ah (1-on-1)',
];

export default function TeacherDashboardPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [assignedHalaqah, setAssignedHalaqah] = useState('Xalqada Maymuuna (Aroor)');
  const [isCustomAppHalaqah, setIsCustomAppHalaqah] = useState(false);
  const [customAppHalaqah, setCustomAppHalaqah] = useState('');
  const [approvalNotes, setApprovalNotes] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Available halaqahs gathered from existing students + defaults
  const availableHalaqahs = Array.from(
    new Set([
      ...DEFAULT_HALAQAHS,
      ...students.map((s) => s.halaqahName).filter(Boolean),
    ])
  );

  useEffect(() => {
    getApplications().then(setApplications).catch(() => {});
    getStudents().then(setStudents).catch(() => {});
    getAssessments().then(setAssessments).catch(() => {});
    getAttendance().then(setAttendance).catch(() => {});
  }, []);

  // Filtered applications
  const filteredApps = applications.filter((app) => {
    const matchesFilter = filterStatus === 'all' || app.status === filterStatus;
    const matchesSearch =
      app.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.phone.includes(searchQuery) ||
      (app.username ? app.username.toLowerCase().includes(searchQuery.toLowerCase()) : false);
    return matchesFilter && matchesSearch;
  });

  const pendingCount = applications.filter((a) => a.status === 'pending').length;
  const activeStudentsCount = students.filter((s) => s.status === 'active').length;
  const totalAssessmentsCount = assessments.length;
  const avgAssessmentScore =
    totalAssessmentsCount > 0
      ? Math.round(assessments.reduce((acc, curr) => acc + curr.totalScore, 0) / totalAssessmentsCount)
      : 0;

  const todayPresentCount = attendance.filter((a) => a.status === 'present').length;
  const attendancePercentage =
    attendance.length > 0 ? Math.round((todayPresentCount / attendance.length) * 100) : 0;

  const handleApprove = async (id: string) => {
    const finalHalaqah = isCustomAppHalaqah && customAppHalaqah.trim()
      ? customAppHalaqah.trim()
      : assignedHalaqah;

    const note = approvalNotes || `La aqbalay. Lagu daray ${finalHalaqah}.`;
    await updateApplicationStatus(id, 'approved', note);

    const appToApprove = applications.find((a) => a.id === id);
    if (appToApprove) {
      const newStudent = await createStudent({
        fullName: appToApprove.fullName,
        phone: appToApprove.phone,
        pin: appToApprove.pin,
        avatarUrl: '/logo.jpg',
        enrolledAt: new Date().toISOString().split('T')[0],
        status: 'active',
        currentJuz: 0,
        targetJuz: 30,
        shift: appToApprove.preferredShift,
        halaqahName: finalHalaqah,
        teacherName: 'Macallin Siraaj',
        attendanceRate: 100,
        tajweedScore: 90,
        hifzScore: 90,
        retentionStreak: 1,
        notes: note,
      });
      setStudents((prev) => [newStudent, ...prev]);
    }

    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status: 'approved',
              reviewNotes: note,
            }
          : app
      )
    );
    setSelectedApp(null);
    setIsCustomAppHalaqah(false);
    setCustomAppHalaqah('');
    setToastMessage(`Codsiga ardayga si guul leh ayaa loo aqbalay, waxaana lagu daray "${finalHalaqah}"!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const openAppModal = (app: Application) => {
    setSelectedApp(app);
    setIsCustomAppHalaqah(false);
    setCustomAppHalaqah('');
    if (app.preferredShift === 'subax') {
      setAssignedHalaqah('Xalqada Maymuuna (Aroor)');
    } else if (app.preferredShift === 'casar') {
      setAssignedHalaqah('Xalqada Ummu Salama (Casar)');
    } else if (app.preferredShift === 'habeen') {
      setAssignedHalaqah('Xalqada Xafsa (Habeen)');
    } else {
      setAssignedHalaqah('Ardayda Gaarka ah (1-on-1)');
    }
  };

  const handleReject = async (id: string) => {
    const note = approvalNotes || 'Dib u eegis ayaa loo baahan yahay.';
    await updateApplicationStatus(id, 'rejected', note);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status: 'rejected',
              reviewNotes: note,
            }
          : app
      )
    );
    setSelectedApp(null);
    setToastMessage('Codsiga waxaa loo asteeyay Dib-u-eegis.');
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleDeleteApp = async (id: string, name: string) => {
    if (!window.confirm(`Ma hubtaa inaad tirtirto codsiga ardayga "${name}"? Talaabadan dib looma noqon karo.`)) {
      return;
    }
    await deleteApplication(id);
    setApplications((prev) => prev.filter((a) => a.id !== id));
    if (selectedApp?.id === id) {
      setSelectedApp(null);
    }
    setToastMessage(`Codsiga ardayga "${name}" si guul leh ayaa loo tirtiray.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="flex flex-col w-full pb-20 relative overflow-hidden">
      {/* Background Orbs */}
      <AmbientGlow left="20%" top="-6rem" color="bg-secondary-container/10" />
      <AmbientGlow right="2rem" top="10rem" color="bg-primary-container/5" />

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-primary-container text-on-primary px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-secondary-container animate-in fade-in slide-in-from-top-4">
          <MaterialIcon name="check_circle" className="text-secondary-fixed text-xl" />
          <span className="font-semibold text-xs sm:text-sm">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-primary-fixed-dim hover:text-white">
            <MaterialIcon name="close" className="text-lg" />
          </button>
        </div>
      )}

      <div className="px-4 sm:px-8 py-8 flex flex-col gap-8 max-w-[1400px] mx-auto w-full">
        {/* Top Dashboard Header with Islamic Temporal Accent */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                Kalfadhiga Barbaadinta
              </span>
              <span className="text-outline font-label-sm text-label-sm">|</span>
              <p className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1">
                <MaterialIcon name="calendar_month" className="text-sm text-secondary" />
                <span>{formatSomaliGregorianDate(new Date())}</span>
              </p>
            </div>

            <div className="flex items-baseline gap-3 flex-wrap">
              <h1 className="font-headline-lg text-2xl sm:text-3xl text-on-surface tracking-tight font-bold font-serif">
                Ku soo dhawoow Bogga Maamulka
              </h1>
              <span className="font-headline-md text-headline-md text-secondary italic font-serif">
                — Macallin
              </span>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Maamul codsiyada soo galaya, xaqiiji heerarka xifdiga ardayda cusub, oo toos ugu biiri
              xalaqaadka waxbarashada ee Machadka Al-Siraaj.
            </p>
          </div>

          {/* Quick Action Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end flex-wrap">
            <Link
              href="/teacher/students"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-lg text-label-lg shadow-xs hover:bg-surface-container-high transition-all"
            >
              <MaterialIcon name="groups" className="text-secondary text-lg" />
              <span>Maamulka Ardayda</span>
            </Link>
          </div>
        </div>

        {/* Metric Highlights Cards (Bento 4-Stat Strip) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-fade-up delay-75">
          {/* Stat 1: Ardayda Firfircoon */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-xs border border-surface-container flex flex-col justify-between gap-4 card-hover">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface-variant tracking-wider uppercase font-semibold">
                Ardayda Firfircoon
              </span>
              <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary-container">
                <MaterialIcon name="groups_3" className="text-2xl" />
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface leading-none font-bold">
                  {activeStudentsCount}
                </span>
                <span className="font-body-md text-body-md text-outline">arday</span>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface">
                <MaterialIcon name="school" className="text-secondary text-sm" />
                <span>{activeStudentsCount > 0 ? 'Diiwaangashan' : 'Weli ma jiraan'}</span>
              </div>
            </div>
            <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-primary-container h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${Math.min(100, activeStudentsCount * 5)}%` }}
              />
            </div>
          </div>

          {/* Stat 2: Codsiyada Sugaya */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-xs border border-surface-container flex flex-col justify-between gap-4 card-hover">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface-variant tracking-wider uppercase font-semibold">
                Codsiyada Sugaya
              </span>
              <div className="w-10 h-10 rounded-xl bg-secondary-fixed/50 flex items-center justify-center text-on-secondary-fixed">
                <MaterialIcon name="hourglass_top" className="text-2xl" />
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface leading-none font-bold">
                  {pendingCount}
                </span>
                <span className="font-body-md text-body-md text-outline">codsi</span>
              </div>
              {pendingCount > 0 ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping" />
                  Waxay u baahan yihiin go&apos;aan
                </span>
              ) : (
                <span className="text-xs text-outline">Dhammaan waa la eegay</span>
              )}
            </div>
            <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-secondary h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${Math.min(100, pendingCount * 25)}%` }}
              />
            </div>
          </div>

          {/* Stat 3: Imtixaannada La Qaaday */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-xs border border-surface-container flex flex-col justify-between gap-4 card-hover">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface-variant tracking-wider uppercase font-semibold">
                Imtixaannada La Qaaday
              </span>
              <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary">
                <MaterialIcon name="record_voice_over" className="text-2xl" />
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface leading-none font-bold">
                  {totalAssessmentsCount}
                </span>
                <span className="font-body-md text-body-md text-outline">imtixaan</span>
              </div>
              <span className="font-label-sm text-label-sm text-secondary font-bold px-2 py-1 rounded-md bg-secondary-fixed">
                {totalAssessmentsCount > 0 ? `Celcelis ${avgAssessmentScore}%` : 'Weli ma jiraan'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-on-surface-variant font-label-sm text-label-sm">
              <MaterialIcon name="verified" className="text-emerald-600 text-sm" />
              <span>{totalAssessmentsCount > 0 ? 'Dhibcaha imtixaannada ardayda' : 'Weli imtixaan lama diiwaangelin'}</span>
            </div>
          </div>

          {/* Stat 4: Xaadirinta Maanta */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-xs border border-surface-container flex flex-col justify-between gap-4 card-hover">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface-variant tracking-wider uppercase font-semibold">
                Xaadirinta Maanta
              </span>
              <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary-container">
                <MaterialIcon name="how_to_reg" className="text-2xl" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface leading-none font-bold">
                  {attendance.length > 0 ? `${attendancePercentage}%` : '0%'}
                </span>
                <span className="font-body-md text-body-md text-outline">imaansho</span>
              </div>
              <span className="font-label-sm text-label-sm text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md font-bold">
                {attendance.length > 0 ? `${todayPresentCount} / ${attendance.length} Joogay` : 'Weli lama bilaabin'}
              </span>
            </div>
            <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${attendancePercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* 3. Applications Management Section (Table + Filter + Search) */}
        <div className="bg-surface-container-lowest rounded-2xl shadow-xs border border-surface-container p-6" id="applications">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-surface-container">
            <div>
              <h2 className="font-title-lg text-title-lg text-primary font-bold">
                Codsiyada Cusub ee Ardayda (Applications)
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Kormeer ardayda cusub ee isdiiwaangelisay oo go&apos;aami oggolaanshahooda
              </p>
            </div>

            {/* Search & Status Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <MaterialIcon
                  name="search"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Shaandhee magac ama lambar..."
                  className="pl-9 pr-4 py-2 rounded-xl bg-surface-container-low text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container transition"
                />
              </div>

              <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setFilterStatus('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    filterStatus === 'all'
                      ? 'bg-primary-container text-on-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Dhammaan ({applications.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterStatus('pending')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    filterStatus === 'pending'
                      ? 'bg-secondary-container text-on-secondary-fixed shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Sugaya ({pendingCount})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterStatus('approved')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    filterStatus === 'approved'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  La Aqbalay
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-surface-container text-xs uppercase tracking-wider text-outline font-semibold">
                  <th className="py-3 px-4">Ardayga</th>
                  <th className="py-3 px-4">Taleefanka</th>
                  <th className="py-3 px-4">Heerka Xifdiga</th>
                  <th className="py-3 px-4">Waqtiga & Nooca</th>
                  <th className="py-3 px-4">Taariikhda</th>
                  <th className="py-3 px-4">Xaaladda</th>
                  <th className="py-3 px-4 text-right">Ficilka</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-outline">
                      <MaterialIcon name="inbox" className="text-4xl block mb-2 text-outline/50" />
                      Wax codsi ah laguma helin xaaladdan.
                    </td>
                  </tr>
                ) : (
                  filteredApps.map((app) => (
                    <tr key={app.id} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-on-surface">{app.fullName}</div>
                        <div className="text-[11px] text-outline font-mono">PIN: {app.pin}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5 font-mono text-xs">
                          <span className="font-bold text-primary">{app.phone}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-primary">
                        <span className="inline-flex items-center gap-1">
                          <MaterialIcon name="menu_book" className="text-secondary text-sm" />
                          {app.currentLevel}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <div className="capitalize font-semibold text-on-surface">
                          {app.preferredShift}
                        </div>
                        <div className="text-outline text-[11px]">
                          {app.learningType === 'group' ? 'Halaqad Kooxeed' : '1-on-1 Gaar'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-outline">{app.appliedAt}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            app.status === 'pending'
                              ? 'bg-secondary-fixed text-on-secondary-fixed'
                              : app.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              app.status === 'pending'
                                ? 'bg-secondary animate-pulse'
                                : app.status === 'approved'
                                ? 'bg-emerald-600'
                                : 'bg-red-600'
                            }`}
                          />
                          {app.status === 'pending'
                            ? 'Sugitaan'
                            : app.status === 'approved'
                            ? 'La Aqbalay'
                            : 'Dib-u-eegis'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {app.status === 'pending' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => openAppModal(app)}
                                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition"
                              >
                                Aqbal
                              </button>
                              <button
                                type="button"
                                onClick={() => handleReject(app.id)}
                                className="px-2.5 py-1 rounded-lg bg-surface-container hover:bg-error-container hover:text-on-error-container text-outline font-semibold text-xs transition"
                              >
                                Dib u dhig
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openAppModal(app)}
                              className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-semibold text-xs hover:bg-surface-container-high transition"
                            >
                              Faahfaahin
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteApp(app.id, app.fullName)}
                            className="p-1 rounded-lg text-error hover:bg-error-container/50 transition"
                            title="Tirtir codsigan"
                          >
                            <MaterialIcon name="delete" className="text-base" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Interactive Approval / Review Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl border border-surface-container animate-modal-in">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center">
                  <MaterialIcon name="how_to_reg" className="text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base">Go&apos;aanka Codsiga Ardayga</h3>
                  <p className="text-xs text-outline">{selectedApp.fullName} ({selectedApp.phone})</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="text-outline hover:text-primary p-1"
              >
                <MaterialIcon name="close" className="text-xl" />
              </button>
            </div>

            <div className="my-4 space-y-4 text-sm">
              <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <div className="flex justify-between text-xs">
                  <span className="text-outline">Heerka Xifdiga:</span>
                  <span className="font-bold text-primary">{selectedApp.currentLevel}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-outline">Shift-ka uu doorbiday:</span>
                  <span className="font-bold text-primary capitalize">{selectedApp.preferredShift}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-outline">Taleefanka:</span>
                  <span className="font-mono font-bold text-primary">{selectedApp.phone}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-outline">PIN-ka Ardayga:</span>
                  <span className="font-mono font-bold text-secondary bg-surface-container-lowest px-2 py-0.5 rounded">{selectedApp.pin}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-xs text-on-surface">
                    U qoondee Xalqadda Waxbarashada:
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomAppHalaqah(!isCustomAppHalaqah);
                      if (!isCustomAppHalaqah) setCustomAppHalaqah('');
                    }}
                    className="text-[11px] text-primary font-bold hover:underline"
                  >
                    {isCustomAppHalaqah ? '← Dooro xalqadaha jira' : '+ Samee Xalqad Cusub'}
                  </button>
                </div>

                {isCustomAppHalaqah ? (
                  <input
                    type="text"
                    value={customAppHalaqah}
                    onChange={(e) => setCustomAppHalaqah(e.target.value)}
                    placeholder="Qor magaca xalqadda cusub..."
                    className="w-full bg-surface-container-low text-on-surface font-body-sm text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                ) : (
                  <select
                    value={assignedHalaqah}
                    onChange={(e) => setAssignedHalaqah(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface font-body-sm text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    {availableHalaqahs.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="font-bold text-xs text-on-surface block mb-1.5">
                  Qoraal / Fariin ku socota ardayga (ikhtiyaari):
                </label>
                <textarea
                  value={approvalNotes}
                  onChange={(e) => setApprovalNotes(e.target.value)}
                  placeholder="Fariin soo dhaweyn ah ama dardaaran..."
                  rows={2}
                  className="w-full bg-surface-container-low text-on-surface font-body-sm text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-container flex-wrap">
              <button
                type="button"
                onClick={() => handleDeleteApp(selectedApp.id, selectedApp.fullName)}
                className="px-3 py-2 rounded-xl bg-error/10 hover:bg-error/20 text-error text-xs font-bold flex items-center gap-1 transition border border-error/20"
              >
                <MaterialIcon name="delete" className="text-sm" />
                <span>Tirtir Codsigan</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-outline hover:bg-surface-container transition"
                >
                  Ka noqo
                </button>
                <button
                  type="button"
                  onClick={() => handleReject(selectedApp.id)}
                  className="px-4 py-2 rounded-xl bg-surface-container hover:bg-error-container hover:text-on-error-container text-xs font-bold transition"
                >
                  U astee Dib-u-eegis
                </button>
                <button
                  type="button"
                  onClick={() => handleApprove(selectedApp.id)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
                >
                  Xaqiiji Oggolaanshaha
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
