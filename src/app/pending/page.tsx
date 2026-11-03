'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MaterialIcon } from '@/components/ui/MaterialIcon';

interface PendingAppData {
  fullName?: string;
  phone?: string;
  currentLevel?: string;
  preferredShift?: string;
  learningType?: string;
  appliedAt?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

export default function PendingApprovalPage() {
  const [appData, setAppData] = useState<PendingAppData | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('siraaj_pending_application');
      if (stored) {
        setAppData(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
  }, []);

  const state = appData?.status || 'pending';

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex items-center justify-center p-space-md py-12 relative overflow-hidden">
      {/* Background ambient orbs */}
      <div className="absolute -top-16 -right-16 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />

      <main className="w-full max-w-lg relative z-10">
        <div className="relative bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden p-6 sm:p-space-xl flex flex-col gap-space-lg border border-surface-container/60">
          {/* Dynamic Status Presentation */}
          <div className="flex flex-col items-center text-center gap-space-sm relative">
            <div className="relative">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-secondary-container via-surface-container-lowest to-secondary-fixed shadow-md flex items-center justify-center">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-surface-container-lowest">
                  <Image
                    src="/logo.jpg"
                    alt="Siraaj Logo"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Status Badge Icon */}
              <div
                className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center shadow ${
                  state === 'pending'
                    ? 'bg-secondary-container text-on-secondary-container'
                    : state === 'approved'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-error text-white'
                }`}
              >
                {state === 'pending' && (
                  <MaterialIcon name="hourglass_top" className="text-base animate-spin" style={{ animationDuration: '4s' }} />
                )}
                {state === 'approved' && (
                  <MaterialIcon name="check_circle" filled className="text-lg" />
                )}
                {state === 'rejected' && (
                  <MaterialIcon name="error" filled className="text-lg" />
                )}
              </div>
            </div>

            {/* Status Pill */}
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-label-md text-label-md shadow-xs mt-1 ${
                state === 'pending'
                  ? 'bg-secondary-fixed text-on-secondary-fixed'
                  : state === 'approved'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  state === 'pending'
                    ? 'bg-secondary animate-pulse'
                    : state === 'approved'
                    ? 'bg-emerald-600'
                    : 'bg-red-600'
                }`}
              />
              <span>
                {state === 'pending' && 'Xaaladda: Sugitaanka Oggolaanshaha'}
                {state === 'approved' && 'Xaaladda: Akoonkaaga Waa La Aqbalay'}
                {state === 'rejected' && 'Xaaladda: Dib-u-eegis ayaa loo baahan yahay'}
              </span>
            </div>

            <p className="font-headline-md text-headline-md text-primary mt-1 font-serif" dir="rtl">
              الهمة حتى القمة
            </p>

            <div className="max-w-md mx-auto flex flex-col gap-1">
              <h1 className="font-title-lg text-title-lg text-on-background font-bold">
                {state === 'pending' && 'Akoonkaagu wuxuu sugayaa oggolaanshaha macallinka.'}
                {state === 'approved' && 'Hambalyo! Waxaa laguu oggolaaday inaad bilowdo safarkaaga xifdiga.'}
                {state === 'rejected' && 'Fadlan la xiriir maamulka xalqada si aad u dhammaystirto xogtaada.'}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {state === 'pending' && 'Marka codsigaaga la aqbalo, waxaad toos u heli doontaa boggaaga waxbarashada.'}
                {state === 'approved' && 'Codsigaaga waa la aqbalay waxaana laguu oggolaaday inaad gasho machadka. Riix badhanka hoose si aad u gasho.'}
                {state === 'rejected' && 'Waxaa jira faahfaahin yar oo u baahan xaqiijin ka hor inta aan akoonka la howlgelin.'}
              </p>
            </div>
          </div>

          {/* Approved CTA Card */}
          {state === 'approved' && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <MaterialIcon name="school" className="text-emerald-700 text-2xl" />
                <div>
                  <p className="font-bold text-emerald-900 text-sm">Akoonkaagii waa diyaar!</p>
                  <p className="text-xs text-emerald-700">Waxaad toos u geli kartaa Bogga Ardayga.</p>
                </div>
              </div>
              <Link
                href="/student/dashboard"
                className="w-full sm:w-auto px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-sm text-center shadow-xs transition"
              >
                Gal Bogga Ardayga
              </Link>
            </div>
          )}

          {/* Application Details Summary */}
          <div className="bg-surface-container-low rounded-xl p-space-md sm:p-space-lg flex flex-col gap-space-sm shadow-xs border border-surface-container">
            <div className="flex items-center justify-between pb-2 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <MaterialIcon name="folder_shared" className="text-primary text-xl" />
                <span className="font-title-md text-title-md text-primary font-bold">
                  Macluumaadka Codsigaaga
                </span>
              </div>
              <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                Diiwaangashan
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 font-body-sm text-body-sm pt-1">
              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col">
                <span className="text-on-surface-variant font-label-sm text-label-sm">Magaca Ardayga</span>
                <span className="font-title-md text-title-md text-on-surface font-semibold">{appData?.fullName || 'Arday Cusub'}</span>
              </div>

              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col">
                <span className="text-on-surface-variant font-label-sm text-label-sm">4-Lambar PIN ah</span>
                <span className="font-title-md text-title-md text-on-surface font-mono">•••• (Sir)</span>
              </div>

              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col">
                <span className="text-on-surface-variant font-label-sm text-label-sm">Lambarka Taleefanka</span>
                <span className="font-title-md text-title-md text-on-surface font-mono">{appData?.phone || 'Lama diiwaangelin'}</span>
              </div>

              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col">
                <span className="text-on-surface-variant font-label-sm text-label-sm">Heerka Xifdiga</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <MaterialIcon name="menu_book" className="text-secondary text-base" />
                  <span className="font-title-md text-title-md text-on-surface font-semibold">{appData?.currentLevel || 'Bilaaw'}</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col">
                <span className="text-on-surface-variant font-label-sm text-label-sm">Waqtiga la doortay</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <MaterialIcon name="wb_twilight" className="text-secondary text-base" />
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    {appData?.preferredShift === 'casar' ? 'Waqtiga Casarka (4:00 PM - 6:00 PM)' : appData?.preferredShift === 'habeen' ? 'Waqtiga Habeenka' : 'Waqtiga Aroorta (6:00 AM - 9:00 AM)'}
                  </span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col">
                <span className="text-on-surface-variant font-label-sm text-label-sm">Nooca Halaqada</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <MaterialIcon name="groups" className="text-secondary text-base" />
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    {appData?.learningType === 'one-on-one' ? 'Cashir Gaar ah' : 'Halaqad Kooxeed'}
                  </span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-2.5 rounded-lg flex flex-col sm:col-span-2">
                <span className="text-on-surface-variant font-label-sm text-label-sm">Taariikhda Codsiga</span>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    {appData?.appliedAt || new Date().toLocaleDateString('so-SO')}
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary flex items-center gap-1">
                    <MaterialIcon name="schedule" className="text-sm" /> Sugitaan
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps Guidance */}
          <div className="flex flex-col gap-space-sm bg-surface-container p-space-md rounded-xl">
            <div className="flex items-center gap-2 text-primary font-title-md text-title-md font-bold">
              <MaterialIcon name="route" className="text-lg" />
              <span>Maxaa xiga hadda?</span>
            </div>
            <ul className="text-xs text-on-surface-variant space-y-2 list-disc list-inside">
              <li>Macallinka xalqada ayaa dib u eegaya codsigaaga iyo heerkaaga xifdiga.</li>
              <li>Waxaa lagula soo xiriiri doonaa marka la eego xogtaada.</li>
              <li>Marka la aqbalo, waxaad toos u bilaabi doontaa kalfadhiga fasalkaaga.</li>
            </ul>
          </div>

          {/* Contact Teacher & Back Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <Link
              href="/login"
              className="text-xs text-on-surface-variant hover:text-primary flex items-center gap-1 font-semibold"
            >
              <MaterialIcon name="arrow_back" className="text-sm" />
              <span>Ku noqo Bogga Gelitaanka</span>
            </Link>
            <a
              href="https://wa.me/252638266223?text=Assalaamu%20calaykum%20Macallin%2C%20waxaan%20soo%20diray%20codsi%20cusub%20oo%20waxbarasho."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 transition"
            >
              <MaterialIcon name="chat" className="text-emerald-700 text-base" />
              <span>La Xiriir Macallinka (+252 63 8266223)</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
