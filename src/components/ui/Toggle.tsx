/* ==========================================================================
   Toggle Component
   ============================================================================ */

import { forwardRef, useId } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'switch' | 'checkbox' | 'button';
  leftLabel?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: { track: 'w-8 h-5', thumb: 'w-4 h-4', gap: 'gap-2' },
  md: { track: 'w-11 h-6', thumb: 'w-5 h-5', gap: 'gap-3' },
  lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', gap: 'gap-4' },
};

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({
    label,
    description,
    size = 'md',
    variant = 'switch',
    leftLabel = false,
    className,
    id: providedId,
    disabled,
    required,
    ...props
  }, ref) => {
    const generatedId = useId();
    const id = providedId || generatedId;
    const trackSize = sizeClasses[size].track;
    const thumbSize = sizeClasses[size].thumb;
    const gap = sizeClasses[size].gap;

    return (
      <div className={cn('toggle-wrapper flex items-center', className)}>
        <label
          htmlFor={id}
          className={cn(
            'toggle-label flex items-center cursor-pointer',
            size === 'sm' && 'text-sm',
            size === 'lg' && 'text-lg',
            leftLabel && 'flex-row-reverse'
          )}
        >
          <input
            ref={ref}
            id={id}
            type="checkbox"
            className="sr-only"
            disabled={disabled}
            required={required}
            {...props}
          />

          {variant === 'switch' && (
            <motion.div
              className={cn(
                'toggle-track relative rounded-full',
                'bg-glass-bg border border-glass-border',
                'transition-colors duration-200',
                'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
              style={{ width: trackSize.split(' ')[0], height: trackSize.split(' ')[1] }}
              aria-hidden="true"
            >
              <motion.span
                className={cn(
                  'toggle-thumb absolute top-1/2 rounded-full bg-white shadow-lg',
                  'transition-transform duration-200 ease-out'
                )}
                style={{
                  width: thumbSize.split(' ')[0],
                  height: thumbSize.split(' ')[1],
                  transform: props.checked ? 'translateX(calc(100% - 2px))' : 'translateX(0)',
                }}
                animate={{
                  x: props.checked ? 'calc(100% - 2px)' : 0,
                  backgroundColor: props.checked ? 'var(--accent-water)' : 'white',
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{
                  backgroundColor: props.checked ? 'var(--accent-water)' : 'transparent',
                  opacity: props.checked ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          )}

          {variant === 'checkbox' && (
            <motion.div
              className={cn(
                'toggle-checkbox w-6 h-6 rounded-lg border-2 flex items-center justify-center',
                'bg-glass-bg border-glass-border',
                'transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
              aria-hidden="true"
            >
              <motion.svg
                animate={{
                  opacity: props.checked ? 1 : 0,
                  scale: props.checked ? 1 : 0.5,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 12 }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                className="w-4 h-4 text-accent-water"
              >
                <polyline points="20 6 9 17 4 12" />
              </motion.svg>
            </motion.div>
          )}

          {variant === 'button' && (
            <motion.button
              type="button"
              className={cn(
                'toggle-button px-4 py-2 rounded-xl font-medium',
                'transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
              animate={{
                backgroundColor: props.checked ? 'var(--accent-water)' : 'var(--glass-bg)',
                color: props.checked ? 'white' : 'var(--text-primary)',
                borderColor: props.checked ? 'var(--accent-water)' : 'var(--glass-border)',
              }}
              transition={{ duration: 0.15 }}
              aria-pressed={props.checked}
              disabled={disabled}
            >
              {props.checked ? 'On' : 'Off'}
            </motion.button>
          )}

          {(label || description) && (
            <div className="flex flex-col gap-0.5 ml-0">
              {label && <span className="font-medium text-primary glass-text-wrapper">{label}</span>}
              {description && <span className="text-sm text-muted glass-text-wrapper">{description}</span>}
            </div>
          )}
        </label>
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';

/* ==========================================================================
   ToggleGroup (for grouped toggles)
   ============================================================================ */

interface ToggleGroupProps {
  label?: string;
  options: Array<{ value: string; label: string; description?: string }>;
  value: string[];
  onChange: (value: string[]) => void;
  variant?: 'switch' | 'checkbox' | 'button';
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export const ToggleGroup = ({
  label,
  options,
  value,
  onChange,
  variant = 'switch',
  orientation = 'vertical',
  className,
}: ToggleGroupProps) => {
  const handleToggle = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    onChange(newValue);
  };

  return (
    <div className={cn('toggle-group', className)}>
      {label && <span className="label mb-2">{label}</span>}
      
      <div 
        className={cn(
          'flex gap-3',
          orientation === 'horizontal' ? 'flex-wrap' : 'flex-col'
        )}
        role="group"
        aria-label={label}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={value.includes(option.value)}
              onChange={(e) => {
                if (e.target.checked) {
                  onChange([...value, option.value]);
                } else {
                  onChange(value.filter(v => v !== option.value));
                }
              }}
              className="sr-only"
            />
            
            <div className="flex items-center gap-2">
              <span className="font-medium text-primary glass-text-wrapper">{option.label}</span>
              {option.description && (
                <span className="text-sm text-muted glass-text-wrapper">{option.description}</span>
              )}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

/* ==========================================================================
   SegmentedControl (for mutually exclusive options)
   ============================================================================ */

interface SegmentedControlProps {
  label?: string;
  options: Array<{ value: string; label: string; icon?: React.ReactNode }>;
  value: string;
  onChange: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export const SegmentedControl = ({
  label,
  options,
  value,
  onChange,
  size = 'md',
  fullWidth = false,
  className,
}: SegmentedControlProps) => {
  return (
    <div className={cn('segmented-control', fullWidth && 'w-full', className)}>
      {label && <span className="label mb-2">{label}</span>}
      
      <div 
        className="segmented-control-container flex rounded-xl bg-glass-bg border border-glass-border p-1"
        role="radiogroup"
        aria-label={label}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'segmented-button flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-water focus-visible:ring-offset-2',
              value === option.value
                ? 'bg-white text-primary shadow-sm'
                : 'text-muted hover:text-primary',
              option.icon && 'gap-2'
            )}
          >
            {option.icon && <span aria-hidden="true">{option.icon}</span>}
            <span className="font-medium">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};