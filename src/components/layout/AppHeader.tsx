'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MaterialIcon } from '../ui/MaterialIcon';

interface AppHeaderProps {
  userRole?: 'student' | 'teacher';
  userName?: string;
  roleLabel?: string;
  subLabel?: string;
  avatarUrl?: string;
  onMobileMenuToggle?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  userRole = 'teacher',
  userName = 'Macallin Siraaj',
  roleLabel = 'Macallin',
  subLabel = 'Al-Siraaj',
  avatarUrl = '/logo.jpg',
  onMobileMenuToggle,
}) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface-container-lowest/95 backdrop-blur-md z-40 shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container">
      <div className="h-16 w-full px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Search */}
        <div className="flex items-center gap-3 flex-1 max-w-lg">
          <button
            type="button"
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
            aria-label="Fur liiska meheradaha"
          >
            <MaterialIcon name="menu" className="text-2xl" />
          </button>

          <div className="relative flex-1 items-center">
            <MaterialIcon
              name="search"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Raadi arday, xalqad ama surah..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container focus:bg-surface-container-lowest transition-all"
            />
          </div>

          <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface shrink-0">
            <MaterialIcon name="wb_twilight" className="text-secondary text-sm" />
            <span>Dawrada Tahfiidka 1-Sano</span>
          </span>
        </div>

        {/* Right: Quick Links, Notifications, User Avatar */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Quick Role Switcher Pill for Demo */}
          <div className="hidden sm:flex items-center bg-surface-container-low p-1 rounded-xl text-xs font-semibold">
            <Link
              href="/student/dashboard"
              className={`px-2.5 py-1 rounded-lg transition-all ${
                userRole === 'student'
                  ? 'bg-primary-container text-on-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Bogga Ardayga
            </Link>
            <Link
              href="/teacher/dashboard"
              className={`px-2.5 py-1 rounded-lg transition-all ${
                userRole === 'teacher'
                  ? 'bg-secondary-container text-on-secondary-fixed shadow-xs font-bold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Maamulka
            </Link>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              aria-label="Ogeysiisyada"
              className="relative p-2 rounded-xl hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <MaterialIcon name="notifications" className="text-xl" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_6px_#fec24b]"></span>
            </button>

            {/* Notification Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest rounded-xl shadow-xl border border-surface-container p-4 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                  <span className="font-title-md text-title-md text-on-surface">Ogeysiisyada</span>
                  <span className="font-label-sm text-label-sm text-secondary">3 cusub</span>
                </div>
                <div className="flex flex-col gap-2.5 mt-3 text-body-sm">
                  <div className="p-2.5 rounded-lg bg-surface-container-low flex items-start gap-2.5">
                    <MaterialIcon name="verified" className="text-secondary text-lg shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-on-surface">Codsiyo cusub ayaa yimid</p>
                      <p className="text-xs text-on-surface-variant">4 arday ayaa codsaday xalqada subaxa.</p>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-surface-container-low flex items-start gap-2.5">
                    <MaterialIcon name="event" className="text-primary-container text-lg shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-on-surface">Kalfadhiga Subaxa</p>
                      <p className="text-xs text-on-surface-variant">Xalaqadda aroorta waxay soconaysaa 6:00 AM - 9:00 AM.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-8 w-px bg-surface-container hidden sm:block"></div>

          {/* Profile pill */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="font-title-md text-title-md text-on-surface leading-tight">{userName}</p>
              <div className="flex items-center justify-end gap-1.5 mt-0.5">
                <span className="px-2 py-0.2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm uppercase font-semibold">
                  {roleLabel}
                </span>
                <span className="font-label-sm text-label-sm text-outline">{subLabel}</span>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarUrl}
              alt="Sawirka Profile-ka"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-secondary-container/50 bg-surface-container"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
