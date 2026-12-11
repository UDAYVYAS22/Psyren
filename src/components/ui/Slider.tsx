/* ==========================================================================
   Slider Component
   ============================================================================ */

import { forwardRef, useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';

interface SliderProps {
  label?: string;
  helperText?: string;
  error?: string;
  min?: number;
  max?: number;
  step?: number;
  value: number | number[];
  onChange: (value: number | number[]) => void;
  disabled?: boolean;
  showValue?: boolean;
  showTicks?: boolean;
  tickStep?: number;
  unit?: string;
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  ({
    label,
    helperText,
    error,
    min = 0,
    max = 100,
    step = 1,
    value,
    onChange,
    disabled = false,
    showValue = true,
    showTicks = false,
    tickStep,
    unit,
    orientation = 'horizontal',
    size = 'md',
    className,
    id,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
  }, ref) => {
    const [focusedThumb, setFocusedThumb] = useState<number | null>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const isRange = Array.isArray(value);
    const values = isRange ? value : [value];
    const displayValues = isRange ? value : [value];

    const getPercentage = (val: number) => ((val - min) / (max - min)) * 100;
    const percentages = displayValues.map(getPercentage);

    const trackStyles = orientation === 'horizontal'
      ? { width: '100%', height: size === 'sm' ? 4 : size === 'md' ? 6 : 8 }
      : { width: size === 'sm' ? 4 : size === 'md' ? 6 : 8, height: '100%' };

    const thumbSize = size === 'sm' ? 16 : size === 'md' ? 20 : 24;

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
      const currentValue = values[index];
      let newValue = currentValue;

      const multiplier = e.shiftKey ? 10 : 1;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowUp':
          e.preventDefault();
          newValue = Math.min(max, currentValue + step);
          break;
        case 'ArrowLeft':
        case 'ArrowDown':
          e.preventDefault();
          newValue = Math.max(min, currentValue - step);
          break;
        case 'Home':
          e.preventDefault();
          newValue = min;
          break;
        case 'End':
          e.preventDefault();
          newValue = max;
          break;
        case 'PageUp':
          e.preventDefault();
          newValue = Math.min(max, currentValue + step * 10);
          break;
        case 'PageDown':
          e.preventDefault();
          newValue = Math.max(min, currentValue - step * 10);
          break;
        default:
          return;
      }

      if (newValue !== currentValue) {
        const newValues = [...values];
        newValues[index] = newValue;
        onChange(isRange ? newValues : newValues[0]);
      }
    };

    const handleMouseDown = (index: number, e: React.MouseEvent) => {
      e.preventDefault();
      const handleMouseMove = (e: MouseEvent) => {
        const track = trackRef.current;
        if (!track) return;

        const rect = track.getBoundingClientRect();
        let percentage: number;

        if (orientation === 'horizontal') {
          percentage = (e.clientX - rect.left) / rect.width;
        } else {
          percentage = 1 - (e.clientY - rect.top) / rect.height;
        }

        percentage = Math.max(0, Math.min(1, percentage));
        let newValue = min + percentage * (max - min);
        newValue = Math.round(newValue / step) * step;
        newValue = Math.max(min, Math.min(max, newValue));

        if (newValue !== values[0] && !isRange) {
          onChange(newValue);
        } else if (isRange) {
          const newValues = [...value] as number[];
          newValues[0] = newValue;
          onChange(newValues);
        }
      };

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    };

    const handleThumbMouseDown = (index: number, e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const handleMouseMove = (e: MouseEvent) => {
        const track = trackRef.current;
        if (!track) return;

        const rect = track.getBoundingClientRect();
        let percentage: number;

        if (orientation === 'horizontal') {
          percentage = (e.clientX - rect.left) / rect.width;
        } else {
          percentage = 1 - (e.clientY - rect.top) / rect.height;
        }

        percentage = Math.max(0, Math.min(1, percentage));
        let newValue = min + percentage * (max - min);
        newValue = Math.round(newValue / step) * step;
        newValue = Math.max(min, Math.min(max, newValue));

        const newValues = [...values];
        newValues[index] = newValue;
        onChange(isRange ? newValues : newValues[0]);
      };

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    };

    const tickCount = tickStep ? Math.floor((max - min) / tickStep) : 0;
    const ticks = tickStep ? Array.from({ length: tickCount + 1 }, (_, i) => min + i * tickStep) : [];

    return (
      <div
        ref={ref}
        className={cn('slider-wrapper', 'relative', 'touch-none', className)}
        role="slider"
        aria-orientation={orientation}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={isRange ? undefined : values[0]}
        aria-valuetext={isRange ? `${values[0]} to ${values[1]}` : `${values[0]}${unit ? ` ${unit}` : ''}`}
        aria-disabled={disabled}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
      >
        {label && (
          <label className="label mb-2" htmlFor={id}>
            {label}
          </label>
        )}

        <div className="relative" role="application" aria-label={ariaLabel}>
          {/* Track */}
          <div
            ref={trackRef}
            className={cn(
              'slider-track relative bg-glass-bg rounded-full transition-colors',
              orientation === 'horizontal' ? 'h-1.5 w-full' : 'w-1.5 h-full',
              disabled && 'opacity-50'
            )}
            style={trackStyles}
            onMouseDown={disabled ? undefined : handleMouseDown}
            onTouchStart={(e) => handleMouseDown(0, e as any)}
            role="slider"
            aria-orientation={orientation}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={isRange ? undefined : values[0]}
            tabIndex={disabled ? -1 : 0}
            onKeyDown={(e) => handleKeyDown(0, e as any)}
          >
            {/* Range highlight for range slider */}
            {isRange && (
              <motion.div
                className="absolute bg-accent-water rounded-full"
                style={orientation === 'horizontal'
                  ? {
                      left: `${percentages[0]}%`,
                      right: `${100 - percentages[1]}%`,
                      top: 0,
                      bottom: 0,
                    }
                  : {
                      bottom: `${percentages[0]}%`,
                      top: `${100 - percentages[1]}%`,
                      left: 0,
                      right: 0,
                    }}
                animate={{
                  left: isRange ? `${percentages[0]}%` : 0,
                  right: isRange ? `${100 - percentages[1]}%` : 0,
                }}
                transition={{ duration: 0.1, ease: 'easeOut' }}
              />
            )}

            {/* Ticks */}
            {showTicks && ticks.length > 0 && (
              <div className="absolute inset-0 pointer-events-none">
                {ticks.map((tick, i) => {
                  const percentage = ((tick - min) / (max - min)) * 100;
                  const isActive = values.some(v => v >= tick);
                  return (
                    <div
                      key={i}
                      className={cn(
                        'absolute w-px h-px rounded-full transition-colors',
                        orientation === 'horizontal'
                          ? `left-[${percentage}%] top-1/2 -translate-y-1/2`
                          : `bottom-[${percentage}%] left-1/2 -translate-x-1/2`,
                        isActive ? 'bg-accent-water' : 'bg-glass-border'
                      )}
                    />
                  );
                })}
              </div>
            )}

            {/* Thumbs */}
            {displayValues.map((val, index) => {
              const percentage = ((val - min) / (max - min)) * 100;
              const thumbStyle = orientation === 'horizontal'
                ? { left: `calc(${percentage}% - ${size === 'sm' ? 8 : size === 'md' ? 10 : 12}px)` }
                : { bottom: `calc(${percentage}% - ${size === 'sm' ? 8 : size === 'md' ? 10 : 12}px)` };

              return (
                <button
                  key={index}
                  ref={(el) => (thumbRefs.current[index] = el)}
                  type="button"
                  className={cn(
                    'slider-thumb absolute flex items-center justify-center rounded-full border-4 border-white shadow-lg',
                    'transition-all duration-150',
                    'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-water focus-visible:ring-offset-2',
                    'hover:scale-110 active:scale-95',
                    disabled && 'cursor-not-allowed opacity-70'
                  )}
                  style={{
                    ...thumbStyle,
                    width: thumbSize,
                    height: thumbSize,
                    transform: orientation === 'horizontal' ? 'translateX(-50%)' : 'translateY(50%)',
                    zIndex: 10,
                  }}
                  onMouseDown={(e) => !disabled && handleThumbMouseDown(index, e)}
                  onTouchStart={(e) => handleThumbMouseDown(index, e as any)}
                  onKeyDown={(e) => handleKeyDown(index, e as any)}
                  tabIndex={disabled ? -1 : 0}
                  aria-label={`Value ${index + 1}`}
                  aria-valuemin={min}
                  aria-valuemax={max}
                  aria-valuenow={val}
                  aria-orientation={orientation}
                  disabled={disabled}
                  onFocus={() => {}}
                  onBlur={() => {}}
                >
                  <span className="absolute inset-0 bg-accent-water rounded-full" />
                </button>
              );
            }
            })
          </div>

          {/* Tick Labels */}
          {showTicks && tickStep && ticks.length > 0 && tickCount <= 10 && (
            <div className={cn('flex justify-between mt-2 text-xs text-muted', orientation === 'horizontal' ? 'w-full' : 'h-full flex-col')}>
              {ticks.map((tick) => (
                <span key={tick} className={cn('text-muted glass-text-wrapper', orientation === 'horizontal' ? '' : 'text-center')}>
                  {tick}{unit ? ` ${unit}` : ''}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Value Display */}
        {showValue && (
          <div className="flex items-center justify-between mt-3">
            {isRange ? (
              <>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-muted glass-text-wrapper">Min:</span>
                  <span className="font-mono font-semibold text-primary glass-text-wrapper">
                    {values[0]}{unit ? ` ${unit}` : ''}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-muted glass-text-wrapper">Max:</span>
                  <span className="font-mono font-semibold text-primary glass-text-wrapper">
                    {values[1]}{unit ? ` ${unit}` : ''}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1">
                <span className="text-sm text-muted glass-text-wrapper">Value:</span>
                <span className="font-mono text-xl font-semibold text-primary glass-text-wrapper">
                  {values[0]}{unit ? ` ${unit}` : ''}
                </span>
              </div>
            )}
          </div>
        )}

        {error && <p className="error-text mt-2" role="alert">{error}</p>}
        {helperText && !error && <p className="helper-text mt-2">{helperText}</p>}
      </div>
    );
  }
);

Slider.displayName = 'Slider';

/* ==========================================================================
   RangeSlider (convenience component)
   ============================================================================ */

interface RangeSliderProps extends Omit<SliderProps, 'value' | 'onChange'> {
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export const RangeSlider = ({
  value,
  onChange,
  ...props
}: RangeSliderProps) => {
  return (
    <Slider
      {...props}
      value={value}
      onChange={onChange}
    />
  );
};

/* ==========================================================================
   DiscreteSlider (for step-based values)
   ============================================================================ */

interface DiscreteSliderProps extends Omit<SliderProps, 'step'> {
  options: Array<{ value: number; label: string }>;
  value: number;
  onChange: (value: number) => void;
}

export const DiscreteSlider = ({
  options,
  value,
  onChange,
  ...props
}: DiscreteSliderProps) => {
  const min = options[0].value;
  const max = options[options.length - 1].value;

  const handleChange = (newValue: number) => {
    // Snap to nearest option
    const closest = options.reduce((prev, curr) =>
      Math.abs(curr.value - newValue) < Math.abs(prev.value - newValue) ? curr : prev
    );
    onChange(closest.value);
  };

  return (
    <Slider
      {...props}
      min={min}
      max={max}
      step={1}
      value={value}
      onChange={handleChange}
      showTicks
      tickStep={1}
    >
      <div className="flex justify-between mt-3 text-xs text-muted glass-text-wrapper">
        {options.map((opt, i) => (
          <span
            key={opt.value}
            className={cn(
              'flex-1 text-center',
              value === opt.value && 'font-semibold text-primary'
            )}
          >
            {opt.label}
          </span>
        ))}
      </div>
    </Slider>
  );
};