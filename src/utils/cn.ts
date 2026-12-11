/* ==========================================================================
   Class Name Utility (clsx + tailwind-merge)
   ============================================================================ */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names with clsx and merges Tailwind CSS classes with tailwind-merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Variant of cn that only applies twMerge (for when you don't need clsx conditional logic)
 */
export function cnMerge(...inputs: ClassValue[]) {
  return twMerge(inputs);
}

/**
 * Helper to conditionally apply classes based on a boolean
 */
export function cx(base: string, conditional: boolean, trueClass: string, falseClass = ''): string {
  return cn(base, conditional ? trueClass : falseClass);
}

/**
 * Helper to apply classes based on a variant
 */
export function variantClasses(
  base: string,
  variants: Record<string, string>,
  variant: string,
  defaultVariant?: string
): string {
  return cn(base, variants[variant] || variants[defaultVariant || '']);
}

/**
 * Responsive class helper
 */
export function responsiveClasses(
  base: string,
  responsive: Record<string, string>
): string {
  return cn(
    base,
    Object.entries(responsive).map(([breakpoint, classes]) => 
      `${breakpoint}:${classes}`
    ).join(' ')
  );
}