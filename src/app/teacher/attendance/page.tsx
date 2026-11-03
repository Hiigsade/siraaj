'use client';

import React, { useState, useEffect } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { getStudents, saveAttendanceRecords } from '@/lib/db';
import { AttendanceStatus, ShiftType, AttendanceRecord } from '@/types';
import { formatSomaliGregorianDate, getIsoDate } from '@/lib/date';

interface StudentAttendanceRow {
  studentId: string;
  fullName: string;
  phone: string;
  currentJuz: number;
  halaqahName: string;
  shift: ShiftType;
  status: AttendanceStatus;
  note: string;
}

export default function AttendancePage() {
  const [selectedShift, setSelectedShift] = useState<ShiftType>('subax');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [filterType, setFilterType] = useState<'all' | 'present' | 'absent' | 'late'>('all');
  const [selectedHalaqah, setSelectedHalaqah] = useState('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Local attendance state initialized clean
  const [attendanceList, setAttendanceList] = useState<StudentAttendanceRow[]>([]);

  useEffect(() => {
    getStudents().then((students) => {
      setAttendanceList(
        students.map((s) => ({
          studentId: s.id,
          fullName: s.fullName,
          phone: s.phone,
          currentJuz: s.currentJuz,
          halaqahName: s.halaqahName,
          shift: s.shift,
          status: 'present',
          note: '',
        }))
      );
    }).catch(() => {});
  }, []);

  const availableHalaqahs = Array.from(
    new Set(attendanceList.map((r) => r.halaqahName).filter(Boolean))
  );

  const updateStatus = (studentId: string, status: AttendanceStatus) => {
    setAttendanceList((prev) =>
      prev.map((row) => (row.studentId === studentId ? { ...row, status } : row))
    );
  };

  const updateNote = (studentId: string, note: string) => {
    setAttendanceList((prev) =>
      prev.map((row) => (row.studentId === studentId ? { ...row, note } : row))
    );
  };

  const totalCount = attendanceList.length;
  const presentCount = attendanceList.filter((r) => r.status === 'present').length;
  const absentCount = attendanceList.filter((r) => r.status === 'absent').length;
  const lateCount = attendanceList.filter((r) => r.status === 'late').length;
  const attendanceRate = totalCount > 0 ? Math.round(((presentCount + lateCount) / totalCount) * 100) : 0;

  const filteredRows = attendanceList.filter((row) => {
    if (filterType === 'present' && row.status !== 'present') return false;
    if (filterType === 'absent' && row.status !== 'absent') return false;
    if (filterType === 'late' && row.status !== 'late') return false;
    if (selectedHalaqah !== 'all' && row.halaqahName !== selectedHalaqah) return false;
    return true;
  });

  const handlePrevDay = () => {
    setSelectedDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() - 1);
      return d;
    });
  };

  const handleNextDay = () => {
    setSelectedDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() + 1);
      return d;
    });
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  const handleSaveAttendance = async () => {
    const isoDate = getIsoDate(selectedDate);
    const payload: AttendanceRecord[] = attendanceList.map((row) => ({
      id: `att_${row.studentId}_${isoDate}_${selectedShift}`,
      studentId: row.studentId,
      date: isoDate,
      shift: selectedShift,
      status: row.status,
      recordedAt: new Date().toLocaleTimeString('so-SO', { hour: '2-digit', minute: '2-digit' }),
      notes: row.note,
    }));

    await saveAttendanceRecords(payload);
    setToastMessage(`Xaadirinta ${formatSomaliGregorianDate(selectedDate, false)} (${selectedShift}) si guul leh ayaa loo keydiyay!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="flex flex-col w-full pb-20 relative">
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

      <div className="px-4 sm:px-8 py-8 flex flex-col gap-8 max-w-7xl mx-auto w-full">
        {/* Header & Motivational Aura */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary-container to-tertiary p-6 lg:p-8 text-on-primary shadow-xl">
          <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-xs uppercase tracking-wider font-semibold">
                  <MaterialIcon name="stars" filled className="text-xs" />
                  Diiwaanka Xifdiga
                </span>
                <span className="text-tertiary-fixed text-xs">Kalfadhiga 1446H</span>
              </div>
              <h1 className="font-headline-lg text-2xl sm:text-3xl text-on-primary tracking-tight font-bold font-serif">
                Maamulka Xaadirinta Maalinlaha ah
              </h1>
              <p className="font-body-md text-xs sm:text-sm text-primary-fixed-dim max-w-2xl">
                Diiwaangeli imaanshaha subaxnimo iyo kormeerka ardayda xalqadda si loo xaqiijiyo
                joogteynta xifdiga quraanka.
              </p>
            </div>

            {/* Quick Summary Metric Card */}
            <div className="flex items-center gap-4 bg-surface-container-lowest/10 backdrop-blur-md px-5 py-3.5 rounded-xl self-start md:self-auto border border-white/10">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-surface-container-lowest/20"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <path
                    className="text-secondary-container"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${attendanceRate}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                <span className="absolute font-label-sm text-xs font-bold text-secondary-fixed">
                  {attendanceRate}%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-[11px] text-secondary-fixed uppercase tracking-wider">
                  Heerka Joogitaanka
                </span>
                <span className="font-title-lg text-base text-on-primary font-bold">
                  {presentCount + lateCount} / {totalCount} Arday
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Navigation & Controls Container */}
        <div className="flex flex-col gap-5 bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-surface-container">
          {/* Top Row: Shift Selection & Date Ribbon */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-5 border-b border-surface-container">
            {/* Shift Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label-sm text-xs text-on-surface-variant font-semibold uppercase tracking-wider">
                Dooro Xalqada ama Shift-ka:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedShift('subax')}
                  className={`px-4 py-2.5 rounded-xl font-label-md text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all ${
                    selectedShift === 'subax'
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <MaterialIcon name="wb_twilight" className="text-base text-secondary-fixed" />
                  <span>Aroor: Maymuuna & Ummu Saliim (6:00 - 9:00 AM)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedShift('casar')}
                  className={`px-4 py-2.5 rounded-xl font-label-md text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all ${
                    selectedShift === 'casar'
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <MaterialIcon name="wb_sunny" className="text-base text-outline" />
                  <span>Casar: Ummu Salama (4:00 - 6:00 PM)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedShift('habeen')}
                  className={`px-4 py-2.5 rounded-xl font-label-md text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all ${
                    selectedShift === 'habeen'
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <MaterialIcon name="nights_stay" className="text-base text-outline" />
                  <span>Habeen: Xafsa & Khadiija (8:30 - 10:00 PM)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedShift('gaar')}
                  className={`px-4 py-2.5 rounded-xl font-label-md text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all ${
                    selectedShift === 'gaar'
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <MaterialIcon name="person" className="text-base text-secondary" />
                  <span>Ardayda Gaarka ah (1-on-1)</span>
                </button>
              </div>
            </div>

            {/* Date Selector Navigation */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-xl shadow-inner">
                <button
                  type="button"
                  onClick={handlePrevDay}
                  aria-label="Maalintii hore"
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-lowest text-on-surface hover:text-primary transition-colors shadow-xs"
                >
                  <MaterialIcon name="chevron_left" className="text-lg" />
                </button>
                <div className="px-4 flex items-center gap-2">
                  <MaterialIcon name="calendar_month" className="text-secondary text-lg" />
                  <div className="flex flex-col text-center">
                    <span className="font-title-md text-xs sm:text-sm text-on-surface font-bold">
                      {formatSomaliGregorianDate(selectedDate)}
                    </span>
                    <span className="font-body-sm text-[11px] text-outline font-mono">
                      Taariikhda Milaadiga: {getIsoDate(selectedDate)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleNextDay}
                  aria-label="Maalinta xigta"
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-lowest text-on-surface hover:text-primary transition-colors shadow-xs"
                >
                  <MaterialIcon name="chevron_right" className="text-lg" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleToday}
                className="px-3.5 py-2.5 rounded-xl font-label-sm text-xs bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1.5 transition-colors font-semibold"
              >
                <MaterialIcon name="today" className="text-base" />
                <span>Maanta</span>
              </button>
            </div>
          </div>

          {/* Filter Counts Bar & Save Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`px-3 py-1.5 rounded-xl font-label-md text-xs font-bold flex items-center gap-2 ${
                  filterType === 'all'
                    ? 'bg-surface-container-high text-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span>Dhammaan</span>
                <span className="px-2 py-0.2 rounded-full bg-primary text-on-primary text-[11px]">
                  {totalCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFilterType('present')}
                className={`px-3 py-1.5 rounded-xl font-label-md text-xs font-bold flex items-center gap-2 ${
                  filterType === 'present'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Joogay</span>
                <span className="px-2 py-0.2 rounded-full bg-emerald-600 text-white text-[11px]">
                  {presentCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFilterType('absent')}
                className={`px-3 py-1.5 rounded-xl font-label-md text-xs font-bold flex items-center gap-2 ${
                  filterType === 'absent'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-error" />
                <span>Maqan</span>
                <span className="px-2 py-0.2 rounded-full bg-error text-white text-[11px]">
                  {absentCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFilterType('late')}
                className={`px-3 py-1.5 rounded-xl font-label-md text-xs font-bold flex items-center gap-2 ${
                  filterType === 'late'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Daahay</span>
                <span className="px-2 py-0.2 rounded-full bg-amber-600 text-white text-[11px]">
                  {lateCount}
                </span>
              </button>

              {availableHalaqahs.length > 0 && (
                <select
                  value={selectedHalaqah}
                  onChange={(e) => setSelectedHalaqah(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-surface-container-low text-xs text-on-surface border border-surface-container font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="all">Dhammaan Xalqadaha</option>
                  {availableHalaqahs.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <button
              type="button"
              onClick={handleSaveAttendance}
              className="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-bold text-xs sm:text-sm hover:bg-primary shadow-md flex items-center gap-2 self-start sm:self-auto transition"
            >
              <MaterialIcon name="save" className="text-secondary-fixed text-base" />
              <span>Keydi Xaadirinta Maanta</span>
            </button>
          </div>

          {/* Attendance Table */}
          <div className="overflow-x-auto mt-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-surface-container text-xs uppercase tracking-wider text-outline font-semibold">
                  <th className="py-3 px-4">Ardayga & Xalqada</th>
                  <th className="py-3 px-4">Heerka Xifdiga</th>
                  <th className="py-3 px-4">Xaaladda Imaanshaha (Guji si aad u bedesho)</th>
                  <th className="py-3 px-4">Sababta / Qoraal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-12 text-outline">
                      <MaterialIcon name="fact_check" className="text-4xl block mb-2 text-outline/40 mx-auto" />
                      <span className="font-bold text-on-surface block">Weli wax arday ah ma diiwaangashana</span>
                      <span className="text-xs text-outline">Fadlan marka hore arday ku dar bogga Ardayda si aad xaadiriska u qaaddo.</span>
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr key={row.studentId} className="hover:bg-surface-container-low/40 transition">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-on-surface text-sm">{row.fullName}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-outline font-mono">{row.phone}</span>
                          <span className="text-[11px] px-2 py-0.2 rounded-full bg-surface-container text-primary font-medium">
                            {row.halaqahName}
                          </span>
                        </div>
                      </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-primary font-semibold text-xs">
                        {row.currentJuz} Juz
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => updateStatus(row.studentId, 'present')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                            row.status === 'present'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                          }`}
                        >
                          <MaterialIcon name="check" className="text-sm" /> Joogay
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(row.studentId, 'absent')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                            row.status === 'absent'
                              ? 'bg-error text-white shadow-xs'
                              : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                          }`}
                        >
                          <MaterialIcon name="close" className="text-sm" /> Maqan
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(row.studentId, 'late')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                            row.status === 'late'
                              ? 'bg-amber-600 text-white shadow-xs'
                              : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                          }`}
                        >
                          <MaterialIcon name="schedule" className="text-sm" /> Daahay
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(row.studentId, 'excused')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                            row.status === 'excused'
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                          }`}
                        >
                          <MaterialIcon name="assignment" className="text-sm" /> Fasax
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <input
                        type="text"
                        value={row.note}
                        onChange={(e) => updateNote(row.studentId, e.target.value)}
                        placeholder="Qor sabab haddii uu maqan yahay..."
                        className="w-full max-w-xs px-2.5 py-1.5 rounded-lg bg-surface-container-low text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </td>
                  </tr>
                )))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
