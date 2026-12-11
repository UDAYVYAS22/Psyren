/* ==========================================================================
   Number Utilities
   ============================================================================ */

import { LOCALES, type Locale } from './date';

/**
 * Format number for display based on language
 */
export function formatNumber(
  num: number,
  language: Locale = 'en',
  options: Intl.NumberFormatOptions = {}
): string {
  const localeMap: Record<Locale, string> = {
    en: 'en-US',
    hi: 'hi-IN',
    or: 'or-IN',
  };

  return new Intl.NumberFormat(localeMap[language], options).format(num);
}

/**
 * Format integer
 */
export function formatInteger(num: number, language: Locale = 'en'): string {
  return formatNumber(num, language, { maximumFractionDigits: 0 });
}

/**
 * Format decimal with specific precision
 */
export function formatDecimal(num: number, decimals: number, language: Locale = 'en'): string {
  return formatNumber(num, language, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format percentage
 */
export function formatPercentage(num: number, language: Locale = 'en', decimals = 0): string {
  return formatNumber(num / 100, language, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format currency
 */
export function formatCurrency(
  amount: number,
  language: Locale = 'en',
  currency = 'INR',
  options: Intl.NumberFormatOptions = {}
): string {
  const localeMap: Record<Locale, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    or: 'or-IN',
  };

  return new Intl.NumberFormat(localeMap[language], {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  }).format(amount);
}

/**
 * Format compact number (e.g., 1.2K, 3.5M)
 */
export function formatCompact(num: number, language: Locale = 'en'): string {
  return formatNumber(num, language, {
    notation: 'compact',
    compactDisplay: 'short',
  });
}

/**
 * Round to specific decimal places
 */
export function roundTo(num: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

/**
 * Round up to nearest multiple
 */
export function roundUp(num: number, multiple: number): number {
  return Math.ceil(num / multiple) * multiple;
}

/**
 * Round down to nearest multiple
 */
export function roundDown(num: number, multiple: number): number {
  return Math.floor(num / multiple) * multiple;
}

/**
 * Clamp number between min and max
 */
export function clamp(num: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, num));
}

/**
 * Linear interpolation
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/**
 * Map value from one range to another
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return newValue > 0 ? 100 : 0;
  return roundTo(((newValue - oldValue) / oldValue) * 100, 1);
}

/**
 * Get random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Get random float between min and max
 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Check if number is integer
 */
export function isInteger(num: number): boolean {
  return Number.isInteger(num);
}

/**
 * Check if number is finite
 */
export function isFiniteNumber(num: number): boolean {
  return Number.isFinite(num);
}

/**
 * Check if number is NaN
 */
export function isNaNNumber(num: number): boolean {
  return Number.isNaN(num);
}

/**
 * Parse number from string with locale support
 */
export function parseNumber(str: string, language: Locale = 'en'): number | null {
  try {
    // Remove common formatting characters
    const cleaned = str.replace(/[,\s₹$€£¥]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? null : num;
  } catch {
    return null;
  }
}

/**
 * Format number with unit suffix
 */
export function formatWithUnit(
  num: number,
  unit: string,
  language: Locale = 'en'
): string {
  return `${formatNumber(num, language)} ${unit}`;
}

/**
 * Calculate BMI
 */
export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return roundTo(weightKg / (heightM * heightM), 1);
}

/**
 * Calculate BMR (Mifflin-St Jeor)
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'male' | 'female' | 'other'
): number {
  let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === 'male') bmr += 5;
  else if (gender === 'female') bmr -= 161;
  else bmr -= 78; // average
  return Math.round(bmr);
}

/**
 * Calculate TDEE
 */
export function calculateTDEE(
  bmr: number,
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active'
): number {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    'very-active': 1.9,
  };
  return Math.round(bmr * multipliers[activityLevel]);
}

/**
 * Calculate calories for weight goal
 */
export function calculateCalorieTarget(
  tdee: number,
  goal: 'weight-loss' | 'muscle-gain' | 'maintain'
): number {
  switch (goal) {
    case 'weight-loss':
      return Math.round(tdee - 500); // 0.5 kg/week loss
    case 'muscle-gain':
      return Math.round(tdee + 300);
    case 'maintain':
    default:
      return tdee;
  }
}

/**
 * Calculate macro targets
 */
export function calculateMacros(
  calories: number,
  goal: 'weight-loss' | 'muscle-gain' | 'maintain',
  weightKg: number
): { protein: number; carbs: number; fat: number } {
  // Protein: 1.6-2.2g per kg body weight
  const proteinPerKg = goal === 'muscle-gain' ? 2.2 : goal === 'weight-loss' ? 2.0 : 1.6;
  const protein = Math.round(weightKg * proteinPerKg);

  // Fat: 20-30% of calories
  const fatPercent = goal === 'weight-loss' ? 0.25 : goal === 'muscle-gain' ? 0.3 : 0.25;
  const fat = Math.round((calories * fatPercent) / 9);

  // Carbs: remaining calories
  const proteinCalories = protein * 4;
  const fatCalories = fat * 9;
  const carbs = Math.round((calories - proteinCalories - fatCalories) / 4);

  return { protein, carbs, fat: Math.max(0, fat), carbs: Math.max(0, carbs) };
}

/**
 * Calculate water intake recommendation
 */
export function calculateWaterGoal(
  weightKg: number,
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active'
): number {
  // Base: 35ml per kg
  let base = weightKg * 35;

  // Activity adjustment
  const activityMultipliers = {
    sedentary: 1.0,
    light: 1.1,
    moderate: 1.2,
    active: 1.3,
    'very-active': 1.4,
  };

  return Math.round(base * activityMultipliers[activityLevel]);
}

/**
 * Calculate ideal body weight (Devine formula)
 */
export function calculateIdealWeight(heightCm: number, gender: 'male' | 'female'): number {
  const heightInches = heightCm / 2.54;
  const baseWeight = gender === 'male' ? 50 : 45.5;
  const additionalWeight = (heightInches - 60) * 2.3;
  return Math.round(baseWeight + additionalWeight);
}

/**
 * Calculate body fat percentage (US Navy method)
 */
export function calculateBodyFatPercentage(
  gender: 'male' | 'female',
  heightCm: number,
  neckCm: number,
  waistCm: number,
  hipCm?: number
): number {
  if (gender === 'male') {
    const value = 495 / (1.0324 - 0.19077 * Math.log10(waistCm - neckCm) + 0.15456 * Math.log10(heightCm)) - 450;
    return Math.max(0, Math.round(value * 10) / 10);
  } else {
    if (!hipCm) return 0;
    const value = 495 / (1.29579 - 0.35004 * Math.log10(waistCm + hipCm - neckCm) + 0.22100 * Math.log10(heightCm)) - 450;
    return Math.max(0, Math.round(value * 10) / 10);
  }
}

/**
 * Calculate lean body mass
 */
export function calculateLeanBodyMass(weightKg: number, bodyFatPercent: number): number {
  return Math.round(weightKg * (1 - bodyFatPercent / 100) * 10) / 10;
}

/**
 * Calculate calorie burn for exercise
 */
export function calculateExerciseCalories(
  met: number, // Metabolic Equivalent of Task
  weightKg: number,
  durationMinutes: number
): number {
  // MET * weight(kg) * time(hours)
  return Math.round(met * weightKg * (durationMinutes / 60));
}

/**
 * Get MET value for common activities
 */
export const MET_VALUES: Record<string, number> = {
  walking_slow: 2.0,
  walking_moderate: 3.5,
  walking_brisk: 4.3,
  running_5mph: 8.3,
  running_6mph: 9.8,
  running_7mph: 11.0,
  cycling_light: 4.0,
  cycling_moderate: 6.8,
  cycling_vigorous: 10.0,
  swimming_light: 6.0,
  swimming_moderate: 8.0,
  swimming_vigorous: 11.0,
  weight_lifting_light: 3.0,
  weight_lifting_moderate: 4.5,
  weight_lifting_vigorous: 6.0,
  yoga: 2.5,
  hiit: 8.0,
  elliptical: 5.0,
  rowing_moderate: 7.0,
  jumping_rope: 10.0,
  stair_climbing: 9.0,
};