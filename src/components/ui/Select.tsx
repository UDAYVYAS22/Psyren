/* ==========================================================================
   Select Component
   ============================================================================ */

import { forwardRef, useId, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { ChevronDown, ChevronUp, Check, X, Search } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  description?: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  searchable?: boolean;
  clearable?: boolean;
  multiple?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'px-3 py-2 text-sm min-h-[44px]',
  md: 'px-4 py-3 text-base min-h-[56px]',
  lg: 'px-5 py-4 text-lg min-h-[64px]',
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({
    label,
    helperText,
    error,
    options,
    placeholder = 'Select...',
    searchable = false,
    clearable = false,
    multiple = false,
    fullWidth = true,
    size = 'md',
    className,
    id: providedId,
    disabled,
    required,
    value,
    onChange,
    ...props
  }, ref) => {
    const generatedId = useId();
    const id = providedId || generatedId;
    const helperId = `${id}-helper`;
    const errorId = `${id}-error`;
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const selectRef = useRef<HTMLDivElement>(null);
    const [selectedValues, setSelectedValues] = useState<string[]>(() => {
      if (multiple) {
        return Array.isArray(value) ? value : value ? [value] : [];
      }
      return value ? [value] : [];
    });

    useEffect(() => {
      if (multiple) {
        setSelectedValues(Array.isArray(value) ? value : value ? [value] : []);
      } else {
        setSelectedValues(value ? [value] : []);
      }
    }, [value, multiple]);

    const filteredOptions = options.filter(opt => 
      !searchQuery || 
      opt.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opt.value.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSelect = (optionValue: string) => {
      if (multiple) {
        const newValues = selectedValues.includes(optionValue)
          ? selectedValues.filter(v => v !== optionValue)
          : [...selectedValues, optionValue];
        setSelectedValues(newValues);
        onChange?.(newValues);
      } else {
        setSelectedValues([optionValue]);
        onChange?.(optionValue);
        setIsOpen(false);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (multiple) {
        setSelectedValues([]);
        onChange?.([]);
      } else {
        setSelectedValues([]);
        onChange?.('');
      }
      if (!multiple) setIsOpen(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
    };

    // Close on outside click
    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
          setIsOpen(false);
        }
      };
      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const getSelectedLabels = () => {
      return selectedValues
        .map(v => options.find(o => o.value === v)?.label)
        .filter(Boolean)
        .join(', ');
    };

    const displayValue = multiple ? getSelectedLabels() : selectedValues[0] 
      ? options.find(o => o.value === selectedValues[0])?.label 
      : placeholder;

    return (
      <div className={cn('select-wrapper', fullWidth && 'w-full')}>
        {label && (
          <label htmlFor={id} className={cn('label', required && 'required')}>
            {label}
            {required && <span className="text-accent-alert ml-1" aria-hidden="true">*</span>}
          </label>
        )}

        <div ref={selectRef} className="relative" role="combobox" aria-expanded={isOpen} aria-haspopup="listbox">
          <button
            type="button"
            id={id}
            ref={ref as any}
            className={cn(
              'select-trigger w-full flex items-center justify-between gap-3',
              'bg-glass-bg border border-glass-border rounded-xl',
              'hover:border-accent-water/50 transition-colors',
              'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
              sizeClasses[size],
              error && 'border-accent-alert',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
            onClick={() => !disabled && setIsOpen(!isOpen)}
            onKeyDown={handleKeyDown}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-required={required}
            aria-disabled={disabled}
            disabled={disabled}
          >
            <span className={cn('flex-1 text-left truncate', selectedValues.length === 0 && 'text-muted')}>
              {selectedValues.length === 0 ? placeholder : displayValue}
            </span>
            
            <div className="flex items-center gap-2">
              {clearable && selectedValues.length > 0 && !disabled && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleClear(e as any); }}
                  className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                  aria-label="Clear selection"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <ChevronDown className={cn('w-5 h-5 text-muted transition-transform', isOpen && 'rotate-180')} />
            </div>
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 z-50 mt-2 glass-card rounded-xl shadow-lg overflow-hidden"
                role="listbox"
              >
                {searchable && (
                  <div className="p-3 border-b border-glass-border">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                      <input
                        type="text"
                        placeholder="Search options..."
                        className="input w-full pl-10 pr-4 py-2"
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                      />
                    </div>
                  </div>
                )}

                <div className="max-h-64 overflow-y-auto">
                  {options.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={selectedValues.includes(option.value)}
                      aria-disabled={option.disabled}
                      disabled={option.disabled}
                      onClick={() => !option.disabled && handleSelect(option.value)}
                      className={cn(
                        'w-full px-4 py-3 text-left flex items-center gap-3',
                        'hover:bg-glass-bg-hover transition-colors',
                        selectedValues.includes(option.value) && 'bg-accent-water/10 text-accent-water',
                        option.disabled && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      {option.icon && (
                        <span className="flex-shrink-0" aria-hidden="true">{option.icon}</span>
                      )}
                      <div className="flex-1 min-w-0 text-left">
                        <span className="font-medium text-primary truncate glass-text-wrapper">{option.label}</span>
                        {option.description && (
                          <span className="text-sm text-muted glass-text-wrapper">{option.description}</span>
                        )}
                      </div>
                      {selectedValues.includes(option.value) && (
                        <Check className="w-5 h-5 text-accent-water flex-shrink-0" />
                      )}
                    </button>
                  ))}
                  
                  {options.length === 0 || (searchable && filteredOptions.length === 0) ? (
                    <div className="p-4 text-center text-muted glass-text-wrapper">
                      No options found
                    </div>
                  ) : null}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {error && (
          <p id={errorId} className="error-text" role="alert" aria-live="polite">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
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

Select.displayName = 'Select';

/* ==========================================================================
   MultiSelect (tag-based)
   ============================================================================ */

interface MultiSelectProps extends Omit<SelectProps, 'multiple'> {
  maxVisible?: number;
  onTagRemove?: (value: string) => void;
}

export const MultiSelect = ({
  label,
  helperText,
  error,
  options,
  placeholder = 'Select...',
  searchable = true,
  maxVisible = 3,
  fullWidth = true,
  size = 'md',
  className,
  id: providedId,
  disabled,
  required,
  value = [],
  onChange,
  onTagRemove,
  ...props
}: MultiSelectProps) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const selectRef = useRef<HTMLDivElement>(null);
  const currentValue = props.value || [];

  const filteredOptions = options.filter(opt => 
    !currentValue?.includes(opt.value) &&
    (!searchQuery || opt.label.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAdd = (val: string) => {
    props.onChange?.([...currentValue!, val]);
  };

  const handleRemove = (val: string) => {
    props.onChange?.(currentValue!.filter(v => v !== val));
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const displayTags = props.value?.slice(0, (props.maxVisible || 3)).map(val => {
    const option = options.find(o => o.value === val);
    return (
      <span
        key={val}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-water/20 text-accent-water text-sm font-medium"
      >
        {option?.label || val}
        <button
          type="button"
          onClick={() => props.onChange?.(props.value!.filter(v => v !== val))}
          className="p-0.5 rounded-full hover:bg-accent-water/30"
          aria-label={`Remove ${option?.label || val}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </span>
    );
  });

  return (
    <div className={cn('multi-select-wrapper', props.fullWidth && 'w-full', props.className)}>
      {props.label && (
        <label htmlFor={props.id || generatedId} className="label">
          {props.label}
          {props.required && <span className="text-accent-alert ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div ref={selectRef} className="relative">
        <div
          className={cn(
            'multi-select-trigger w-full flex flex-wrap items-center gap-2',
            'bg-glass-bg border border-glass-border rounded-xl',
            'hover:border-accent-water/50 transition-colors',
            'focus-within:ring-3 focus-within:ring-accent-water focus-within:ring-offset-2',
            'min-h-[56px]',
            props.disabled && 'opacity-50 cursor-not-allowed',
            props.className
          )}
          onClick={() => !props.disabled && setIsOpen(true)}
        >
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0 px-4 py-3">
            {props.value?.length === 0 && !props.isOpen && (
              <span className="text-muted">{props.placeholder}</span>
            )}
            {props.value?.map(val => {
              const option = options.find(o => o.value === val);
              return (
                <span
                  key={val}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-water/20 text-accent-water text-sm font-medium"
                >
                  {option?.label || val}
                  {!props.disabled && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); props.onChange?.(props.value!.filter(v => v !== val)); }}
                      className="p-0.5 rounded-full hover:bg-accent-water/30 text-accent-water"
                      aria-label={`Remove ${options.find(o => o.value === val)?.label || val}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  )}
                </span>
              );
            })}
          </div>
          
          <ChevronDown className={`w-5 h-5 text-muted transition-transform ml-2 ${props.isOpen && 'rotate-180'}`} />
        </div>

        {props.isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 z-50 mt-2 glass-card rounded-xl shadow-lg overflow-hidden"
          >
            {props.searchable && (
              <div className="p-3 border-b border-glass-border">
                <input
                  type="text"
                  placeholder="Search options..."
                  className="input w-full pl-10 pr-4 py-2"
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>
            )}

            <div className="max-h-64 overflow-y-auto">
              {options
                .filter(opt => !props.value?.includes(opt.value))
                .filter(opt => !searchQuery || opt.label.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(option => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => props.onChange?.([...(props.value || []), option.value])}
                    disabled={option.disabled}
                    className={cn(
                      'w-full px-4 py-3 text-left flex items-center gap-3',
                      'hover:bg-glass-bg-hover transition-colors',
                      option.disabled && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <span className="flex-1 text-left font-medium text-primary glass-text-wrapper">{option.label}</span>
                    {option.description && <span className="text-sm text-muted glass-text-wrapper">{option.description}</span>}
                  </button>
                ))}
            </div>
          </motion.div>
        )}
      </div>

      {props.error && <p className="error-text" role="alert">{props.error}</p>}
      {props.helperText && !props.error && <p className="helper-text">{props.helperText}</p>}
    </div>
  );
};