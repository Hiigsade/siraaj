'use client';

import React, { useState, useEffect } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { AmbientGlow } from '@/components/layout/IslamicGeometry';
import { getStudents, getAssessments, createAssessment } from '@/lib/db';
import { AssessmentRecord, GradeLevel, Student } from '@/types';

export default function AssessmentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [surahRange, setSurahRange] = useState('');
  const [juzNumber, setJuzNumber] = useState(1);
  const [hifzScore, setHifzScore] = useState<number>(50); // max 50
  const [tajweedScore, setTajweedScore] = useState<number>(30); // max 30
  const [voiceScore, setVoiceScore] = useState<number>(20); // max 20
  const [feedback, setFeedback] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    getStudents().then((stds) => {
      setStudents(stds);
      if (stds.length > 0) setSelectedStudentId(stds[0].id);
    }).catch(() => {});

    getAssessments().then(setAssessments).catch(() => {});
  }, []);

  // Computed total score
  const totalScore = Math.min(100, Math.max(0, (Number(hifzScore) || 0) + (Number(tajweedScore) || 0) + (Number(voiceScore) || 0)));

  // Computed grade
  const computeGrade = (total: number): GradeLevel => {
    if (total >= 90) return 'Mumtaaz';
    if (total >= 80) return 'Jayyid Jiddan';
    if (total >= 70) return 'Jayyid';
    if (total >= 60) return 'Maqbuul';
    return 'Daciif';
  };

  const currentGrade = computeGrade(totalScore);

  const handleRecordAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) {
      setToastMessage('Fadlan marka hore dooro arday.');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    const student = students.find((s) => s.id === selectedStudentId);

    const recordPayload: Omit<AssessmentRecord, 'id'> = {
      studentId: selectedStudentId,
      studentName: student ? student.fullName : 'Arday',
      date: new Date().toISOString().split('T')[0],
      surahRange: surahRange || 'Qur\'aan Akhris',
      juzNumber,
      hifzScore,
      tajweedScore,
      voiceScore,
      totalScore,
      grade: currentGrade,
      examiner: 'Macallin Siraaj',
      feedback,
    };

    const saved = await createAssessment(recordPayload);
    setAssessments([saved, ...assessments]);
    setToastMessage(`Dhibcaha ${student?.fullName || 'ardayga'} si guul leh ayaa loo diiwaangeliyay (${totalScore}/100 - ${currentGrade})!`);
    setTimeout(() => setToastMessage(null), 4000);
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
                Tijaabada Afka · Imtixaanka Xifdiga
              </span>
              <span className="text-outline text-xs">•</span>
              <span className="text-xs text-on-surface-variant font-medium">
                Fadhiga Imtixaanaadka Maanta
              </span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl text-primary tracking-tight flex items-center gap-3 font-bold font-serif">
              <span>Imtixaannada Afka ah & Xifdiga</span>
              <span className="font-headline-md text-secondary text-headline-md opacity-80 hidden sm:inline" dir="rtl">
                اختبار الحفظ الشفهي
              </span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">
              Qiimaynta tooska ah ee ardayda barnaamijka dardargelinta 1-da sano. Diiwaangeli dhibcaha
              tajweedka, codka, iyo xifdiga sugan.
            </p>
          </div>

          {/* Action indicator */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-container-lowest shadow-xs border border-surface-container">
              <div className="w-3 h-3 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#fec24b]" />
              <div>
                <div className="font-label-sm text-[11px] text-outline uppercase tracking-wider">
                  Xalaqada Socota
                </div>
                <div className="font-label-lg text-sm text-on-surface font-semibold">
                  Xalaqadaha Firfircoon • {students.length} Arday
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Cohort Progress Banner */}
        <div className="relative rounded-2xl bg-primary text-on-primary p-6 overflow-hidden shadow-lg border border-secondary-container/20">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <MaterialIcon name="auto_awesome" className="text-secondary-fixed text-lg" />
                <span className="font-label-sm text-xs text-secondary-fixed tracking-widest uppercase font-bold">
                  Dawrada Tahfiidka 1-Sano • Sannad-Dugsiyeedka 1446
                </span>
              </div>
              <h2 className="font-headline-md text-xl sm:text-2xl text-on-primary leading-snug font-bold font-serif">
                30-ka Juz ee Barnaamijka Hal Sano
              </h2>
              <p className="font-body-md text-body-md text-surface-variant/90 mt-1 max-w-xl text-sm">
                Celceliska fasalka waa <strong className="text-secondary-fixed-dim font-bold">7.4 Juz</strong>{' '}
                ardaygiiba. Hadafka rubuca hore waa 8.5 Juz oo la dhammaystiro ka hor bisha Ramadaan.
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col justify-center bg-primary-container/80 p-5 rounded-xl shadow-inner border border-primary-fixed-dim/20">
              <div className="flex justify-between items-end mb-2">
                <span className="font-label-md text-xs text-surface-variant font-medium">
                  Heerka Dhameystirka Guud
                </span>
                <span className="font-title-lg text-base text-secondary-fixed font-bold">
                  24.6% <span className="text-xs text-surface-variant font-normal">/ 100%</span>
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-tertiary-container overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-secondary-fixed-dim to-secondary-container shadow-[0_0_12px_rgba(254,194,75,0.4)] transition-all duration-500"
                  style={{ width: '24.6%' }}
                />
              </div>
              <div className="flex justify-between items-center mt-3 text-surface-variant text-xs">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  Juz 1 - Juz 8 Socda
                </span>
                <span>Target: Juz 30 (Khatmo)</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Split: Entry Form (Left) & Assessment Stream (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Oral Assessment Entry Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-xs border border-surface-container">
              <div className="flex items-center justify-between pb-6 mb-6 bg-surface-container-low/40 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 p-6 rounded-t-2xl border-b border-surface-container">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center shadow-xs">
                    <MaterialIcon name="record_voice_over" className="text-2xl" />
                  </div>
                  <div>
                    <h2 className="font-title-lg text-title-lg text-primary font-bold">
                      Diiwaangeli Natiijada Imtixaanka Afka ah
                    </h2>
                    <p className="font-body-sm text-xs text-on-surface-variant">
                      Qiimayn toos ah · Xisaabinta dhibcaha dhabta ah ee fadhiga
                    </p>
                  </div>
                </div>
                <span className="font-label-sm text-xs px-3 py-1 rounded-full bg-surface-container-high text-primary font-semibold flex items-center gap-1.5">
                  <MaterialIcon name="mic" className="text-xs text-secondary" />
                  <span>Toos ah</span>
                </span>
              </div>

              <form onSubmit={handleRecordAssessment} className="flex flex-col gap-5">
                {/* Field: Ardayga */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="studentSelect" className="font-label-md text-xs font-bold text-primary flex items-center justify-between">
                    <span>Ardayga La Imtixaanayo</span>
                    <span className="text-outline font-normal">Qasab</span>
                  </label>
                  <div className="relative">
                    <MaterialIcon
                      name="person_search"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none"
                    />
                    <select
                      id="studentSelect"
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

                {/* Field: Surah Range & Juz */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="font-label-md text-xs font-bold text-primary">
                      Qaybta la Imtixaanay (Suuradda & Aayadaha)
                    </label>
                    <input
                      type="text"
                      required
                      value={surahRange}
                      onChange={(e) => setSurahRange(e.target.value)}
                      placeholder="Tusaale: Al-Maa'idah (1-50)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-xs font-bold text-primary">
                      Juz Number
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
                    Dhibcaha Qiimaynta (Rubric)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Hifz (50) */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Xifdiga (Hifz)</span>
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

                    {/* Voice & Fluency (20) */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Codka & Tartil</span>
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
                    Faallada & Dardaaranka Macallinka
                  </label>
                  <textarea
                    rows={3}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Qor faahfaahinta akhriska ardayga..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-xl bg-primary-container text-on-primary font-bold text-sm shadow-md hover:bg-primary active:scale-98 transition flex items-center justify-center gap-2"
                >
                  <MaterialIcon name="save" className="text-lg text-secondary-fixed" />
                  <span>Diiwaangeli Natiijada Imtixaanka</span>
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: Recent Assessment Log Stream */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-xs border border-surface-container">
              <div className="flex items-center justify-between pb-4 border-b border-surface-container">
                <div className="flex items-center gap-2">
                  <MaterialIcon name="history" className="text-secondary text-xl" />
                  <h3 className="font-bold text-primary text-base">Natiijooyinkii Ugu Dambeeyay</h3>
                </div>
                <span className="text-xs text-outline font-semibold">{assessments.length} diiwaan</span>
              </div>

              <div className="flex flex-col gap-3.5 mt-4 divide-y divide-surface-container">
                {assessments.length === 0 ? (
                  <div className="py-8 text-center text-outline">
                    <MaterialIcon name="grade" className="text-3xl block mb-1 text-outline/40 mx-auto" />
                    <p className="text-xs font-semibold text-on-surface">Weli ma jiraan imtixaanno la diiwaangeliyay</p>
                  </div>
                ) : (
                  assessments.map((asm) => (
                    <div key={asm.id} className="pt-3.5 first:pt-0 flex flex-col gap-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-on-surface text-sm">{asm.studentName}</h4>
                          <p className="text-xs text-outline">{asm.surahRange}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-primary text-sm">{asm.totalScore}</span>
                          <span className="text-xs text-outline">/100</span>
                          <div className="text-[11px] font-bold text-secondary">{asm.grade}</div>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-lg bg-surface-container-low text-xs text-on-surface-variant italic">
                        &quot;{asm.feedback}&quot;
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-outline pt-0.5">
                        <span>Imtixaan: {asm.examiner}</span>
                        <span>{asm.date}</span>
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
