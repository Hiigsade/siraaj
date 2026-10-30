'use client';

import React, { useState, useEffect } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { CURRENT_USER_STUDENT } from '@/data/mock-data';
import { getCurrentStudent, getAssessments } from '@/lib/db';
import { Student, AssessmentRecord } from '@/types';

export default function StudentGradesPage() {
  const [student, setStudent] = useState<Student>(CURRENT_USER_STUDENT);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const current = await getCurrentStudent();
        if (current) {
          setStudent(current);
          const myAssessments = await getAssessments(current.id);
          setAssessments(myAssessments);
        }
      } catch (err) {
        console.warn('Failed loading student grades data:', err);
      }
    })();
  }, []);

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="px-4 sm:px-8 py-8 flex flex-col gap-6 max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-xs uppercase font-bold">
                Natiijooyinka & Heerarka
              </span>
              <span className="text-outline text-xs">•</span>
              <span className="text-xs text-on-surface-variant font-medium">Sannad-Dugsiyeedka 1446H</span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl text-primary font-bold font-serif">
              Dhibcaha Imtixaanaadka & Heerka Xifdiga
            </h1>
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
              Kormeer natiijooyinka imtixaannada afka ah, faallada macallinka, iyo heerkaaga guud.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-xs">
              <div className="text-[11px] text-outline uppercase font-semibold">Celceliska Dhibcaha</div>
              <div className="text-xl font-bold text-primary font-mono">93.0% (Mumtaaz)</div>
            </div>
          </div>
        </div>

        {/* Assessment Log Cards */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-xs border border-surface-container card-hover animate-fade-up delay-150">
          <div className="flex items-center justify-between pb-4 border-b border-surface-container mb-4">
            <h2 className="font-title-lg text-base text-primary font-bold">
              Taariikhda Imtixaanaadka Afka ah (Oral Assessments)
            </h2>
            <span className="text-xs text-outline">{assessments.length} Imtixaan la galay</span>
          </div>

          <div className="space-y-4">
            {assessments.map((asm) => (
              <div
                key={asm.id}
                className="p-5 rounded-xl bg-surface-container-low/70 border border-surface-container flex flex-col md:flex-row md:items-center justify-between gap-4 card-hover"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                      Juz {asm.juzNumber}
                    </span>
                    <h3 className="font-bold text-on-surface text-base">{asm.surahRange}</h3>
                  </div>

                  <p className="text-xs text-on-surface-variant italic">
                    Faallada Macallinka: &quot;{asm.feedback}&quot;
                  </p>

                  <div className="flex items-center gap-4 text-xs text-outline">
                    <span>Imtixaan-qaade: {asm.examiner}</span>
                    <span>Taariikhda: {asm.date}</span>
                  </div>
                </div>

                {/* Score Breakdown pill */}
                <div className="flex items-center gap-4 bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container self-start md:self-center shrink-0">
                  <div className="text-center px-2">
                    <div className="text-[10px] text-outline uppercase">Xifdi</div>
                    <div className="text-sm font-bold text-on-surface font-mono">{asm.hifzScore}/50</div>
                  </div>
                  <div className="h-6 w-px bg-surface-container" />
                  <div className="text-center px-2">
                    <div className="text-[10px] text-outline uppercase">Tajweed</div>
                    <div className="text-sm font-bold text-on-surface font-mono">{asm.tajweedScore}/30</div>
                  </div>
                  <div className="h-6 w-px bg-surface-container" />
                  <div className="text-center px-2">
                    <div className="text-[10px] text-outline uppercase">Cod</div>
                    <div className="text-sm font-bold text-on-surface font-mono">{asm.voiceScore}/20</div>
                  </div>
                  <div className="h-6 w-px bg-surface-container" />
                  <div className="text-center pl-2">
                    <div className="text-base font-bold text-primary font-mono">{asm.totalScore}</div>
                    <div className="text-[11px] font-bold text-secondary">{asm.grade}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
