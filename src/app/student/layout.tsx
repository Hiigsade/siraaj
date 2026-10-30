'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { StudentSidebar } from '@/components/layout/StudentSidebar';
import { AppHeader } from '@/components/layout/AppHeader';
import { getCurrentStudent } from '@/lib/db';
import { Student } from '@/types';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getCurrentStudent()
      .then((std) => {
        if (!std || !std.id) {
          router.replace('/login');
        } else {
          setCurrentStudent(std);
          setIsLoading(false);
        }
      })
      .catch(() => {
        router.replace('/login');
      });
  }, [router]);

  if (isLoading || !currentStudent) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="w-8 h-8 border-3 border-secondary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-outline font-medium mt-3">Xaqiijinta xogta ardayga...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body-md text-on-surface antialiased">
      {/* Sidebar */}
      <StudentSidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Wrapper */}
      <div className="lg:pl-72 flex flex-col min-h-screen">
        <AppHeader
          userRole="student"
          userName={currentStudent.fullName || 'Arday'}
          roleLabel="Arday"
          subLabel={currentStudent.halaqahName || 'Al-Siraaj'}
          avatarUrl={currentStudent.avatarUrl || '/logo.jpg'}
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
        <main className="w-full pt-16 bg-background flex-1 flex flex-col">
          {children}
        </main>
      </div>
    </div>
  );
}
