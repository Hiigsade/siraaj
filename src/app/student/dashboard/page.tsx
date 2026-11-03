'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { IslamicPattern, AmbientGlow } from '@/components/layout/IslamicGeometry';
import { CURRENT_USER_STUDENT } from '@/data/mock-data';
import { getCurrentStudent } from '@/lib/db';
import { Student } from '@/types';

export default function StudentDashboardPage() {
  const [student, setStudent] = useState<Student>(CURRENT_USER_STUDENT);

  useEffect(() => {
    getCurrentStudent()
      .then((s) => {
        if (s) setStudent(s);
      })
      .catch(() => {});
  }, []);

  const currentJuz = student.currentJuz;
  const progressPercent = Math.round((currentJuz / 30) * 100);

  return (
    <div className="flex flex-col w-full pb-16">
      {/* 1. Student Hero Greeting Banner with Atmospheric Nocturnal Depth */}
      <div className="px-4 sm:px-8 pt-6 pb-2 animate-fade-up">
        <div className="relative overflow-hidden rounded-2xl bg-primary-container text-on-primary p-6 sm:p-8 shadow-xl border border-surface-container/20">
          {/* Ambient Decorative Blurs */}
          <AmbientGlow right="-4rem" top="-4rem" color="bg-secondary-container/20" />
          <AmbientGlow left="30%" bottom="-5rem" color="bg-primary/40" />

          {/* Decorative Islamic Geometry */}
          <div className="absolute top-0 right-0 p-6 opacity-15 pointer-events-none select-none hidden md:block">
            <IslamicPattern className="w-56 h-56" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  Akoon Firfircoon (La Aqbalay)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container/80 text-secondary-fixed font-label-sm text-label-sm">
                  <MaterialIcon name="verified" className="text-sm" />
                  Dufcadda 1446-1447H
                </span>
              </div>

              <div className="space-y-1">
                <h1 className="font-headline-lg text-2xl sm:text-3xl lg:text-4xl text-on-primary tracking-tight font-bold font-serif">
                  Assalaamu Calaykum, {student.fullName}
                </h1>
                <p className="font-headline-md text-base sm:text-lg text-secondary-fixed-dim italic font-serif" dir="rtl">
                  الهمة حتى القمة — Safarka Xifdiga 1-da Sano
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-1 text-primary-fixed-dim font-body-md text-xs sm:text-sm">
                <div className="flex items-center gap-2 bg-primary/40 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                  <MaterialIcon name="alarm" className="text-secondary-fixed text-base sm:text-lg" />
                  <span>
                    <strong className="text-on-primary">Halaqada {student.shift === 'subax' ? 'Aroorta' : student.shift === 'casar' ? 'Casarka' : 'Habeenka'}:</strong> {student.shift === 'casar' ? '4:00 PM - 6:00 PM' : student.shift === 'habeen' ? '8:30 PM - 10:00 PM' : '6:00 AM - 9:00 AM'}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-primary/40 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                  <MaterialIcon name="person_pin" className="text-secondary-fixed text-base sm:text-lg" />
                  <span>
                    <strong className="text-on-primary">Macallinkaaga:</strong> {student.teacherName}
                  </span>
                </div>
                <a
                  href="https://wa.me/252638266223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-primary/40 hover:bg-emerald-600/40 border border-emerald-500/30 transition px-3 py-1.5 rounded-lg backdrop-blur-xs"
                  title="Kala xiriir WhatsApp Macallinka"
                >
                  <MaterialIcon name="chat" className="text-emerald-400 text-base sm:text-lg" />
                  <span className="font-mono text-white font-semibold">+252 63 8266223</span>
                </a>
              </div>
            </div>

            {/* Quick Action Card inside Hero */}
            <div className="flex lg:flex-col sm:flex-row flex-col gap-3 min-w-[260px]">
              <div className="bg-tertiary-container/90 rounded-xl p-4 flex flex-col gap-3 shadow-lg border border-secondary/20 card-hover">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-label-sm text-label-sm text-secondary-fixed uppercase tracking-wider font-semibold">
                    <MaterialIcon name="school" className="text-sm text-secondary-fixed" />
                    Fasalka Ardayga
                  </span>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-lowest/10 text-on-primary">
                    1446-1447H
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-primary font-bold">
                  {student.halaqahName}
                </p>
                <Link
                  href="/student/grades"
                  className="w-full inline-flex items-center justify-center gap-2 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed px-4 py-2.5 rounded-lg font-label-lg text-label-lg font-bold transition-all shadow-md active:scale-95 btn-tactile"
                >
                  <MaterialIcon name="grade" className="text-lg" />
                  <span>Eeg Natiijooyinka Imtixaanka</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 4 Core Metric Cards Grid */}
      <div className="px-4 sm:px-8 py-6 animate-fade-up delay-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {/* Metric 1: Current Hifz Level */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-xs card-hover flex flex-col justify-between border border-surface-container">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                  Heerka Xifdiga Hadda
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                    {student.currentJuz} Juz
                  </h2>
                  <span className="font-label-md text-label-md text-secondary font-semibold">
                    dhammeystiran
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary-container">
                <MaterialIcon name="menu_book" className="text-2xl" />
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>{student.currentJuz} / 30 Juz ee Qur&apos;aanka</span>
                <span className="font-bold text-on-surface">{progressPercent}% sanadka</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-secondary-container rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(254,194,75,0.6)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="font-body-sm text-body-sm text-outline">
                Bartilmaameedka xiga: Juz {Math.min(30, student.currentJuz + 1)}
              </p>
            </div>
          </div>

          {/* Metric 2: Attendance Rate */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-xs card-hover flex flex-col justify-between border border-surface-container">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                  Heerka Xaadirinta
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                    {student.attendanceRate}%
                  </h2>
                  <span className="font-label-md text-label-md text-emerald-600 font-semibold">
                    Imaansho Sugan
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xs">
                <MaterialIcon name="how_to_reg" className="text-2xl" />
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>Xaadirinta Fasalka</span>
                <span className="font-bold text-emerald-600">Joogto</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${student.attendanceRate}%` }}
                />
              </div>
              <p className="font-body-sm text-body-sm text-outline">
                Imaanshaha joogtada ah ee darsiyada
              </p>
            </div>
          </div>

          {/* Metric 3: Tajweed & Last Assessment */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-xs card-hover flex flex-col justify-between border border-surface-container">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                  Imtixaankii Afka ahaa
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                    {student.tajweedScore > 90 ? '93' : '88'} <span className="text-base text-outline font-normal">/ 100</span>
                  </h2>
                  <span className="font-label-md text-label-md text-secondary font-semibold">
                    Mumtaaz
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                <MaterialIcon name="record_voice_over" className="text-2xl" />
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>Tajweedka: {student.tajweedScore}/100</span>
                <span className="font-bold text-on-surface">Xifdiga: {student.hifzScore}/100</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-secondary-container rounded-full transition-all duration-700 ease-out"
                  style={{ width: '93%' }}
                />
              </div>
              <p className="font-body-sm text-body-sm text-outline">
                Imtixaankii ugu dambeeyay ee afka
              </p>
            </div>
          </div>

          {/* Metric 4: Target Juz Goal */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-xs card-hover flex flex-col justify-between border border-surface-container">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                  Hadafka Khatmada
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                    {student.targetJuz} Juz
                  </h2>
                  <span className="font-label-md text-label-md text-primary font-semibold">
                    Hadafka Guud
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary-container">
                <MaterialIcon name="military_tech" className="text-2xl" />
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>Horumarka: {student.currentJuz} / 30 Juz</span>
                <span className="font-bold text-emerald-600">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="font-body-sm text-body-sm text-outline">
                Khatmada la qorsheeyay: Shacbaan 1447H
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
