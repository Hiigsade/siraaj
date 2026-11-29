'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { normalizePhoneNumber, isValidPhone, SUPPORTED_COUNTRY_CODES } from '@/lib/phone';
import { createApplication } from '@/lib/db';
import { ShiftType } from '@/types';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+252');
  const [rawPhone, setRawPhone] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [currentLevel, setCurrentLevel] = useState('5 Juz');
  const [preferredShift, setPreferredShift] = useState<ShiftType>('subax');
  const [learningType, setLearningType] = useState<'group' | 'one-on-one'>('group');
  
  const [errorAlert, setErrorAlert] = useState<string | null>(null);
  const [successModal, setSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const normalizedPhonePreview = normalizePhoneNumber(rawPhone, countryCode);
  const isPhoneValid = isValidPhone(rawPhone, countryCode);

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers, max 4 digits
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorAlert(null);

    if (!fullName.trim() || fullName.trim().split(/\s+/).length < 2) {
      setErrorAlert('Fadlan qor magacaaga oo saddexan (ugu yaraan laba magac).');
      return;
    }

    if (!isPhoneValid) {
      setErrorAlert('Fadlan geli lambar taleefan oo sax ah (tusaale: 61xxxxxxx ama 63xxxxxxx).');
      return;
    }

    if (pin.length !== 4) {
      setErrorAlert('Fadlan geli 4-lambar oo PIN ah oo aad ku geli doonto akoonkaaga.');
      return;
    }

    setIsSubmitting(true);

    try {
      const applicationPayload = {
        fullName: fullName.trim(),
        phone: normalizedPhonePreview,
        pin,
        status: 'pending' as const,
        currentLevel,
        preferredShift,
        learningType,
        appliedAt: new Date().toLocaleDateString('so-SO'),
      };

      await createApplication(applicationPayload);

      if (typeof window !== 'undefined') {
        localStorage.setItem('siraaj_pending_application', JSON.stringify(applicationPayload));
      }
    } catch {
      // Fallback in private mode
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessModal(true);
    }, 500);
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex items-center justify-center p-space-md py-12 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-secondary-container/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none" />

      <main className="w-full max-w-xl relative z-10">
        <div className="w-full mx-auto py-space-md">
          {/* Top Emblem & Identity */}
          <div className="flex flex-col items-center text-center mb-space-lg">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-space-sm p-1 rounded-full bg-surface-container-high shadow-md flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/logo.jpg"
                  alt="Al-Siraaj Quranic Program Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-secondary-container text-on-secondary-fixed p-1.5 rounded-full shadow-xs">
                <MaterialIcon name="menu_book" className="text-[16px] block" />
              </div>
            </div>

            <span className="font-headline-md text-headline-md text-primary tracking-wide font-serif" dir="rtl">
              بَرْنَامَجُ السِّرَاجِ القُرْآنِي
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mt-0.5 font-semibold">
              الهمة حتى القمة • Safarka Xifdiga Qur&apos;aanka
            </span>
            <h1 className="font-headline-sm text-headline-sm text-on-surface mt-space-sm font-bold">
              Isdiiwaangelinta Ardayda Cusub
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md mt-1">
              Diiwaangeli magacaaga, lambarka taleefanka, iyo 4-lambar oo PIN ah oo aad ku geli doonto.
            </p>
          </div>

          {/* Simple Notice Card */}
          <div className="bg-surface-container-low rounded-xl p-3.5 sm:p-space-md mb-5 shadow-xs flex items-start gap-3 border border-surface-container">
            <div className="p-2 rounded-lg bg-surface-container text-secondary shrink-0 mt-0.5">
              <MaterialIcon name="info" filled className="text-[20px]" />
            </div>
            <div className="flex-1">
              <p className="font-label-md text-label-md text-on-surface font-semibold mb-0.5">Fudud oo Degdeg ah</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Uma baahnid email ama password adag. Gelitaanka akoonkaagu wuxuu ku xirnaan doonaa oo kaliya
                <strong> Lambarkaaga Taleefanka</strong> iyo <strong>4-ta lambar ee PIN-ka ah</strong>.
              </p>
            </div>
          </div>

          {/* Error alert */}
          {errorAlert && (
            <div className="mb-4 flex items-start gap-3 p-3.5 rounded-lg bg-error-container/60 text-on-error-container transition-all">
              <MaterialIcon name="error" className="text-error text-[20px] shrink-0 mt-0.5" />
              <div className="flex-1 text-sm">{errorAlert}</div>
              <button onClick={() => setErrorAlert(null)} type="button">
                <MaterialIcon name="close" className="text-[18px]" />
              </button>
            </div>
          )}

          {/* Registration Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest rounded-xl p-6 sm:p-space-lg shadow-sm flex flex-col gap-space-md border border-surface-container/60"
          >
            {/* 1. Magaca oo Dhammaystiran */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="fullName"
                className="font-label-md text-label-md text-on-surface flex items-center justify-between font-semibold"
              >
                <span>
                  Magaca oo Saddexan <span className="text-error">*</span>
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">Saddexan ama Afaran</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
                  <MaterialIcon name="person" className="text-[18px]" />
                </div>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Magacaaga oo saddexan (tusaale: Maxamed Cali Nuur)"
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-2.5 pl-10 pr-4 placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all"
                />
              </div>
            </div>

            {/* 2. Phone with Country Code */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="phone"
                className="font-label-md text-label-md text-on-surface flex items-center justify-between font-semibold"
              >
                <span>
                  Lambarka Taleefanka <span className="text-error">*</span>
                </span>
                <span className="font-label-sm text-label-sm text-secondary font-semibold">Akoonka Galitaanka</span>
              </label>

              <div className="flex gap-2">
                {/* Country Code Select */}
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-surface-container-low border border-surface-container text-on-surface font-semibold text-xs sm:text-sm rounded-lg px-2.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-container cursor-pointer shrink-0 max-w-[130px] sm:max-w-[170px] truncate"
                >
                  {SUPPORTED_COUNTRY_CODES.map((item) => (
                    <option key={`${item.iso}-${item.code}`} value={item.code}>
                      {item.flag} {item.name} ({item.code})
                    </option>
                  ))}
                </select>

                {/* Local Phone Input */}
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                    <MaterialIcon name="call" className="text-[18px]" />
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={rawPhone}
                    onChange={(e) => setRawPhone(e.target.value)}
                    placeholder="61XXXXXXX ama 63XXXXXXX"
                    className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-2.5 pl-9 pr-4 placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all font-mono"
                  />
                </div>
              </div>

              {/* Normalized Phone Preview */}
              {rawPhone.trim() && (
                <div className="flex items-center justify-between text-xs px-2 pt-0.5">
                  <span className="text-on-surface-variant flex items-center gap-1">
                    <span>Lambar toosan:</span>
                    <strong className="text-primary font-mono">{normalizedPhonePreview || '-'}</strong>
                  </span>
                  {isPhoneValid ? (
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      <MaterialIcon name="check_circle" className="text-sm" /> Sax
                    </span>
                  ) : (
                    <span className="text-error flex items-center gap-1">
                      <MaterialIcon name="cancel" className="text-sm" /> Hubi lambarka
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* 3. 4-Digit PIN */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="pin"
                className="font-label-md text-label-md text-on-surface flex items-center justify-between font-semibold"
              >
                <span>
                  4-Lambar oo Sir ah (PIN) <span className="text-error">*</span>
                </span>
                <span className="font-label-sm text-label-sm text-secondary font-medium">
                  {pin.length}/4 lambar
                </span>
              </label>

              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
                  <MaterialIcon name="lock" className="text-[18px]" />
                </div>
                <input
                  id="pin"
                  type={showPin ? 'text' : 'password'}
                  required
                  maxLength={4}
                  value={pin}
                  onChange={handlePinChange}
                  placeholder="Tusaale: 1234"
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-lg tracking-widest rounded-lg py-2.5 pl-10 pr-12 focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-on-surface-variant hover:text-on-surface"
                  aria-label="Muuji ama qari PIN-ka"
                >
                  <MaterialIcon
                    name={showPin ? 'visibility_off' : 'visibility'}
                    className="text-[18px]"
                  />
                </button>
              </div>
              <p className="text-xs text-on-surface-variant">
                Xafido 4-tan lambar; waxaad u isticmaali doontaa gelitaanka boggaaga mar kasta.
              </p>
            </div>

            {/* 4. Current Hifz Level */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="currentLevel" className="font-label-md text-label-md text-on-surface font-semibold">
                Heerka Xifdigaaga Hadda <span className="text-error">*</span>
              </label>
              <select
                id="currentLevel"
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value)}
                className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-2.5 px-3.5 focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all cursor-pointer"
              >
                <option value="0 Juz (Bilaaw)">Bilaaw (Quraanka oo dhan hadda bilaabaya)</option>
                <option value="1 ilaa 3 Juz">1 ilaa 3 Juz</option>
                <option value="5 Juz">5 Juz (Al-Faatixa ilaa Al-Maa&apos;idah)</option>
                <option value="10 Juz">10 Juz (Saddex meelood hal meel)</option>
                <option value="15 Juz">15 Juz (Nus Qur&apos;aan)</option>
                <option value="20 Juz+">20 Juz ama ka badan</option>
              </select>
            </div>

            {/* 5. Preferred Shift & Learning Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Waqtiga aad Doorbidayso
                </label>
                <select
                  value={preferredShift}
                  onChange={(e) => setPreferredShift(e.target.value as ShiftType)}
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-2.5 px-3.5 focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all cursor-pointer"
                >
                  <option value="subax">Aroor (6:00 AM - 9:00 AM)</option>
                  <option value="casar">Casar (4:00 PM - 6:00 PM)</option>
                  <option value="habeen">Habeen (8:30 PM - 10:00 PM)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Nooca Halaqada
                </label>
                <select
                  value={learningType}
                  onChange={(e) => setLearningType(e.target.value as any)}
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-2.5 px-3.5 focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all cursor-pointer"
                >
                  <option value="group">Halaqad Kooxeed (Group)</option>
                  <option value="one-on-one">Cashir Gaar ah (1-on-1)</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !isPhoneValid || pin.length !== 4}
              className="mt-4 w-full py-3 px-5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg font-bold tracking-wide shadow-md hover:bg-tertiary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <MaterialIcon name="progress_activity" className="text-[18px] animate-spin" />
              ) : (
                <MaterialIcon name="how_to_reg" className="text-[18px] text-secondary-fixed" />
              )}
              <span>{isSubmitting ? 'Waa la dirayaa...' : 'Gudbi Codsiga Diiwaangelinta'}</span>
            </button>
          </form>

          {/* Footer Back to Login */}
          <div className="mt-6 text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Horay ma u leedahay akoon?{' '}
              <Link href="/login" className="text-secondary font-semibold hover:underline">
                Gal Hadda (Phone + PIN)
              </Link>
            </p>
          </div>
        </div>
      </main>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-primary/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center border border-surface-container animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <MaterialIcon name="check_circle" filled className="text-3xl" />
            </div>
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              Codsigaaga Si Guul leh Ayaa Loo Diray!
            </h2>
            <div className="p-3 my-3 bg-surface-container-low rounded-xl w-full text-xs text-left font-mono">
              <p><strong>Magaca:</strong> {fullName}</p>
              <p><strong>Taleefanka:</strong> {normalizedPhonePreview}</p>
              <p><strong>PIN:</strong> ••••</p>
            </div>
            <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
              Jazaakallahu Khayran! Codsigaaga waxaa loo gudbiyay maamulka Machadka Al-Siraaj.
              Guji badhanka hoose si aad u eegto xaaladda codsigaaga.
            </p>
            <button
              type="button"
              onClick={() => router.push('/pending')}
              className="mt-6 w-full py-2.5 px-4 rounded-xl bg-primary-container text-on-primary font-bold text-sm hover:bg-primary transition-all"
            >
              U gudub Bogga Sugitaanka (Pending Status)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
