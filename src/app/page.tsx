import Link from 'next/link';
import Image from 'next/image';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { IslamicPattern, AmbientGlow } from '@/components/layout/IslamicGeometry';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background flex flex-col justify-between relative overflow-hidden">
      {/* Ambient Islamic Background Lights */}
      <AmbientGlow right="-6rem" top="-6rem" color="bg-secondary-container/15" />
      <AmbientGlow left="-6rem" top="30%" color="bg-primary-container/10" />

      {/* 1. Header / Navigation */}
      <header className="max-w-6xl mx-auto w-full px-6 py-6 flex items-center justify-between border-b border-surface-container relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-md ring-2 ring-secondary-container/60 bg-surface-container-lowest">
            <Image
              src="/logo.jpg"
              alt="Logo Al-Siraaj"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h1 className="font-bold text-lg sm:text-xl text-primary leading-tight font-serif" dir="rtl">
              بَرْنَامَجُ السِّرَاجِ القُرْآنِي
            </h1>
            <p className="text-xs text-secondary font-semibold uppercase tracking-wider">
              Machadka Al-Siraaj • Tahfiidka 1-da Sano
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-xs sm:text-sm transition-all shadow-2xs"
          >
            Gal Akoonka
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-xl bg-primary-container text-on-primary font-bold text-xs sm:text-sm shadow-md hover:bg-primary transition-all flex items-center gap-1.5"
          >
            <MaterialIcon name="how_to_reg" className="text-sm text-secondary-fixed" />
            <span>Isdiiwaangeli</span>
          </Link>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="max-w-5xl mx-auto w-full px-6 py-12 sm:py-16 text-center flex flex-col items-center relative z-10">
        {/* Sacred Bismillah & Spiritual Motto */}
        <div className="flex flex-col items-center gap-2 mb-4">
          <span className="font-serif text-lg sm:text-xl text-primary/80 font-bold" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold text-xs uppercase tracking-widest shadow-xs">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            الهمة حتى القمة — Safarka Xifdiga 1-da Sano
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-primary font-serif tracking-tight leading-tight max-w-4xl">
          Baro oo Xifdi 30-ka Juz ee Qur&apos;aanka Kariimka ah Hal Sano Gudaheed
        </h2>

        <p className="mt-5 text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Machadka <strong>Al-Siraaj</strong> wuxuu kuu diyaariyay nidaam xifdiyeed casri ah oo leh jadwal
          sugan, macallimiin ku xeeldheer qiraa&apos;aatka, xaqiijinta xaadirinta maalinlaha ah, iyo imtixaanno afka ah oo joogto ah.
        </p>

        {/* Hero CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-bold text-sm sm:text-base shadow-xl flex items-center justify-center gap-2 transition active:scale-98 btn-tactile"
          >
            <MaterialIcon name="person_add" className="text-lg text-secondary-fixed" />
            <span>Isdiiwaangeli Hadda (Dufcadda 1446H)</span>
          </Link>

          <Link
            href="/login"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface-container-lowest border border-surface-container hover:bg-surface-container-low text-primary font-bold text-sm sm:text-base shadow-xs flex items-center justify-center gap-2 transition btn-tactile"
          >
            <MaterialIcon name="login" className="text-lg text-secondary" />
            <span>Gal Akoonkaaga (Phone + PIN)</span>
          </Link>
        </div>

        {/* Quick Trust Strip */}
        <div className="mt-12 pt-8 border-t border-surface-container/80 grid grid-cols-2 md:grid-cols-4 gap-6 w-full text-left">
          <div className="p-4 rounded-xl bg-surface-container-lowest/80 border border-surface-container shadow-2xs card-hover">
            <div className="text-2xl font-bold text-primary font-mono">1 Sano</div>
            <div className="text-xs text-on-surface-variant mt-0.5">Xifdiga 30-ka Juz</div>
          </div>
          <div className="p-4 rounded-xl bg-surface-container-lowest/80 border border-surface-container shadow-2xs card-hover">
            <div className="text-2xl font-bold text-primary font-mono">3 Kalfadhi</div>
            <div className="text-xs text-on-surface-variant mt-0.5">Subax, Casar, Habeen</div>
          </div>
          <div className="p-4 rounded-xl bg-surface-container-lowest/80 border border-surface-container shadow-2xs card-hover">
            <div className="text-2xl font-bold text-primary font-mono">100% Online</div>
            <div className="text-xs text-on-surface-variant mt-0.5">Fasallo & Darsi Joogto ah</div>
          </div>
          <div className="p-4 rounded-xl bg-surface-container-lowest/80 border border-surface-container shadow-2xs card-hover">
            <div className="text-2xl font-bold text-primary font-mono">Phone + PIN</div>
            <div className="text-xs text-on-surface-variant mt-0.5">Galitaan Fudud oo Degdeg ah</div>
          </div>
        </div>
      </section>

      {/* 3. Program Features & Method */}
      <section className="bg-surface-container-low/50 py-16 border-y border-surface-container relative animate-fade-up delay-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-label-sm text-xs font-bold text-secondary uppercase tracking-widest">
              Tiirarka Waxbarashada
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-primary font-serif mt-1">
              3-da Tiir ee Machadka Al-Siraaj
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-2">
              Nidaam ku qotoma xifdinta saxda ah, ilaalinta imaanshaha joogtada ah, iyo qiimaynta tayada xifdiga.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1: 30-Juz Progress */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs flex flex-col justify-between card-hover">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center mb-4">
                  <MaterialIcon name="menu_book" className="text-2xl" />
                </div>
                <h4 className="font-bold text-primary text-lg">Xifdiga Qur&apos;aanka (30-Juz Progress)</h4>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Kormeer joogto ah oo ku saabsan horumarka 30-ka Juz, suurad kasta, iyo heerka dhammaystirka
                  si ardaygu u gaaro hadafkiisa hal sano gudaheed isagoo leh xifdi sugan.
                </p>
              </div>
              <span className="text-xs font-bold text-secondary flex items-center gap-1 mt-6">
                30 Juz oo Sugan <MaterialIcon name="verified" className="text-sm" />
              </span>
            </div>

            {/* Feature 2: Attendance Tracking */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs flex flex-col justify-between card-hover">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center mb-4">
                  <MaterialIcon name="how_to_reg" className="text-2xl" />
                </div>
                <h4 className="font-bold text-primary text-lg">Xaadirinta Maalinlaha ah (Attendance)</h4>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Daba-gal toos ah oo lagu sameeyo imaanshaha kalfadhiyada subaxa, casarka, iyo habeenka
                  si loo ilaaliyo joogteynta iyo anshaxa waxbarasho ee arday kasta.
                </p>
              </div>
              <span className="text-xs font-bold text-secondary flex items-center gap-1 mt-6">
                Imaansho La Kormeero <MaterialIcon name="check_circle" className="text-sm" />
              </span>
            </div>

            {/* Feature 3: Oral Exams */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs flex flex-col justify-between card-hover">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center mb-4">
                  <MaterialIcon name="record_voice_over" className="text-2xl" />
                </div>
                <h4 className="font-bold text-primary text-lg">Imtixaannada Afka ah (Oral Exams)</h4>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Qiimayn toos ah oo afka ah oo macallimiintu ku cabbiraan xifdiga (50 dhibcood),
                  tajweedka (30 dhibcood), iyo tartiilka codka (20 dhibcood) oo leh natiijo degdeg ah.
                </p>
              </div>
              <span className="text-xs font-bold text-secondary flex items-center gap-1 mt-6">
                Qiimayn Joogto ah <MaterialIcon name="stars" className="text-sm" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="max-w-6xl mx-auto w-full px-6 py-8 flex flex-col sm:flex-row items-center justify-between text-xs text-on-surface-variant gap-4 relative z-10">
        <div className="flex items-center gap-3 flex-wrap">
          <span>© 1446H Machadka Al-Siraaj ee Tahfiidka Qur&apos;aanka.</span>
          <span className="text-outline">•</span>
          <a
            href="https://wa.me/252638266223"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 font-semibold flex items-center gap-1 text-emerald-800"
          >
            <MaterialIcon name="chat" className="text-sm" />
            WhatsApp: +252 63 8266223
          </a>
          <span className="text-outline">•</span>
          <Link href="/login" className="hover:text-primary underline">
            Galitaanka Akoonka
          </Link>
        </div>
        <p className="font-serif italic text-primary text-sm" dir="rtl">
          الهمة حتى القمة
        </p>
      </footer>
    </main>
  );
}
