/* ==========================================================================
   Date Utilities
   ============================================================================ */

import { format, parseISO, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, addDays, subDays, differenceInDays, differenceInWeeks, differenceInMonths, isSameDay, isToday, isYesterday, isThisWeek, isThisMonth, isBefore, isAfter } from 'date-fns';
import { enUS, hi } from 'date-fns/locale';

// Odia locale may not be available in all date-fns versions
let orLocale: any;
try {
  orLocale = require('date-fns/locale/or').default;
} catch {
  orLocale = null;
}

export type Locale = 'en' | 'hi' | 'or';

const LOCALES: Record<Locale, any> = {
  en: enUS,
  hi,
  or: orLocale || enUS,
};

/**
 * Get date-fns locale for language
 */
export function getLocale(language: Locale) {
  return LOCALES[language] || enUS;
}

/**
 * Format date for display
 */
export function formatDate(
  date: Date | string,
  language: Locale = 'en',
  formatStr = 'PPP'
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr, { locale: getLocale(language) });
}

/**
 * Format date with time
 */
export function formatDateTime(
  date: Date | string,
  language: Locale = 'en',
  formatStr = 'PPp'
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr, { locale: getLocale(language) });
}

/**
 * Format time only
 */
export function formatTime(
  date: Date | string,
  language: Locale = 'en',
  use24Hour = true
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, use24Hour ? 'HH:mm' : 'h:mm a', { locale: getLocale(language) });
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(
  date: Date | string,
  language: Locale = 'en'
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  const t = (key: string) => {
    const translations: Record<string, Record<Locale, string>> = {
      justNow: { en: 'just now', hi: 'अभी', or: 'ଏବେ' },
      minutesAgo: { en: '{{n}} min ago', hi: '{{n}} मिनट पहले', or: '{{n}} ମିନିଟ ପୂର୍ବରୁ' },
      hoursAgo: { en: '{{n}} hrs ago', hi: '{{n}} घंटे पहले', or: '{{n}} ଘଣ୍ଟା ପୂର୍ବରୁ' },
      daysAgo: { en: '{{n}} days ago', hi: '{{n}} दिन पहले', or: '{{n}} ଦିନ ପୂର୍ବରୁ' },
      inMinutes: { en: 'in {{n}} min', hi: '{{n}} मिनट में', or: '{{n}} ମିନିଟରେ' },
      inHours: { en: 'in {{n}} hrs', hi: '{{n}} घंटे में', or: '{{n}} ଘଣ୍ଟାରେ' },
      inDays: { en: 'in {{n}} days', hi: '{{n}} दिन में', or: '{{n}} ଦିନରେ' },
    };
    return translations[key]?.[language] || translations[key]?.en || '';
  };

  if (diffMins < 1) return t('justNow');
  if (diffMins < 60) return t('minutesAgo').replace('{{n}}', diffMins.toString());
  if (diffHours < 24) return t('hoursAgo').replace('{{n}}', diffHours.toString());
  if (diffDays < 7) return t('daysAgo').replace('{{n}}', diffDays.toString());

  return formatDate(dateObj, language);
}

/**
 * Get start of day
 */
export function getStartOfDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return startOfDay(dateObj);
}

/**
 * Get end of day
 */
export function getEndOfDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return endOfDay(dateObj);
}

/**
 * Get start of week (Monday)
 */
export function getStartOfWeek(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return startOfWeek(dateObj, { weekStartsOn: 1 });
}

/**
 * Get end of week (Sunday)
 */
export function getEndOfWeek(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return endOfWeek(dateObj, { weekStartsOn: 1 });
}

/**
 * Get start of month
 */
export function getStartOfMonth(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return startOfMonth(dateObj);
}

/**
 * Get end of month
 */
export function getEndOfMonth(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return endOfMonth(dateObj);
}

/**
 * Add days to date
 */
export function addDaysToDate(date: Date | string, days: number): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return addDays(dateObj, days);
}

/**
 * Subtract days from date
 */
export function subtractDaysFromDate(date: Date | string, days: number): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return subDays(dateObj, days);
}

/**
 * Get difference in days
 */
export function getDaysDifference(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return differenceInDays(d1, d2);
}

/**
 * Get difference in weeks
 */
export function getWeeksDifference(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return differenceInWeeks(d1, d2);
}

/**
 * Get difference in months
 */
export function getMonthsDifference(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return differenceInMonths(d1, d2);
}

/**
 * Check if same day
 */
export function isSameDayCheck(date1: Date | string, date2: Date | string): boolean {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isSameDay(d1, d2);
}

/**
 * Check if today
 */
export function isTodayCheck(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isToday(d);
}

/**
 * Check if yesterday
 */
export function isYesterdayCheck(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isYesterday(d);
}

/**
 * Check if this week
 */
export function isThisWeekCheck(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isThisWeek(d, { weekStartsOn: 1 });
}

/**
 * Check if this month
 */
export function isThisMonthCheck(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isThisMonth(d);
}

/**
 * Check if date is before another
 */
export function isDateBefore(date1: Date | string, date2: Date | string): boolean {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isBefore(d1, d2);
}

/**
 * Check if date is after another
 */
export function isDateAfter(date1: Date | string, date2: Date | string): boolean {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isAfter(d1, d2);
}

/**
 * Get date string in YYYY-MM-DD format
 */
export function getDateString(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy-MM-dd');
}

/**
 * Get week string in YYYY-WW format
 */
export function getWeekString(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy-\'W\'ww');
}

/**
 * Get month string in YYYY-MM format
 */
export function getMonthString(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy-MM');
}

/**
 * Parse date string safely
 */
export function parseDateSafe(dateString: string): Date | null {
  try {
    return parseISO(dateString);
  } catch {
    return null;
  }
}

/**
 * Get array of dates for a week (Monday to Sunday)
 */
export function getWeekDates(date: Date | string): Date[] {
  const start = getStartOfWeek(date);
  const dates: Date[] = [];
  for (let i = 0; i < 7; i++) {
    dates.push(addDays(start, i));
  }
  return dates;
}

/**
 * Get array of dates for a month
 */
export function getMonthDates(date: Date | string): Date[] {
  const start = getStartOfMonth(date);
  const end = getEndOfMonth(date);
  const dates: Date[] = [];
  let current = start;
  while (current <= end) {
    dates.push(current);
    current = addDays(current, 1);
  }
  return dates;
}

/**
 * Get day name
 */
export function getDayName(date: Date | string, language: Locale = 'en', format: 'long' | 'short' = 'long'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, format === 'long' ? 'EEEE' : 'EEE', { locale: getLocale(language) });
}

/**
 * Get month name
 */
export function getMonthName(date: Date | string, language: Locale = 'en', format: 'long' | 'short' = 'long'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, format === 'long' ? 'LLLL' : 'LLL', { locale: getLocale(language) });
}

/**
 * Check if date is weekend
 */
export function isWeekend(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const day = dateObj.getDay();
  return day === 0 || day === 6;
}

/**
 * Get age from birth date
 */
export function getAge(birthDate: Date | string, referenceDate = new Date()): number {
  const birth = typeof birthDate === 'string' ? parseISO(birthDate) : birthDate;
  let age = referenceDate.getFullYear() - birth.getFullYear();
  const monthDiff = referenceDate.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

/**
 * Format duration in minutes to human readable
 */
export function formatDuration(minutes: number, language: Locale = 'en'): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  const translations: Record<string, Record<Locale, { singular: string; plural: string }>> = {
    hour: {
      en: { singular: 'hr', plural: 'hrs' },
      hi: { singular: 'घंटा', plural: 'घंटे' },
      or: { singular: 'ଘଣ୍ଟା', plural: 'ଘଣ୍ଟା' },
    },
    minute: {
      en: { singular: 'min', plural: 'mins' },
      hi: { singular: 'मिनट', plural: 'मिनट' },
      or: { singular: 'ମିନିଟ', plural: 'ମିନିଟ' },
    },
  };

  if (hours === 0) return `${mins} ${mins === 1 ? getMinuteSingular(language) : getMinutePlural(language)}`;
  if (mins === 0) return `${hours} ${hours === 1 ? getHourSingular(language) : getHourPlural(language)}`;
  return `${hours} ${hours === 1 ? getHourSingular(language) : getHourPlural(language)} ${mins} ${mins === 1 ? getMinuteSingular(language) : getMinutePlural(language)}`;
}

function getHourSingular(language: Locale): string {
  const map: Record<Locale, string> = { en: 'hr', hi: 'घंटा', or: 'ଘଣ୍ଟା' };
  return map[language];
}

function getHourPlural(language: Locale): string {
  const map: Record<Locale, string> = { en: 'hrs', hi: 'घंटे', or: 'ଘଣ୍ଟା' };
  return map[language];
}

function getMinuteSingular(language: Locale): string {
  const map: Record<Locale, string> = { en: 'min', hi: 'मिनट', or: 'ମିନିଟ' };
  return map[language];
}

function getMinutePlural(language: Locale): string {
  const map: Record<Locale, string> = { en: 'mins', hi: 'मिनट', or: 'ମିନିଟ' };
  return map[language];
}