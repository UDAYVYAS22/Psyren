/* ==========================================================================
   Divider Component
   ============================================================================ */

import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted' | 'gradient';
  thickness?: 'thin' | 'medium' | 'thick';
  label?: string;
  labelPosition?: 'left' | 'center' | 'right';
  className?: string;
}

const thicknessClasses = {
  thin: 'border-t',
  medium: 'border-t-2',
  thick: 'border-t-4',
};

const verticalThicknessClasses = {
  thin: 'border-l',
  medium: 'border-l-2',
  thick: 'border-l-4',
};

const variantClasses = {
  solid: '',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
  gradient: 'bg-gradient-to-r from-transparent via-accent-water/50 to-transparent',
};

export const Divider = forwardRef<HTMLHRElement, DividerProps>(
  ({
    orientation = 'horizontal',
    variant = 'solid',
    thickness = 'medium',
    label,
    labelPosition = 'center',
    className,
    ...props
  }, ref) => {
    const isHorizontal = orientation === 'horizontal';
    const thicknessClass = isHorizontal ? thicknessClasses[thickness] : verticalThicknessClasses[thickness];
    const variantClass = variantClasses[variant];

    if (label) {
      return (
        <div
          ref={ref}
          className={cn(
            'divider-with-label flex items-center gap-4',
            isHorizontal ? 'w-full' : 'h-full',
            className
          )}
          role="separator"
          aria-orientation={orientation}
          {...props}
        >
          <div
            className={cn(
              'flex-1',
              thicknessClass,
              variantClass,
              'border-glass-border'
            )}
          />
          <span className={cn(
            'divider-label text-sm font-medium text-muted glass-text-wrapper whitespace-nowrap px-3',
            'flex-shrink-0'
          )}>
            {label}
          </span>
          <div
            className={cn(
              'flex-1',
              thicknessClass,
              variantClass,
              'border-glass-border'
            )}
          />
        </div>
      );
    }

    return (
      <hr
        ref={ref}
        className={cn(
          'divider',
          thicknessClass,
          variantClass,
          'border-glass-border',
          isHorizontal ? 'w-full' : 'h-full',
          className
        )}
        role="separator"
        aria-orientation={orientation}
        {...props}
      />
    );
  }
);

Divider.displayName = 'Divider';

/* ==========================================================================
   SectionDivider (with label)
   ============================================================================ */

interface SectionDividerProps {
  label: string;
  sublabel?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
  className?: string;
}

export const SectionDivider = ({
  label,
  sublabel,
  orientation = 'horizontal',
  variant = 'solid',
  className,
}: SectionDividerProps) => {
  return (
    <div className={cn('section-divider flex items-center gap-4', className)}>
      <Divider orientation={orientation} variant={variant} />
      <div className="flex flex-col gap-0.5 flex-shrink-0">
        <span className="font-semibold text-primary glass-text-wrapper">{label}</span>
        {sublabel && <span className="text-sm text-muted glass-text-wrapper">{sublabel}</span>}
      </div>
      <Divider orientation={orientation} variant={variant} />
    </div>
  );
};

/* ==========================================================================
   Spacer (vertical space)
   ============================================================================ */

interface SpacerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const spacerSizes = {
  xs: 'h-2',
  sm: 'h-4',
  md: 'h-6',
  lg: 'h-8',
  xl: 'h-12',
  '2xl': 'h-16',
};

export const Spacer = ({ size = 'md', className }: SpacerProps) => (
  <div className={cn(spacerSizes[size], className)} aria-hidden="true" />
);

/* ==========================================================================
   SpaceBetween (flex spacer)
   ============================================================================ */

export const SpaceBetween = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn('flex justify-between items-center', className)}>{children}</div>
);

/* ==========================================================================
   VerticalDivider (for vertical lists)
   ============================================================================ */

interface VerticalDividerProps {
  className?: string;
  height?: string;
}

export const VerticalDivider = ({ className, height = '100%' }: VerticalDividerProps) => (
  <Divider
    orientation="vertical"
    className={cn('h-full', height !== '100%' && `h-[${height}]`, className)}
  />
);