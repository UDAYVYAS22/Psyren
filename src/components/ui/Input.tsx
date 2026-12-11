/* ==========================================================================
   Input Component
   ============================================================================ */

import { forwardRef, useId } from 'react';
import { cn } from '../../utils/cn';
import { X, Search, Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  clearable?: boolean;
  showPasswordToggle?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'px-3 py-2 text-sm min-h-[44px]',
  md: 'px-4 py-3 text-base min-h-[56px]',
  lg: 'px-5 py-4 text-lg min-h-[64px]',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    label,
    helperText,
    error,
    leftIcon,
    rightIcon,
    clearable = false,
    showPasswordToggle = false,
    fullWidth = true,
    size = 'md',
    className,
    id: providedId,
    disabled,
    required,
    ...props
  }, ref) => {
    const generatedId = useId();
    const id = providedId || generatedId;
    const helperId = `${id}-helper`;
    const errorId = `${id}-error`;
    const [showPassword, setShowPassword] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const type = props.type === 'password' && showPasswordToggle ? (showPassword ? 'text' : 'password') : props.type;

    return (
      <div className={cn('input-wrapper', fullWidth && 'w-full')}>
        {label && (
          <label htmlFor={id} className={cn('label', required && 'required')}>
            {label}
            {required && <span className="text-accent-alert ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted">
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            id={id}
            className={cn(
              'input w-full',
              sizeClasses[size],
              leftIcon && 'pl-10',
              (rightIcon || clearable || showPasswordToggle) && 'pr-10',
              error && 'input-error',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
            disabled={disabled}
            required={required}
            aria-describedby={cn(error && errorId, helperText && !error && helperId)}
            aria-invalid={!!error}
            aria-required={required}
            onChange={(e) => {
              setHasValue(!!e.target.value);
              props.onChange?.(e);
            }}
            {...props}
          />
          
          {showPasswordToggle && props.type === 'password' && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted hover:text-primary transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          )}
          
          {clearable && hasValue && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                ref.current?.focus();
                // Need to use a ref to clear the value
                if (ref.current) {
                  ref.current.value = '';
                  setHasValue(false);
                  // Dispatch change event
                  ref.current.dispatchEvent(new Event('change', { bubbles: true }));
                }
              }}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted hover:text-primary transition-colors"
              aria-label="Clear input"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          {rightIcon && !showPasswordToggle && !clearable && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted">
              {rightIcon}
            </div>
          )}
        </div>
        
        {error && (
          <p id={errorId} className="error-text" role="alert" aria-live="polite">
            <X className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}
        
        {helperText && !error && (
          <p id={helperId} className="helper-text">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/* ==========================================================================
   Textarea Component
   ============================================================================ */

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  rows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({
    label,
    helperText,
    error,
    fullWidth = true,
    size = 'md',
    rows = 4,
    className,
    id: providedId,
    disabled,
    required,
    ...props
  }, ref) => {
    const generatedId = useId();
    const id = providedId || generatedId;
    const helperId = `${id}-helper`;
    const errorId = `${id}-error`;

    return (
      <div className={cn('input-wrapper', fullWidth && 'w-full')}>
        {label && (
          <label htmlFor={id} className={cn('label', required && 'required')}>
            {label}
            {required && <span className="text-accent-alert ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        
        <textarea
          ref={ref}
          id={id}
          className={cn(
            'input w-full resize-y',
            sizeClasses[size],
            error && 'input-error',
            disabled && 'opacity-50 cursor-not-allowed',
            className
          )}
          disabled={disabled}
          required={required}
          rows={rows}
          aria-describedby={cn(error && errorId, helperText && !error && helperId)}
          aria-invalid={!!error}
          aria-required={required}
          {...props}
        />
        
        {error && (
          <p id={errorId} className="error-text" role="alert" aria-live="polite">
            <X className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}
        
        {helperText && !error && (
          <p id={helperId} className="helper-text">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

/* ==========================================================================
   SearchInput Component
   ============================================================================ */

interface SearchInputProps extends Omit<InputProps, 'leftIcon' | 'rightIcon' | 'clearable'> {
  onSearch?: (query: string) => void;
  debounceMs?: number;
}

export const SearchInput = ({
  onSearch,
  debounceMs = 300,
  placeholder = 'Search...',
  className,
  ...props
}: SearchInputProps) => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, debounceMs);

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  return (
    <Input
      {...props}
      type="search"
      placeholder={placeholder}
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      leftIcon={<Search className="w-5 h-5" />}
      clearable
      className={className}
    />
  );
};

/* ==========================================================================
   NumberInput Component
   ============================================================================ */

interface NumberInputProps extends Omit<InputProps, 'type'> {
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  showStepper?: boolean;
  onChange?: (value: number) => void;
}

export const NumberInput = ({
  min = 0,
  max = 1000,
  step = 1,
  unit,
  showStepper = true,
  onChange,
  className,
  value,
  defaultValue,
  disabled,
  ...props
}: NumberInputProps) => {
  const [internalValue, setInternalValue] = useState(typeof value === 'number' ? value : defaultValue || min);
  const currentValue = value !== undefined ? value : internalValue;

  const handleChange = (newValue: number) => {
    const clamped = Math.max(min, Math.min(max, newValue));
    if (value === undefined) setInternalValue(clamped);
    onChange?.(clamped);
  };

  return (
    <div className={cn('relative', className)}>
      {showStepper && (
        <button
          type="button"
          onClick={() => handleChange(currentValue - step)}
          disabled={disabled || currentValue <= min}
          className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-muted hover:text-primary hover:bg-glass-bg rounded-l-xl transition-colors disabled:opacity-50"
          aria-label="Decrease"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      )}
      
      <Input
        type="number"
        min={min}
        max={max}
        step={step}
        value={currentValue}
        onChange={(e) => handleChange(parseFloat(e.target.value) || min)}
        disabled={disabled}
        className={cn('text-center', unit && 'pr-16', className)}
        inputMode="numeric"
        {...props}
      />
      
      {unit && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
          {unit}
        </span>
      )}
      
      {showStepper && (
        <button
          type="button"
          onClick={() => handleChange(currentValue + step)}
          disabled={disabled || currentValue >= max}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-muted hover:text-primary hover:bg-glass-bg rounded-r-xl transition-colors disabled:opacity-50"
          aria-label="Increase"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      )}
    </div>
  );
};

/* ==========================================================================
   OTPInput Component (for verification codes)
   ============================================================================ */

interface OTPInputProps {
  length?: number;
  onComplete?: (code: string) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  className?: string;
}

export const OTPInput = ({
  length = 6,
  onComplete,
  autoFocus = true,
  disabled = false,
  className,
}: OTPInputProps) => {
  const [values, setValues] = useState(Array(length).fill(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value) || value.length > 1) return;
    
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    if (value && index < length - 1) {
      refs.current[index + 1]?.focus();
    }

    const code = [...newValues, value].join('');
    if (code.length === length) {
      onComplete?.(code);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    const digits = text.split('');
    digits.forEach((digit, i) => {
      if (i < length) setValues(prev => {
        const next = [...prev];
        next[i] = digit;
        return next;
      });
    });
    if (text.length >= length) {
      onComplete?.(text);
    }
    refs.current[Math.min(text.length, length - 1)]?.focus();
  };

  return (
    <div className={cn('flex items-center gap-2', className)} role="group" aria-label="One-time passcode">
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={values[i]}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          disabled={disabled}
          autoFocus={autoFocus && i === 0}
          className="input w-12 h-12 text-center text-2xl font-mono rounded-xl"
          autoComplete="one-time-code"
          aria-label={`Digit ${i + 1}`}
        />
      ))}
    </div>
  );
};