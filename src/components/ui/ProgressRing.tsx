/* ==========================================================================
   ProgressRing Component
   ============================================================================ */

import { forwardRef, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: 'water' | 'calories' | 'workout' | 'success' | string;
  backgroundColor?: string;
  showPercentage?: boolean;
  showLabel?: boolean;
  label?: string;
  animate?: boolean;
  className?: string;
  'aria-label'?: string;
}

const sizeClasses = {
  sm: 64,
  md: 96,
  lg: 128,
  xl: 160,
};

export const ProgressRing = forwardRef<SVGSVGElement, ProgressRingProps>(
  ({
    progress,
    size = 96,
    strokeWidth = 8,
    color = 'water',
    backgroundColor,
    showPercentage = true,
    showLabel = false,
    label,
    animate = true,
    className,
    'aria-label': ariaLabel,
  }, ref) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    const colorMap: Record<string, string> = {
      water: 'var(--accent-water)',
      calories: 'var(--accent-calories)',
      workout: 'var(--accent-workout)',
      success: 'var(--accent-success)',
    };

    const strokeColor = colorMap[color] || color;
    const bgColor = backgroundColor || 'var(--border-primary)';

    // SVG ref for animation
    const circleRef = useRef<SVGCircleElement>(null);

    useEffect(() => {
      if (circleRef.current && animate) {
        circleRef.current.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
        circleRef.current.style.strokeDashoffset = offset.toString();
      }
    }, [progress, offset, animate]);

    const percentage = Math.round(progress);

    return (
      <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
        <svg
          ref={ref}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={ariaLabel || `${label || 'Progress'}: ${percentage}%`}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={bgColor}
            strokeWidth={strokeWidth}
            className="progress-ring-bg"
          />
          
          {/* Progress circle */}
          <motion.circle
            ref={circleRef}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={animate ? circumference : offset}
            style={{ transformOrigin: 'center', transform: 'rotate(-90deg)' }}
            className="progress-ring-fill"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {showPercentage && (
            <span className="glass-text-wrapper font-mono text-lg font-bold text-primary">
              {percentage}%
            </span>
          )}
          {showLabel && label && !showPercentage && (
            <span className="glass-text-wrapper text-sm font-medium text-primary text-center px-2">
              {label}
            </span>
          )}
        </div>

        {/* Accessible text for screen readers */}
        <span className="sr-only" aria-live="polite">
          {label || 'Progress'}: {percentage} percent
        </span>
      </div>
    );
  }
);

ProgressRing.displayName = 'ProgressRing';

/* ==========================================================================
   ProgressRing Variants
   ============================================================================ */

interface MiniProgressRingProps {
  progress: number;
  color?: 'water' | 'calories' | 'workout' | 'success';
  size?: number;
  className?: string;
}

export const MiniProgressRing = ({
  progress,
  color = 'water',
  size = 40,
  className,
}: MiniProgressRingProps) => {
  return (
    <ProgressRing
      progress={progress}
      size={size}
      strokeWidth={4}
      color={color}
      showPercentage={false}
      className={className}
      aria-label={`${Math.round(progress)}% complete`}
    />
  );
};

/* ==========================================================================
   Segmented Progress Ring (for multiple metrics)
   ============================================================================ */

interface SegmentedProgressRingProps {
  segments: Array<{
    progress: number;
    color: 'water' | 'calories' | 'workout' | 'success';
    label?: string;
  }>;
  size?: number;
  strokeWidth?: number;
  gap?: number;
  className?: string;
}

const colorMap: Record<string, string> = {
  water: 'var(--accent-water)',
  calories: 'var(--accent-calories)',
  workout: 'var(--accent-workout)',
  success: 'var(--accent-success)',
};

export const SegmentedProgressRing = ({
  segments,
  size = 120,
  strokeWidth = 10,
  gap = 2,
  className,
}: SegmentedProgressRingProps) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const gapRadians = (gap / circumference) * 2 * Math.PI;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Multi-metric progress">
        {segments.map((segment, index) => {
          const segmentProgress = Math.min(Math.max(segment.progress, 0), 100);
          const segmentLength = (segmentProgress / 100) * circumference;
          const previousSegments = segments.slice(0, index);
          const previousLength = previousSegments.reduce(
            (sum, s) => sum + (Math.min(Math.max(s.progress, 0), 100) / 100) * circumference,
            0
          );
          const previousGaps = index * gap;
          const strokeDashoffset = circumference - (previousLength + previousGaps + segmentLength);
          
          return (
            <circle
              key={index}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={colorMap[segment.color]}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={`${segmentLength} ${circumference - segmentLength - gap}`}
              strokeDashoffset={strokeDashoffset}
              style={{
                transformOrigin: 'center',
                transform: 'rotate(-90deg)',
                transition: 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className="progress-ring-segment"
            />
          );
        })}
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-xs">
            {segments.map((segment, index) => (
              <span
                key={index}
                className="flex items-center gap-1"
                style={{ color: colorMap[segment.color] }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colorMap[segment.color] }} />
                {segment.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   Linear Progress Bar (alternative)
   ============================================================================ */

interface LinearProgressProps {
  progress: number;
  height?: number;
  color?: 'water' | 'calories' | 'workout' | 'success' | string;
  backgroundColor?: string;
  showPercentage?: boolean;
  animate?: boolean;
  className?: string;
  'aria-label'?: string;
}

export const LinearProgress = ({
  progress,
  height = 8,
  color = 'water',
  backgroundColor,
  showPercentage = false,
  animate = true,
  className,
  'aria-label': ariaLabel,
}: LinearProgressProps) => {
  const colorMap: Record<string, string> = {
    water: 'var(--accent-water)',
    calories: 'var(--accent-calories)',
    workout: 'var(--accent-workout)',
    success: 'var(--accent-success)',
  };

  const strokeColor = colorMap[color] || color;
  const bgColor = backgroundColor || 'var(--border-primary)';
  const percentage = Math.round(Math.min(Math.max(progress, 0), 100));

  return (
    <div className={cn('w-full', className)} role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} aria-label={ariaLabel}>
      <div className="relative h-full rounded-full overflow-hidden" style={{ height, backgroundColor: bgColor }}>
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: strokeColor, borderRadius: 'inherit' }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: animate ? 1.2 : 0, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>
      {showPercentage && (
        <div className="text-right text-sm font-mono text-muted mt-1">
          {percentage}%
        </div>
      )}
    </div>
  );
};