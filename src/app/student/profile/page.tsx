'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { CURRENT_USER_STUDENT } from '@/data/mock-data';
import { getCurrentStudent, updateStudentPin } from '@/lib/db';
import { Student, ShiftType } from '@/types';

export default function StudentProfilePage() {
  const [student, setStudent] = useState<Student>(CURRENT_USER_STUDENT);
  const [pin, setPin] = useState(CURRENT_USER_STUDENT.pin);
  const [preferredShift, setPreferredShift] = useState<ShiftType>(CURRENT_USER_STUDENT.shift);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    getCurrentStudent()
      .then((s) => {
        if (s) {
          setStudent(s);
          setPin(s.pin);
          setPreferredShift(s.shift);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length === 4) {
      await updateStudentPin(student.id, pin);
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="px-4 sm:px-8 py-8 flex flex-col gap-6 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="pb-2">
          <h1 className="font-headline-lg text-2xl sm:text-3xl text-primary font-bold font-serif">
            Xogta Akoonka & Profile-ka Ardayga
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
            Faahfaahinta xogtaada shakhsiga ah, halaqada aad ka tirsan tahay, iyo macallinkaaga.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm flex items-center gap-2">
            <MaterialIcon name="check_circle" filled className="text-emerald-600 text-xl" />
            <span>Xogtaada si guul leh ayaa loo cusbooneysiiyay!</span>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-xs border border-surface-container">
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-surface-container">
            <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-secondary-container/50 shadow-md">
              <Image
                src="/logo.jpg"
                alt="Sawirka Ardayga"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="text-center sm:text-left space-y-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="text-xl font-bold text-primary">{student.fullName}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-xs font-bold">
                  Arday Firfircoon
                </span>
              </div>
              <p className="text-xs text-outline font-mono">Taleefanka: {student.phone} · ID: {student.id}</p>
              <p className="text-xs text-on-surface-variant">
                Diiwaangashan: {student.enrolledAt} · {student.halaqahName}
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-outline block mb-1">Magaca oo buuxa</label>
                <input
                  type="text"
                  disabled
                  value={student.fullName}
                  className="w-full p-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm opacity-80 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-primary block mb-1">4-Lambar PIN ah</label>
                <input
                  type="text"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  className="w-full p-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm font-mono tracking-widest font-bold focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-outline block mb-1">Lambarka Taleefanka</label>
                <input
                  type="text"
                  disabled
                  value={student.phone}
                  className="w-full p-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm opacity-80 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-primary block mb-1">Shift-ka Halaqada</label>
                <select
                  value={preferredShift}
                  onChange={(e) => setPreferredShift(e.target.value as ShiftType)}
                  className="w-full p-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm focus:ring-2 focus:ring-primary-container focus:outline-none"
                >
                  <option value="subax">Aroor (6:00 AM - 9:00 AM)</option>
                  <option value="casar">Casar (4:00 PM - 6:00 PM)</option>
                  <option value="habeen">Habeen (8:30 PM - 10:00 PM)</option>
                  <option value="gaar">1-on-1 Gaar ah</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-bold text-xs sm:text-sm hover:bg-primary transition shadow-xs"
              >
                Keydi Isbeddelka
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
