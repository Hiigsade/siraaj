'use client';

import React, { useState, useEffect } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { getStudents, createStudent, updateStudentJuz, updateStudentPin, updateStudentHalaqah, deleteStudent } from '@/lib/db';
import { Student, ShiftType } from '@/types';
import { normalizePhoneNumber, SUPPORTED_COUNTRY_CODES, isValidPhone } from '@/lib/phone';

const DEFAULT_HALAQAHS = [
  'Xalqada Maymuuna (Aroor)',
  'Xalqada Ummu Saliim (Aroor)',
  'Xalqada Ummu Salama (Casar)',
  'Xalqada Xafsa (Habeen)',
  'Xalqada Khadiija (Habeen)',
  'Ardayda Gaarka ah (1-on-1)',
];

export default function TeacherStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  useEffect(() => {
    getStudents().then(setStudents).catch(() => {});
  }, []);

  // Manual Add Student Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newFullName, setNewFullName] = useState('');
  const [newCountryCode, setNewCountryCode] = useState('+252');
  const [newRawPhone, setNewRawPhone] = useState('');
  const [newPin, setNewPin] = useState('1234');
  const [newJuz, setNewJuz] = useState(1);
  const [newShift, setNewShift] = useState<ShiftType>('subax');
  const [newHalaqah, setNewHalaqah] = useState('Xalqada Maymuuna (Aroor)');
  const [isCustomNewHalaqah, setIsCustomNewHalaqah] = useState(false);
  const [customNewHalaqah, setCustomNewHalaqah] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  // Quick PIN & Halaqah Edit in Selected Student
  const [editingPin, setEditingPin] = useState('');
  const [isEditingPin, setIsEditingPin] = useState(false);
  const [isEditingHalaqah, setIsEditingHalaqah] = useState(false);
  const [editingHalaqah, setEditingHalaqah] = useState('');
  const [editingShift, setEditingShift] = useState<ShiftType>('subax');
  const [isCustomEditHalaqah, setIsCustomEditHalaqah] = useState(false);
  const [customEditHalaqah, setCustomEditHalaqah] = useState('');

  const [filterHalaqah, setFilterHalaqah] = useState('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Available Halaqahs dynamically gathered from registered students + defaults
  const availableHalaqahs = Array.from(
    new Set([
      ...DEFAULT_HALAQAHS,
      ...students.map((s) => s.halaqahName).filter(Boolean),
    ])
  );

  const filtered = students.filter((s) => {
    const matchesSearch =
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.phone.includes(searchQuery) ||
      s.halaqahName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesHalaqah = filterHalaqah === 'all' || s.halaqahName === filterHalaqah;
    return matchesSearch && matchesHalaqah;
  });

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);

    if (!newFullName.trim()) {
      setAddError('Fadlan qor magaca ardayga.');
      return;
    }

    if (!isValidPhone(newRawPhone, newCountryCode)) {
      setAddError('Fadlan geli lambar taleefan oo sax ah.');
      return;
    }

    if (newPin.length !== 4) {
      setAddError('PIN-ka waa inuu ahaadaa 4 lambar.');
      return;
    }

    const finalHalaqahName = isCustomNewHalaqah && customNewHalaqah.trim()
      ? customNewHalaqah.trim()
      : newHalaqah;

    if (!finalHalaqahName) {
      setAddError('Fadlan xulo ama qor magaca xalqadda.');
      return;
    }

    const normalized = normalizePhoneNumber(newRawPhone, newCountryCode);

    const studentData: Omit<Student, 'id'> = {
      fullName: newFullName.trim(),
      phone: normalized,
      pin: newPin,
      avatarUrl: '/logo.jpg',
      enrolledAt: new Date().toISOString().split('T')[0],
      status: 'active',
      currentJuz: Number(newJuz),
      targetJuz: 30,
      shift: newShift,
      halaqahName: finalHalaqahName,
      teacherName: 'Macallin Siraaj',
      attendanceRate: 100,
      tajweedScore: 90,
      hifzScore: 90,
      retentionStreak: 1,
      notes: 'Arday cusub oo gacanta lagu daray.',
    };

    const saved = await createStudent(studentData);
    setStudents([saved, ...students]);
    setIsAddModalOpen(false);
    setNewFullName('');
    setNewRawPhone('');
    setNewPin('1234');
    setIsCustomNewHalaqah(false);
    setCustomNewHalaqah('');
    setToastMessage(`Ardayga ${saved.fullName} si guul leh ayaa loogu daray xalqadda "${finalHalaqahName}"!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSaveHalaqah = async (studentId: string) => {
    const finalHalaqah = isCustomEditHalaqah && customEditHalaqah.trim()
      ? customEditHalaqah.trim()
      : editingHalaqah;

    if (!finalHalaqah) {
      alert('Fadlan qor ama dooro xalqadda.');
      return;
    }

    const updated = await updateStudentHalaqah(studentId, finalHalaqah, editingShift);
    if (updated) {
      setStudents((prev) => prev.map((s) => (s.id === studentId ? updated : s)));
      if (selectedStudent && selectedStudent.id === studentId) {
        setSelectedStudent(updated);
      }
    }
    setIsEditingHalaqah(false);
    setIsCustomEditHalaqah(false);
    setCustomEditHalaqah('');
    setToastMessage(`Xalqadda iyo shift-ka ardayga si guul leh ayaa loo beddelay (${finalHalaqah})!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleUpdateJuz = async (studentId: string, delta: number) => {
    const updated = await updateStudentJuz(studentId, delta);
    if (updated) {
      setStudents((prev) => prev.map((s) => (s.id === studentId ? updated : s)));
      if (selectedStudent && selectedStudent.id === studentId) {
        setSelectedStudent(updated);
      }
    }
  };

  const handleSavePin = async (studentId: string) => {
    if (editingPin.length !== 4) {
      alert('PIN-ka waa inuu ahaadaa 4 lambar.');
      return;
    }

    const updated = await updateStudentPin(studentId, editingPin);
    if (updated) {
      setStudents((prev) => prev.map((s) => (s.id === studentId ? updated : s)));
      if (selectedStudent && selectedStudent.id === studentId) {
        setSelectedStudent(updated);
      }
    }
    setIsEditingPin(false);
    setToastMessage('PIN-ka ardayga si guul leh ayaa loo beddelay!');
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleDeleteStudent = async (studentId: string, studentName: string) => {
    if (!window.confirm(`Ma hubtaa inaad ardayga "${studentName}" ka saareyso machadka? Xogtiisa oo dhan waa la tirtirayaa.`)) {
      return;
    }
    try {
      await deleteStudent(studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
      if (selectedStudent?.id === studentId) {
        setSelectedStudent(null);
      }
      setToastMessage(`Ardayga "${studentName}" si guul leh ayaa looga saaray liiska.`);
      setTimeout(() => setToastMessage(null), 3500);
    } catch {
      alert('Khalad ayaa dhacay markii ardayga la tirtirayay.');
    }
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

      <div className="px-4 sm:px-8 py-8 flex flex-col gap-6 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-xs uppercase font-bold">
                Diiwaanka Ardayda
              </span>
              <span className="text-outline text-xs">•</span>
              <span className="text-xs text-on-surface-variant font-medium">Guud ahaan {students.length} Arday</span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl text-primary font-bold font-serif">
              Liiska Ardayda Machadka Al-Siraaj
            </h1>
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
              Kormeer xogta taleefanka, PIN-ka gelitaanka, heerka xifdiga, iyo maamulka guud ee arday kasta.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <MaterialIcon
                name="search"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Raadi magac, taleefan..."
                className="pl-9 pr-4 py-2 rounded-xl bg-surface-container-low text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            {/* Halaqah Filter Dropdown */}
            <select
              value={filterHalaqah}
              onChange={(e) => setFilterHalaqah(e.target.value)}
              className="px-3 py-2 rounded-xl bg-surface-container-low text-xs text-on-surface border border-surface-container font-medium focus:outline-none focus:ring-2 focus:ring-primary-container"
            >
              <option value="all">Dhammaan Xalqadaha ({students.length})</option>
              {availableHalaqahs.map((h) => {
                const count = students.filter((s) => s.halaqahName === h).length;
                return (
                  <option key={h} value={h}>
                    {h} ({count})
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-bold text-xs sm:text-sm shadow-md flex items-center gap-1.5 transition"
            >
              <MaterialIcon name="person_add" className="text-secondary-fixed text-base" />
              <span>Ku Dar Arday Cusub</span>
            </button>
          </div>
        </div>

        {/* Student Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((student) => {
            return (
              <div
                key={student.id}
                className="bg-surface-container-lowest rounded-2xl p-6 shadow-xs border border-surface-container hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-on-surface text-base">{student.fullName}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-mono text-primary font-bold flex items-center gap-1">
                          <MaterialIcon name="call" className="text-secondary text-xs" />
                          {student.phone}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">
                      Firfircoon
                    </span>
                  </div>

                  {/* Access Credentials Badge for Madrasa Admin */}
                  <div className="mt-3.5 p-2.5 bg-surface-container-low rounded-xl flex items-center justify-between text-xs border border-surface-container">
                    <span className="text-on-surface-variant flex items-center gap-1">
                      <MaterialIcon name="lock" className="text-secondary text-sm" />
                      <span>PIN-ka Galitaanka:</span>
                    </span>
                    <span className="font-mono font-bold text-primary bg-surface-container-lowest px-2 py-0.5 rounded shadow-2xs">
                      {student.pin}
                    </span>
                  </div>

                  {/* Level & Class Stats */}
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between py-1 border-b border-surface-container">
                      <span className="text-outline">Heerka Xifdiga:</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleUpdateJuz(student.id, -1)}
                          className="w-6 h-6 rounded bg-surface-container hover:bg-surface-container-high flex items-center justify-center font-bold text-primary"
                          title="Ka jar 1 Juz"
                        >
                          -
                        </button>
                        <span className="font-bold text-primary font-mono px-1">
                          {student.currentJuz} / 30 Juz
                        </span>
                        <button
                          type="button"
                          onClick={() => handleUpdateJuz(student.id, 1)}
                          className="w-6 h-6 rounded bg-surface-container hover:bg-surface-container-high flex items-center justify-center font-bold text-primary"
                          title="Ku dar 1 Juz"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between py-1 border-b border-surface-container">
                      <span className="text-outline">Xalqada:</span>
                      <span className="font-semibold text-on-surface">{student.halaqahName}</span>
                    </div>

                    <div className="flex justify-between py-1">
                      <span className="text-outline">Imaanshaha & Streak:</span>
                      <span className="font-bold text-emerald-600 font-mono">
                        {student.attendanceRate}% ({student.retentionStreak}d)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between gap-2 border-t border-surface-container">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStudent(student);
                      setEditingPin(student.pin);
                      setIsEditingPin(false);
                      setEditingHalaqah(student.halaqahName);
                      setEditingShift(student.shift || 'subax');
                      setIsEditingHalaqah(false);
                      setIsCustomEditHalaqah(false);
                      setCustomEditHalaqah('');
                    }}
                    className="flex-1 px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs transition flex items-center justify-center gap-1.5"
                  >
                    <MaterialIcon name="manage_accounts" className="text-sm" />
                    <span>Faahfaahin & PIN</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteStudent(student.id, student.fullName)}
                    className="px-3 py-2 rounded-xl bg-error/10 hover:bg-error/20 text-error font-bold text-xs transition flex items-center gap-1 border border-error/20"
                    title="Tirtir ardaygan"
                  >
                    <MaterialIcon name="delete" className="text-sm" />
                    <span>Tirtir</span>
                  </button>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="col-span-full py-16 px-4 text-center rounded-2xl bg-surface-container-lowest border border-surface-container">
              <MaterialIcon name="school" className="text-5xl block mb-2 text-outline/40 mx-auto" />
              <h3 className="text-base font-bold text-on-surface">Weli wax arday ah ma diiwaangashana</h3>
              <p className="text-xs text-outline mt-1 max-w-sm mx-auto">
                Riix batoonka sare ee &quot;Ku Dar Arday Cusub&quot; ama aqbal codsiyada soo gaaray bogga Guudmarka.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Student Details & PIN Reset Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl p-6 sm:p-8 shadow-2xl border border-surface-container animate-modal-in">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container">
              <div>
                <h3 className="font-bold text-primary text-base">{selectedStudent.fullName}</h3>
                <p className="text-xs text-outline font-mono">Taleefanka: {selectedStudent.phone}</p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-outline hover:text-primary">
                <MaterialIcon name="close" className="text-xl" />
              </button>
            </div>

            <div className="my-4 space-y-3.5 text-xs">
              {/* PIN Management Box */}
              <div className="p-3.5 bg-surface-container-low rounded-xl border border-surface-container flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-on-surface">PIN-ka Galitaanka (4-Lambar):</span>
                  {!isEditingPin && (
                    <button
                      type="button"
                      onClick={() => setIsEditingPin(true)}
                      className="text-xs text-secondary font-bold hover:underline"
                    >
                      Beddel PIN-ka
                    </button>
                  )}
                </div>

                {isEditingPin ? (
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      maxLength={4}
                      value={editingPin}
                      onChange={(e) => setEditingPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className="w-24 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-surface-container text-center font-mono font-bold text-base"
                    />
                    <button
                      type="button"
                      onClick={() => handleSavePin(selectedStudent.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                    >
                      Keydi
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingPin(false)}
                      className="px-2 py-1.5 text-outline hover:text-primary text-xs"
                    >
                      Ka noqo
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xl font-bold text-primary tracking-widest bg-surface-container-lowest px-3 py-1 rounded-md border border-surface-container">
                      {selectedStudent.pin}
                    </span>
                    <span className="text-[11px] text-outline">
                      (Ardaygu wuxuu ku galayaa lambarkiisa iyo PIN-kan)
                    </span>
                  </div>
                )}
              </div>

              {/* Halaqah & Shift Management Box */}
              <div className="p-3.5 bg-surface-container-low rounded-xl border border-surface-container flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-on-surface flex items-center gap-1.5">
                    <MaterialIcon name="groups" className="text-secondary text-sm" />
                    <span>Xalqadda & Shift-ka:</span>
                  </span>
                  {!isEditingHalaqah && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingHalaqah(selectedStudent.halaqahName);
                        setEditingShift(selectedStudent.shift || 'subax');
                        setIsEditingHalaqah(true);
                      }}
                      className="text-xs text-secondary font-bold hover:underline"
                    >
                      Beddel Xalqadda
                    </button>
                  )}
                </div>

                {isEditingHalaqah ? (
                  <div className="space-y-2.5 pt-1">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-bold text-outline">Dooro Xalqad:</label>
                        <button
                          type="button"
                          onClick={() => {
                            setIsCustomEditHalaqah(!isCustomEditHalaqah);
                            if (!isCustomEditHalaqah) setCustomEditHalaqah('');
                          }}
                          className="text-[11px] text-primary font-bold hover:underline"
                        >
                          {isCustomEditHalaqah ? '← Dooro xalqadaha jira' : '+ Samee Xalqad Cusub'}
                        </button>
                      </div>

                      {isCustomEditHalaqah ? (
                        <input
                          type="text"
                          value={customEditHalaqah}
                          onChange={(e) => setCustomEditHalaqah(e.target.value)}
                          placeholder="Qor magaca xalqadda cusub..."
                          className="w-full px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-surface-container text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      ) : (
                        <select
                          value={editingHalaqah}
                          onChange={(e) => setEditingHalaqah(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-surface-container text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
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
                      <label className="text-[11px] font-bold text-outline block mb-1">Shift-ka:</label>
                      <select
                        value={editingShift}
                        onChange={(e) => setEditingShift(e.target.value as ShiftType)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-surface-container text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="subax">Aroor (6:00 AM - 9:00 AM)</option>
                        <option value="casar">Casar (4:00 PM - 6:00 PM)</option>
                        <option value="habeen">Habeen (8:30 PM - 10:00 PM)</option>
                        <option value="gaar">Gaar (1-on-1)</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleSaveHalaqah(selectedStudent.id)}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
                      >
                        Keydi Xalqadda
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingHalaqah(false);
                          setIsCustomEditHalaqah(false);
                          setCustomEditHalaqah('');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-medium"
                      >
                        Ka noqo
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1 bg-surface-container-lowest p-2 rounded-lg border border-surface-container">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-outline">Xalqadda:</span>
                      <span className="font-bold text-primary">{selectedStudent.halaqahName}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-outline">Shift-ka:</span>
                      <span className="font-semibold capitalize text-on-surface">
                        {selectedStudent.shift === 'subax'
                          ? 'Aroor (6:00 AM - 9:00 AM)'
                          : selectedStudent.shift === 'casar'
                          ? 'Casar (4:00 PM - 6:00 PM)'
                          : selectedStudent.shift}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-between py-1.5 border-b border-surface-container">
                <span className="text-outline">Heerka Xifdiga:</span>
                <span className="font-bold text-primary">{selectedStudent.currentJuz} / 30 Juz</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-surface-container">
                <span className="text-outline">Diiwaangelinta:</span>
                <span>{selectedStudent.enrolledAt}</span>
              </div>

              <div className="pt-3 border-t border-surface-container">
                <button
                  type="button"
                  onClick={() => handleDeleteStudent(selectedStudent.id, selectedStudent.fullName)}
                  className="w-full py-2.5 rounded-xl bg-error/10 hover:bg-error/20 text-error font-bold text-xs flex items-center justify-center gap-2 border border-error/30 transition"
                >
                  <MaterialIcon name="delete_forever" className="text-base" />
                  <span>Tirtir Ardaygan Machadka (Delete)</span>
                </button>
              </div>
            </div>

            <button
              onClick={() => setSelectedStudent(null)}
              className="mt-2 w-full py-2 bg-surface-container text-on-surface hover:bg-surface-container-high font-bold rounded-xl text-xs transition"
            >
              Xir Daaqadda
            </button>
          </div>
        </div>
      )}

      {/* "Ku Dar Arday Cusub" Manual Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl border border-surface-container animate-modal-in">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <MaterialIcon name="person_add" className="text-primary text-2xl" />
                <h3 className="font-bold text-primary text-base">Ku Dar Arday Cusub (Gacanta)</h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="text-outline hover:text-primary">
                <MaterialIcon name="close" className="text-xl" />
              </button>
            </div>

            {addError && (
              <div className="mt-4 p-3 rounded-lg bg-error-container/60 text-on-error-container text-xs">
                {addError}
              </div>
            )}

            <form onSubmit={handleAddStudent} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="font-bold text-on-surface block mb-1">Magaca oo Saddexan *</label>
                <input
                  type="text"
                  required
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  placeholder="Tusaale: Maxamed Cali Cilmi"
                  className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-on-surface block mb-1">Lambarka Taleefanka *</label>
                <div className="flex gap-2">
                  <select
                    value={newCountryCode}
                    onChange={(e) => setNewCountryCode(e.target.value)}
                    className="p-2 bg-surface-container-low border border-surface-container rounded-lg text-xs font-semibold shrink-0 max-w-[120px] sm:max-w-[160px] truncate"
                  >
                    {SUPPORTED_COUNTRY_CODES.map((c) => (
                      <option key={`${c.iso}-${c.code}`} value={c.code}>
                        {c.flag} {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    value={newRawPhone}
                    onChange={(e) => setNewRawPhone(e.target.value)}
                    placeholder="61XXXXXXX ama 63XXXXXXX"
                    className="flex-1 p-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm font-mono focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-on-surface block mb-1">4-Lambar PIN ah *</label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm font-mono tracking-widest font-bold focus:ring-2 focus:ring-primary-container focus:outline-none text-center"
                  />
                </div>

                <div>
                  <label className="font-bold text-on-surface block mb-1">Heerka Xifdiga (Juz)</label>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={newJuz}
                    onChange={(e) => setNewJuz(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface text-sm font-mono font-bold focus:ring-2 focus:ring-primary-container focus:outline-none text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-on-surface block mb-1">Shift-ka</label>
                  <select
                    value={newShift}
                    onChange={(e) => setNewShift(e.target.value as ShiftType)}
                    className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface text-xs focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    <option value="subax">Aroor (6:00 AM - 9:00 AM)</option>
                    <option value="casar">Casar (4:00 PM - 6:00 PM)</option>
                    <option value="habeen">Habeen (8:30 PM - 10:00 PM)</option>
                    <option value="gaar">Gaar (1-on-1)</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-bold text-on-surface">Xalqadda</label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomNewHalaqah(!isCustomNewHalaqah);
                        if (!isCustomNewHalaqah) setCustomNewHalaqah('');
                      }}
                      className="text-[11px] text-primary font-bold hover:underline"
                    >
                      {isCustomNewHalaqah ? '← Dooro liiska' : '+ Samee Xalqad Cusub'}
                    </button>
                  </div>

                  {isCustomNewHalaqah ? (
                    <input
                      type="text"
                      value={customNewHalaqah}
                      onChange={(e) => setCustomNewHalaqah(e.target.value)}
                      placeholder="Qor magaca xalqadda cusub..."
                      className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface text-xs font-semibold focus:ring-2 focus:ring-primary-container focus:outline-none"
                    />
                  ) : (
                    <select
                      value={newHalaqah}
                      onChange={(e) => setNewHalaqah(e.target.value)}
                      className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface text-xs focus:ring-2 focus:ring-primary-container focus:outline-none"
                    >
                      {availableHalaqahs.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-surface-container">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-outline hover:bg-surface-container"
                >
                  Ka noqo
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary-container text-on-primary font-bold hover:bg-primary shadow-xs"
                >
                  Xaqiiji & Ku Dar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
