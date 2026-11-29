'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { normalizePhoneNumber, isValidPhone, SUPPORTED_COUNTRY_CODES } from '@/lib/phone';
import { getStudents, getApplications, setCurrentStudentId } from '@/lib/db';

export default function LoginPage() {
  const router = useRouter();

  // Unified Login Fields
  const [countryCode, setCountryCode] = useState('+252');
  const [studentRawPhone, setStudentRawPhone] = useState('');
  const [studentPin, setStudentPin] = useState('');
  const [showPin, setShowPin] = useState(false);

  const [rememberMe, setRememberMe] = useState(true);
  const [errorAlert, setErrorAlert] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const normalizedPhone = normalizePhoneNumber(studentRawPhone, countryCode);

  const handleStudentPinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    setStudentPin(val);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorAlert(null);

    if (!studentRawPhone.trim()) {
      setErrorAlert('Fadlan geli lambarka taleefanka.');
      return;
    }
    if (studentPin.length !== 4) {
      setErrorAlert('Fadlan geli 4-ta lambar ee PIN-kaaga sirta ah.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Stealth Admin Check (Server-only endpoint, credentials never exposed to client)
      const serverAuthRes = await fetch('/api/auth/verify-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: studentRawPhone,
          pin: studentPin,
          countryCode: countryCode,
        }),
      });

      const serverAuth = await serverAuthRes.json();

      if (serverAuth.success && (serverAuth.isAdmin || serverAuth.role === 'teacher')) {
        if (typeof window !== 'undefined') {
          localStorage.setItem(
            'siraaj_admin_session',
            JSON.stringify({
              authenticated: true,
              phone: normalizedPhone,
              role: 'teacher',
              timestamp: Date.now(),
            })
          );
        }
        setIsLoading(false);
        router.push(serverAuth.redirectUrl || '/teacher/dashboard');
        return;
      }

      // 2. Student Authentication Logic
      const [allStudents, allApps] = await Promise.all([getStudents(), getApplications()]);

      // Check local storage pending application
      let localPendingPhone: string | null = null;
      try {
        if (typeof window !== 'undefined') {
          const stored = localStorage.getItem('siraaj_pending_application');
          if (stored) {
            const parsed = JSON.parse(stored);
            localPendingPhone = parsed.phone || null;
          }
        }
      } catch {
        // ignore
      }

      // Check if this phone belongs to a pending or under_review application
      const isLocalPending = localPendingPhone === normalizedPhone;
      const matchingApp = allApps.find(
        (a) => a.phone === normalizedPhone && a.pin === studentPin
      );

      if (isLocalPending || (matchingApp && (matchingApp.status === 'pending' || matchingApp.status === 'under_review'))) {
        setIsLoading(false);
        router.push('/pending');
        return;
      }

      // Check if this phone belongs to an active student
      const matchingStudent = allStudents.find(
        (s) => s.phone === normalizedPhone && s.pin === studentPin
      );

      if (matchingStudent) {
        setCurrentStudentId(matchingStudent.id);
        setIsLoading(false);
        if (matchingStudent.status === 'active') {
          router.push('/student/dashboard');
        } else {
          router.push('/pending');
        }
        return;
      }

      setIsLoading(false);
      setErrorAlert('Lambarka ama PIN-ka aad gelisay ma jiro ama waa khalad. Fadlan hubi xogtaada ama is-diiwaangeli.');
    } catch (err) {
      console.error('Login error:', err);
      setIsLoading(false);
      setErrorAlert('Khalad ayaa dhacay intii lagu guda jiray galitaanka.');
    }
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex items-center justify-center p-space-md py-12 relative overflow-hidden">
      {/* Atmospheric Ambient Glow */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-primary-container/10 rounded-full blur-3xl pointer-events-none" />

      <main className="w-full max-w-lg relative z-10">
        <div className="flex flex-col w-full items-center justify-center py-space-sm sm:py-space-md">
          <div className="relative w-full max-w-md flex flex-col items-center">
            {/* Main Authentication Container */}
            <div className="relative w-full bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden px-6 py-8 sm:px-8 sm:py-9 border border-surface-container/60">
              {/* Top Branding: Logo & Sacred Callout */}
              <div className="flex flex-col items-center text-center">
                {/* Logo Emblem */}
                <div className="relative mb-3 flex items-center justify-center p-1 rounded-full bg-surface-container-low shadow-sm">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden">
                    <Image
                      src="/logo.jpg"
                      alt="Siraaj Quranic Program Emblem"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-secondary text-on-secondary w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                    <MaterialIcon name="auto_stories" filled className="text-[16px]" />
                  </div>
                </div>

                {/* Arabic Program Title */}
                <h1 className="font-headline-md text-headline-md text-primary tracking-tight font-serif" dir="rtl">
                  بَرْنَامَجُ السِّرَاجِ القُرْآنِي
                </h1>

                {/* Somali Subtitle & Spiritual Motto */}
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-block w-6 h-[1px] bg-secondary/40"></span>
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
                    الهمة حتى القمة
                  </span>
                  <span className="inline-block w-6 h-[1px] bg-secondary/40"></span>
                </div>
                <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
                  Ku Soo Dhawoow Bogga Gelitaanka Akoonka
                </p>
              </div>

              {/* Dismissible Alert Banner */}
              {errorAlert && (
                <div className="mt-5 flex items-start gap-3 p-3.5 rounded-lg bg-error-container/60 text-on-error-container transition-all duration-300">
                  <MaterialIcon name="error" className="text-error text-[20px] shrink-0 mt-0.5" />
                  <div className="flex-1 font-body-sm text-body-sm text-on-error-container leading-snug">
                    {errorAlert}
                  </div>
                  <button
                    type="button"
                    onClick={() => setErrorAlert(null)}
                    aria-label="Xir digniinta"
                    className="text-on-error-container/70 hover:text-on-error-container p-0.5 transition-colors"
                  >
                    <MaterialIcon name="close" className="text-[18px]" />
                  </button>
                </div>
              )}

              {/* Form */}
              <form className="mt-6 flex flex-col gap-4" onSubmit={handleLogin}>
                {/* Phone Input with Country Code */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="student-phone"
                    className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between"
                  >
                    <span>Lambarka Taleefanka</span>
                    <span className="font-label-sm text-label-sm text-secondary font-medium">
                      Akoonka
                    </span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-surface-container-low border border-surface-container text-on-surface font-semibold text-xs rounded-lg px-2 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-container cursor-pointer shrink-0 max-w-[120px] sm:max-w-[160px] truncate"
                    >
                      {SUPPORTED_COUNTRY_CODES.map((item) => (
                        <option key={`${item.iso}-${item.code}`} value={item.code}>
                          {item.flag} {item.name} ({item.code})
                        </option>
                      ))}
                    </select>
                    <div className="relative flex-1">
                      <MaterialIcon
                        name="call"
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/70 text-[18px] pointer-events-none"
                      />
                      <input
                        id="student-phone"
                        type="tel"
                        required
                        value={studentRawPhone}
                        onChange={(e) => setStudentRawPhone(e.target.value)}
                        placeholder="61XXXXXXX ama 63XXXXXXX"
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary-container transition-all font-mono"
                      />
                    </div>
                  </div>
                  {studentRawPhone.trim() && (
                    <div className="text-[11px] text-outline px-1">
                      Lambar toosan: <strong className="font-mono text-primary">{normalizedPhone}</strong>
                    </div>
                  )}
                </div>

                {/* 4-digit PIN */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="student-pin"
                    className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between"
                  >
                    <span>4-Lambar oo Sir ah (PIN)</span>
                    <span className="font-label-sm text-label-sm text-secondary font-medium">
                      4 digit
                    </span>
                  </label>
                  <div className="relative flex items-center">
                    <MaterialIcon
                      name="lock"
                      className="absolute left-3.5 text-on-surface-variant/70 text-[20px] pointer-events-none"
                    />
                    <input
                      id="student-pin"
                      type={showPin ? 'text' : 'password'}
                      required
                      maxLength={4}
                      value={studentPin}
                      onChange={handleStudentPinChange}
                      placeholder="••••"
                      className="w-full pl-11 pr-11 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-md text-lg tracking-widest placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary-container transition-all font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin(!showPin)}
                      aria-label="Muuji ama qari PIN-ka"
                      className="absolute right-3 text-on-surface-variant/70 hover:text-on-surface p-1 transition-colors flex items-center justify-center"
                    >
                      <MaterialIcon
                        name={showPin ? 'visibility_off' : 'visibility'}
                        className="text-[20px]"
                      />
                    </button>
                  </div>
                </div>

                {/* Utilities Row: Remember me & Forgot PIN */}
                <div className="mt-1 flex items-center justify-between text-body-sm">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      id="remember-me"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-[#101F50]"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">I xasuuso</span>
                  </label>
                  <a
                    href="https://wa.me/252638266223?text=Assalaamu%20calaykum%20Macallin%2C%20waxaan%20illoobay%20PIN-kayga%20gelitaanka%20Al-Siraaj."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label-md text-label-md text-secondary hover:text-on-secondary-container transition-colors underline-offset-4 hover:underline"
                  >
                    Ma ilowday PIN-kaaga?
                  </a>
                </div>

                {/* Primary Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-2 w-full py-3 px-5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg tracking-wide shadow-md hover:bg-tertiary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 relative overflow-hidden group disabled:opacity-70"
                >
                  {isLoading ? (
                    <MaterialIcon name="progress_activity" className="text-[18px] animate-spin" />
                  ) : (
                    <MaterialIcon name="login" className="text-[18px] text-secondary-fixed" />
                  )}
                  <span>{isLoading ? 'Fadlan sug...' : 'Gal Akoonka'}</span>
                  <div className="absolute inset-x-0 bottom-0 h-[2px] bg-secondary-container"></div>
                </button>
              </form>

              {/* Registration Invitation Section */}
              <div className="mt-6 pt-5 bg-surface-container-low/50 -mx-6 -mb-8 px-6 pb-6 text-center rounded-b-xl flex flex-col items-center gap-3">
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Weli ma tihid arday diiwaangashan?
                </p>
                <Link
                  href="/register"
                  className="w-full py-2.5 px-4 rounded-lg bg-surface-container-lowest border border-surface-container-high text-primary hover:bg-surface-container font-label-md text-label-md font-semibold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <MaterialIcon name="person_add" className="text-secondary text-[18px]" />
                  <span>Isdiiwaangeli Hadda</span>
                </Link>

                <div className="flex items-center gap-3 text-xs text-on-surface-variant/80 mt-1">
                  <Link href="/pending" className="hover:text-secondary underline">
                    Hubi Xaaladda Codsiga (Pending Status)
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
