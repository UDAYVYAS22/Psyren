/* ==========================================================================
   i18n Utilities
   ============================================================================ */

import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { hi, or } from 'date-fns/locale';

/**
 * Get date-fns locale for current language
 */
export function getDateFnsLocale(language: 'en' | 'hi' | 'or') {
  switch (language) {
    case 'hi':
      return hi;
    case 'or':
      return or;
    default:
      return undefined; // Uses default locale
  }
}

/**
 * Format date for display based on language
 */
export function formatDate(
  date: Date | string,
  language: 'en' | 'hi' | 'or',
  options: {
    formatStr?: string;
    includeTime?: boolean;
    relative?: boolean;
  } = {}
): string {
  const { formatStr = 'PPP', includeTime = false, relative = false } = options;
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (relative) {
    return formatDistanceToNow(dateObj, {
      addSuffix: true,
      locale: getDateFnsLocale(language),
    });
  }

  let finalFormat = formatStr;
  if (includeTime) {
    finalFormat = `${formatStr} 'at' p`;
  }

  return format(dateObj, finalFormat, {
    locale: getDateFnsLocale(language),
  });
}

/**
 * Format time for display
 */
export function formatTime(
  time: string,
  language: 'en' | 'hi' | 'or',
  use24Hour = true
): string {
  // time is in HH:MM format
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  if (use24Hour) {
    return format(date, 'HH:mm', { locale: getDateFnsLocale(language) });
  }

  return format(date, 'h:mm a', { locale: getDateFnsLocale(language) });
}

/**
 * Format number for display based on language
 */
export function formatNumber(
  num: number,
  language: 'en' | 'hi' | 'or',
  options: Intl.NumberFormatOptions = {}
): string {
  const locales = {
    en: 'en-US',
    hi: 'hi-IN',
    or: 'or-IN',
  };

  return new Intl.NumberFormat(locales[language], options).format(num);
}

/**
 * Format currency for display
 */
export function formatCurrency(
  amount: number,
  language: 'en' | 'hi' | 'or',
  currency = 'INR'
): string {
  const locales = {
    en: 'en-IN',
    hi: 'hi-IN',
    or: 'or-IN',
  };

  return new Intl.NumberFormat(locales[language], {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount / 100); // Assuming amount is in paise/cents
}

/**
 * Format weight based on unit system
 */
export function formatWeight(
  weightKg: number,
  unitSystem: 'metric' | 'imperial',
  language: 'en' | 'hi' | 'or'
): string {
  if (unitSystem === 'imperial') {
    const lbs = weightKg * 2.20462;
    return `${formatNumber(Math.round(lbs * 10) / 10, language)} lb`;
  }
  return `${formatNumber(Math.round(weightKg * 10) / 10, language)} kg`;
}

/**
 * Format height based on unit system
 */
export function formatHeight(
  heightCm: number,
  unitSystem: 'metric' | 'imperial',
  language: 'en' | 'hi' | 'or'
): string {
  if (unitSystem === 'imperial') {
    const totalInches = heightCm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet}' ${inches}\"`;
  }
  return `${formatNumber(heightCm, language)} cm`;
}

/**
 * Format volume based on unit system
 */
export function formatVolume(
  volumeMl: number,
  unitSystem: 'metric' | 'imperial',
  language: 'en' | 'hi' | 'or'
): string {
  if (unitSystem === 'imperial') {
    const oz = volumeMl / 29.5735;
    if (oz >= 16) {
      return `${formatNumber(Math.round(oz / 16 * 10) / 10, language)} pt`;
    }
    if (oz >= 8) {
      return `${formatNumber(Math.round(oz / 8 * 10) / 10, language)} cup`;
    }
    return `${formatNumber(Math.round(oz * 10) / 10, language)} fl oz`;
  }
  if (volumeMl >= 1000) {
    return `${formatNumber(Math.round(volumeMl / 1000 * 10) / 10, language)} L`;
  }
  return `${formatNumber(volumeMl, language)} ml`;
}

/**
 * Get localized month name
 */
export function getMonthName(
  monthIndex: number, // 0-11
  language: 'en' | 'hi' | 'or',
  format: 'long' | 'short' = 'long'
): string {
  const date = new Date(2024, monthIndex, 1);
  return format(date, format === 'long' ? 'LLLL' : 'LLL', {
    locale: getDateFnsLocale(language),
  });
}

/**
 * Get localized day name
 */
export function getDayName(
  dayIndex: number, // 0-6 (Sunday-Saturday)
  language: 'en' | 'hi' | 'or',
  format: 'long' | 'short' | 'narrow' = 'long'
): string {
  const date = new Date(2024, 0, dayIndex + 7); // First Sunday of 2024 + offset
  return format(date, format === 'long' ? 'EEEE' : format === 'short' ? 'EEE' : 'EEEEEE', {
    locale: getDateFnsLocale(language),
  });
}

/**
 * Pluralize based on count and language
 */
export function pluralize(
  count: number,
  singular: string,
  plural: string,
  language: 'en' | 'hi' | 'or'
): string {
  if (count === 1) return singular;
  return plural;
}

/**
 * Get relative time string (e.g., "2 hours ago")
 */
export function getRelativeTime(
  date: Date | string,
  language: 'en' | 'hi' | 'or'
): string {
  return formatDate(date, language, { relative: true });
}

/**
 * Format duration in minutes to human readable
 */
export function formatDuration(
  minutes: number,
  language: 'en' | 'hi' | 'or'
): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  const locale = getDateFnsLocale(language);
  const hourStr = format(new Date(2024, 0, 1, hours, 0), 'H', { locale });
  const minStr = format(new Date(2024, 0, 1, 0, mins), 'm', { locale });

  if (hours === 0) return `${mins} ${pluralize(mins, 'min', 'mins', language)}`;
  if (mins === 0) return `${hours} ${pluralize(hours, 'hr', 'hrs', language)}`;
  return `${hours} ${pluralize(hours, 'hr', 'hrs', language)} ${mins} ${pluralize(mins, 'min', 'mins', language)}`;
}