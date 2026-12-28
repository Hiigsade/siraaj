'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MaterialIcon } from '../ui/MaterialIcon';

interface TeacherSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  pendingCount?: number;
}

export const TeacherSidebar: React.FC<TeacherSidebarProps> = ({
  isOpen = false,
  onClose,
  pendingCount = 4,
}) => {
  const pathname = usePathname();

  const navItems = [
    { label: 'Guudmarka', path: '/teacher/dashboard', icon: 'grid_view' },
    {
      label: 'Codsiyada Cusub',
      path: '/teacher/dashboard#applications',
      icon: 'person_add',
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { label: 'Ardayda', path: '/teacher/students', icon: 'school' },
    { label: 'Xaadirinta', path: '/teacher/attendance', icon: 'how_to_reg' },
    { label: 'Imtixaannada & Xifdiga', path: '/teacher/assessments', icon: 'menu_book' },
    { label: 'Muraajacada', path: '/teacher/revisions', icon: 'autorenew' },
  ];

  const content = (
    <div className="h-full flex flex-col justify-between py-6">
      <div className="flex flex-col gap-6">
        {/* Brand Header */}
        <div className="px-6 flex items-center justify-between">
          <Link href="/teacher/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-tertiary-container flex items-center justify-center text-secondary-fixed shadow-[0_0_12px_rgba(254,194,75,0.2)]">
              <MaterialIcon name="auto_stories" className="text-2xl" />
            </div>
            <div>
              <h1 className="font-headline-sm text-headline-sm text-on-primary tracking-wide leading-tight font-bold">
                السراج
              </h1>
              <p className="font-label-sm text-label-sm text-secondary-fixed tracking-wider uppercase">
                Machadka Al-Siraaj
              </p>
            </div>
          </Link>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden text-primary-fixed-dim hover:text-on-primary p-1"
              aria-label="Xir menu"
            >
              <MaterialIcon name="close" className="text-2xl" />
            </button>
          )}
        </div>

        {/* Academic Year Banner */}
        <div className="px-6">
          <div className="bg-tertiary-container/70 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_8px_#fec24b]"></span>
              <span className="font-label-md text-label-md text-on-primary">Sannad Qur&apos;aani 1446</span>
            </div>
            <span className="font-label-sm text-label-sm text-secondary-fixed-dim bg-primary/60 px-2 py-0.5 rounded">
              Sanad Dugsiyeed
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1.5 px-4 mt-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path || (item.path.includes('#') && pathname === '/teacher/dashboard');
            return (
              <Link
                key={item.label}
                href={item.path}
                onClick={onClose}
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-fixed font-bold shadow-[0_0_16px_rgba(254,194,75,0.3)]'
                    : 'text-primary-fixed-dim hover:bg-tertiary-container hover:text-on-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MaterialIcon
                    name={item.icon}
                    className={`text-xl ${isActive ? 'text-on-secondary-fixed' : 'group-hover:text-secondary-fixed transition-colors'}`}
                  />
                  <span className="font-label-lg text-label-lg">{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm font-bold shadow-xs ${
                      isActive
                        ? 'bg-primary-container text-secondary-fixed'
                        : 'bg-secondary-container text-on-secondary-fixed'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info & Spiritual Motto */}
      <div className="px-4 flex flex-col gap-3">
        <div className="p-4 rounded-xl bg-tertiary-container/80 flex items-center gap-3">
          <MaterialIcon name="support_agent" className="text-secondary-fixed text-2xl" />
          <div className="leading-tight">
            <p className="font-label-sm text-label-sm text-on-primary font-semibold">Isku-xirka Guud</p>
            <p className="font-body-sm text-body-sm text-on-tertiary-container">Al-Siraaj Desk</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (typeof window !== 'undefined') {
              localStorage.removeItem('siraaj_admin_session');
            }
            window.location.href = '/login';
          }}
          className="w-full py-2 px-3 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-200 text-xs font-bold flex items-center justify-center gap-1.5 transition border border-red-500/20"
        >
          <MaterialIcon name="logout" className="text-sm" />
          <span>Ka Bax Maamulka (Logout)</span>
        </button>
        <div className="px-2 text-center">
          <p className="font-headline-md text-xs text-on-primary-container italic tracking-wide">
            الهمة حتى القمة
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-72 bg-primary-container z-50 flex-col shadow-[0_4px_24px_rgba(0,9,48,0.25)]">
        {content}
      </aside>

      {/* Mobile Offcanvas Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-primary/60 backdrop-blur-xs" onClick={onClose} />
          <aside className="relative w-72 max-w-[85vw] h-full bg-primary-container flex-col shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
