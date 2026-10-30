'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TeacherSidebar } from '@/components/layout/TeacherSidebar';
import { AppHeader } from '@/components/layout/AppHeader';
import { getApplications } from '@/lib/db';

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    try {
      const session = localStorage.getItem('siraaj_admin_session');
      if (session) {
        const parsed = JSON.parse(session);
        if (parsed && parsed.authenticated) {
          setIsAuthorized(true);
          getApplications()
            .then((apps) => {
              setPendingCount(apps.filter((a) => a.status === 'pending').length);
            })
            .catch(() => {});
          return;
        }
      }
    } catch {
      // ignore
    }
    setIsAuthorized(false);
    router.replace('/login');
  }, [router]);

  if (isAuthorized === null || isAuthorized === false) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="w-8 h-8 border-3 border-secondary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-outline font-medium mt-3">Xaqiijinta maamulka...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body-md text-on-surface antialiased">
      {/* Sidebar */}
      <TeacherSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        pendingCount={pendingCount}
      />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex flex-col min-h-screen">
        <AppHeader
          userRole="teacher"
          userName="Macallin Siraaj"
          roleLabel="Macallin / Maamule"
          subLabel="Xalqadaha Al-Siraaj"
          avatarUrl="/logo.jpg"
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
        <main className="w-full pt-16 bg-background flex-1 flex flex-col">
          {children}
        </main>
      </div>
    </div>
  );
}
