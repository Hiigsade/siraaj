'use client';

import React, { useState, useEffect } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { AmbientGlow } from '@/components/layout/IslamicGeometry';
import { getStudents, getRevisions, createRevision } from '@/lib/db';
import { RevisionRecord, GradeLevel, Student } from '@/types';

export default function TeacherRevisionsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [revisions, setRevisions] = useState<RevisionRecord[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [filterStudentId, setFilterStudentId] = useState('all');
  const [surahRange, setSurahRange] = useState('');
  const [juzNumber, setJuzNumber] = useState(1);
  const [hifzScore, setHifzScore] = useState<number>(50); // max 50
  const [tajweedScore, setTajweedScore] = useState<number>(30); // max 30
  const [voiceScore, setVoiceScore] = useState<number>(20); // max 20
  const [feedback, setFeedback] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    getStudents()
      .then((stds) => {
        setStudents(stds);
        if (stds.length > 0) setSelectedStudentId(stds[0].id);
      })
      .catch(() => {});

    getRevisions().then(setRevisions).catch(() => {});
  }, []);

  const totalScore = Math.min(
    100,
    Math.max(0, (Number(hifzScore) || 0) + (Number(tajweedScore) || 0) + (Number(voiceScore) || 0))
  );

  const computeGrade = (total: number): GradeLevel => {
    if (total >= 90) return 'Mumtaaz';
    if (total >= 80) return 'Jayyid Jiddan';
    if (total >= 70) return 'Jayyid';
    if (total >= 60) return 'Maqbuul';
    return 'Daciif';
  };

  const currentGrade = computeGrade(totalScore);

  const filteredRevisions =
    filterStudentId === 'all'
      ? revisions
      : revisions.filter((r) => r.studentId === filterStudentId);

  const avgScore =
    revisions.length > 0
      ? (revisions.reduce((sum, r) => sum + r.totalScore, 0) / revisions.length).toFixed(1)
      : '0.0';

  const handleRecordRevision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) {
      setToastMessage('Fadlan marka hore dooro arday.');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    const safeJuz = Math.min(30, Math.max(1, Number(juzNumber) || 1));
    const student = students.find((s) => s.id === selectedStudentId);

    setIsSaving(true);
    try {
      const recordPayload: Omit<RevisionRecord, 'id'> = {
        studentId: selectedStudentId,
        studentName: student ? student.fullName : 'Arday',
        date: new Date().toISOString().split('T')[0],
        surahRange: surahRange.trim() || `Juz ${safeJuz}`,
        juzNumber: safeJuz,
        hifzScore,
        tajweedScore,
        voiceScore,
        totalScore,
        grade: currentGrade,
        examiner: 'Macallin Siraaj',
        feedback: feedback.trim(),
      };

      const saved = await createRevision(recordPayload);
      setRevisions((prev) => [saved, ...prev]);
      setSurahRange('');
      setFeedback('');
      setToastMessage(
        `Muraajacada ${student?.fullName || 'ardayga'} si guul leh ayaa loo diiwaangeliyay (${totalScore}/100 - ${currentGrade})!`
      );
      setTimeout(() => setToastMessage(null), 4000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col w-full pb-20 relative overflow-hidden">
      <AmbientGlow right="2.5rem" top="-6rem" color="bg-secondary-container/10" />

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
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-xs uppercase tracking-wider font-semibold">
                Muraajacada Afka ah · Xasuusinta Xifdiga
              </span>
              <span className="text-outline text-xs">•</span>
              <span className="text-xs text-on-surface-variant font-medium">
                {revisions.length} Muraajaco oo diiwaangashan
              </span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl text-primary tracking-tight flex items-center gap-3 font-bold font-serif">
              <span>Muraajacada Ardayda</span>
              <span className="font-headline-md text-secondary text-headline-md opacity-80 hidden sm:inline" dir="rtl">
                مراجعة الحفظ
              </span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">
              Diiwaangeli muraajacada maalinlaha ah ee ardayda, qiimee heerka xasuusta, tajweedka, iyo codka.
            </p>
          </div>

          {/* Summary indicator */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-container-lowest shadow-xs border border-surface-container">
              <div className="w-3 h-3 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#fec24b]" />
              <div>
                <div className="font-label-sm text-[11px] text-outline uppercase tracking-wider">
                  Celceliska Muraajacada
                </div>
                <div className="font-label-lg text-sm text-on-surface font-semibold">
                  {avgScore}% • {students.length} Arday
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Split: Entry Form (Left) & Revision History Stream (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Revision Entry Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-xs border border-surface-container">
              <div className="flex items-center justify-between pb-6 mb-6 bg-surface-container-low/40 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 p-6 rounded-t-2xl border-b border-surface-container">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center shadow-xs">
                    <MaterialIcon name="autorenew" className="text-2xl" />
                  </div>
                  <div>
                    <h2 className="font-title-lg text-title-lg text-primary font-bold">
                      Diiwaangeli Natiijada Muraajacada
                    </h2>
                    <p className="font-body-sm text-xs text-on-surface-variant">
                      Qiimayn toos ah · Dhibcaha muraajacada
                    </p>
                  </div>
                </div>
                <span className="font-label-sm text-xs px-3 py-1 rounded-full bg-surface-container-high text-primary font-semibold flex items-center gap-1.5">
                  <MaterialIcon name="history_edu" className="text-xs text-secondary" />
                  <span>Muraajaco</span>
                </span>
              </div>

              <form onSubmit={handleRecordRevision} className="flex flex-col gap-5">
                {/* Field: Ardayga */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="revisionStudentSelect"
                    className="font-label-md text-xs font-bold text-primary flex items-center justify-between"
                  >
                    <span>Ardayga La Muraajacaynayo</span>
                    <span className="text-outline font-normal">Qasab</span>
                  </label>
                  <div className="relative">
                    <MaterialIcon
                      name="person_search"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none"
                    />
                    <select
                      id="revisionStudentSelect"
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-sm focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:outline-none transition-all cursor-pointer"
                    >
                      {students.length === 0 ? (
                        <option value="">Weli wax arday ah ma diiwaangashana</option>
                      ) : (
                        students.map((student) => (
                          <option key={student.id} value={student.id}>
                            {student.fullName} — (Juz {student.currentJuz})
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

                {/* Field: Qaybta la Muraajaceeyay & Juz */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="font-label-md text-xs font-bold text-primary">
                      Qaybta la Muraajaceeyay
                    </label>
                    <input
                      type="text"
                      required
                      value={surahRange}
                      onChange={(e) => setSurahRange(e.target.value)}
                      placeholder="Tusaale: Juz 1 - Juz 3"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-xs font-bold text-primary">
                      Lambarka Juz-ka
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={juzNumber}
                      onChange={(e) => setJuzNumber(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                    />
                  </div>
                </div>

                {/* Grading Rubric Inputs (Hifz 50, Tajweed 30, Voice 20) */}
                <div className="p-4 rounded-xl bg-surface-container-low/70 border border-surface-container flex flex-col gap-4">
                  <span className="font-bold text-xs text-primary uppercase tracking-wider">
                    Dhibcaha Qiimaynta
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Hifz (50) */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Xasuusta / Xifdiga</span>
                        <span className="text-secondary font-bold">{hifzScore} / 50</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={50}
                        value={hifzScore}
                        onChange={(e) => setHifzScore(Number(e.target.value))}
                        className="w-full accent-[#101F50] cursor-pointer"
                      />
                    </div>

                    {/* Tajweed (30) */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Tajweedka</span>
                        <span className="text-secondary font-bold">{tajweedScore} / 30</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={30}
                        value={tajweedScore}
                        onChange={(e) => setTajweedScore(Number(e.target.value))}
                        className="w-full accent-[#101F50] cursor-pointer"
                      />
                    </div>

                    {/* Voice (20) */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Codka</span>
                        <span className="text-secondary font-bold">{voiceScore} / 20</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={20}
                        value={voiceScore}
                        onChange={(e) => setVoiceScore(Number(e.target.value))}
                        className="w-full accent-[#101F50] cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Computed Score & Grade Banner */}
                  <div className="mt-2 pt-3 border-t border-surface-container flex items-center justify-between">
                    <span className="text-xs text-outline font-medium">Wadarta Guud:</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-bold text-primary font-mono">{totalScore} / 100</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          totalScore >= 90
                            ? 'bg-emerald-100 text-emerald-800'
                            : totalScore >= 80
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {currentGrade}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Feedback Notes */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-xs font-bold text-primary">
                    Faallada & Talooyinka Macallinka
                  </label>
                  <textarea
                    rows={3}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Qor wixii talo ah ama meelaha uu ardaygu u baahan yahay inuu ku celiyo..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-3 px-5 rounded-xl bg-primary-container text-on-primary font-bold text-sm shadow-md hover:bg-primary active:scale-98 disabled:opacity-60 transition flex items-center justify-center gap-2"
                >
                  <MaterialIcon name="save" className="text-lg text-secondary-fixed" />
                  <span>{isSaving ? 'Waa la keydinayaa...' : 'Keydi Natiijada Muraajacada'}</span>
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: Recent Revision Log Stream */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-xs border border-surface-container">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-surface-container">
                <div className="flex items-center gap-2">
                  <MaterialIcon name="history" className="text-secondary text-xl" />
                  <h3 className="font-bold text-primary text-base">Taariikhda Muraajacooyinka</h3>
                </div>
                <span className="text-xs text-outline font-semibold">{filteredRevisions.length} diiwaan</span>
              </div>

              {students.length > 0 && (
                <div className="mt-3">
                  <select
                    value={filterStudentId}
                    onChange={(e) => setFilterStudentId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-container-low text-xs font-medium text-on-surface border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary-container cursor-pointer"
                  >
                    <option value="all">Dhammaan Ardayda</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-3.5 mt-4 divide-y divide-surface-container">
                {filteredRevisions.length === 0 ? (
                  <div className="py-8 text-center text-outline">
                    <MaterialIcon name="autorenew" className="text-3xl block mb-1 text-outline/40 mx-auto" />
                    <p className="text-xs font-semibold text-on-surface">
                      Weli wax muraajaco ah lama diiwaangelin
                    </p>
                  </div>
                ) : (
                  filteredRevisions.map((rev) => (
                    <div key={rev.id} className="pt-3.5 first:pt-0 flex flex-col gap-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-on-surface text-sm">{rev.studentName}</h4>
                          <p className="text-xs text-outline">
                            Juz {rev.juzNumber} • {rev.surahRange}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-primary text-sm">{rev.totalScore}</span>
                          <span className="text-xs text-outline">/100</span>
                          <div className="text-[11px] font-bold text-secondary">{rev.grade}</div>
                        </div>
                      </div>

                      {rev.feedback && (
                        <div className="p-2.5 rounded-lg bg-surface-container-low text-xs text-on-surface-variant italic">
                          &quot;{rev.feedback}&quot;
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] text-outline pt-0.5">
                        <span>Macallin: {rev.examiner}</span>
                        <span>{rev.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
