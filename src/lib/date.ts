// ==============================================================================
// Al-Siraaj Somali Gregorian (Milaadi) Date Utilities
// ==============================================================================

export const SOMALI_MONTHS = [
  'Janaayo',
  'Febraayo',
  'Maarso',
  'Abriil',
  'Maajo',
  'Juun',
  'Luuliyo',
  'Ogosto',
  'Sebteembar',
  'Oktoobar',
  'Nofembar',
  'Diseembar',
];

export const SOMALI_DAYS = [
  'Axad',
  'Isniin',
  'Talaado',
  'Arbaco',
  'Khamiis',
  'Jimce',
  'Sabti',
];

/**
 * Formats a Date object into a readable Somali Gregorian date string.
 * Example: "Jimce, 30 Oktoobar 2026 (Maanta)"
 */
export function formatSomaliGregorianDate(date: Date, showTodayTag: boolean = true): string {
  const dayName = SOMALI_DAYS[date.getDay()];
  const dayNumber = date.getDate();
  const monthName = SOMALI_MONTHS[date.getMonth()];
  const year = date.getFullYear();

  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  const tomorrow = new Date();
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow =
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear();

  let tag = '';
  if (showTodayTag) {
    if (isToday) tag = ' (Maanta)';
    else if (isYesterday) tag = ' (Shalay)';
    else if (isTomorrow) tag = ' (Berri)';
  }

  return `${dayName}, ${dayNumber} ${monthName} ${year}${tag}`;
}

/**
 * Returns ISO Date string (YYYY-MM-DD) for database storage.
 */
export function getIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
