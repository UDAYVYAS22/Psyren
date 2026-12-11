/* ==========================================================================
   Chip Component
   ============================================================================ */

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { X, Check } from 'lucide-react';

interface ChipProps {
  children: React.ReactNode;
  variant?: 'default' | 'selected' | 'filter' | 'input' | 'action';
  size?: 'sm' | 'md' | 'lg';
  removable?: boolean;
  onRemove?: () => void;
  selected?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  avatar?: string;
  className?: string;
  disabled?: boolean;
}

const sizeClasses = {
  sm: 'px-2 py-1 text-xs gap-1',
  md: 'px-3 py-1.5 text-sm gap-1.5',
  lg: 'px-4 py-2 text-base gap-2',
};

const variantClasses = {
  default: 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover',
  selected: 'bg-accent-water/20 text-accent-water border-accent-water/30 ring-1 ring-accent-water/20',
  filter: 'bg-glass-bg border border-glass-border text-primary hover:bg-accent-water/10 hover:border-accent-water/30',
  input: 'bg-glass-bg border border-glass-border text-primary',
  action: 'bg-accent-water/15 text-accent-water border-accent-water/30 hover:bg-accent-water/25',
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({
    children,
    variant = 'default',
    size = 'md',
    removable = false,
    onRemove,
    selected = false,
    onClick,
    icon,
    avatar,
    className,
    disabled = false,
  }, ref) => {
    const isSelected = selected || variant === 'selected';
    const effectiveVariant = isSelected ? 'selected' : variant;

    const handleClick = (e: React.MouseEvent) => {
      if (disabled) return;
      e.stopPropagation();
      onClick?.();
    };

    const handleRemove = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      onRemove?.();
    };

    const Component = onClick || onRemove ? 'button' : 'span';

    return (
      <motion.button
        ref={ref}
        type={onClick ? 'button' : undefined}
        className={cn(
          'chip inline-flex items-center gap-1.5 font-medium rounded-full transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.97]',
          sizeClasses[size],
          variantClasses[effectiveVariant],
          removable && 'pr-1',
          className
        )}
        disabled={disabled}
        onClick={handleClick}
        whileTap={{ scale: 0.95 }}
        aria-pressed={selected}
        aria-disabled={disabled}
      >
        {avatar && (
          <img
            src={avatar}
            alt=""
            className={cn('rounded-full', size === 'sm' && 'w-4 h-4', size === 'md' && 'w-5 h-5', size === 'lg' && 'w-6 h-6')}
            aria-hidden="true"
          />
        )}
        {icon && !avatar && (
          <span className="flex-shrink-0" aria-hidden="true">{icon}</span>
        )}
        <span className="truncate">{children}</span>
        {removable && !disabled && (
          <button
            type="button"
            onClick={handleRemove}
            className="flex-shrink-0 p-0.5 rounded-full text-muted hover:text-primary hover:bg-glass-bg transition-colors"
            aria-label="Remove"
          >
            <X className={cn('w-3 h-3', size === 'sm' && 'w-2.5 h-2.5', size === 'lg' && 'w-4 h-4')} />
          </button>
        )}
        {selected && !removable && (
          <Check className={cn('w-3 h-3 flex-shrink-0', size === 'sm' && 'w-2.5 h-2.5', size === 'lg' && 'w-4 h-4')} aria-hidden="true" />
        )}
      </motion.button>
    );
  }
);

Chip.displayName = 'Chip';

/* ==========================================================================
   FilterChip (for filter selections)
   ============================================================================ */

interface FilterChipProps extends Omit<ChipProps, 'variant' | 'selected' | 'onClick'> {
  active?: boolean;
  onToggle?: (active: boolean) => void;
  count?: number;
}

export const FilterChip = ({
  children,
  active = false,
  onToggle,
  count,
  icon,
  className,
  disabled = false,
  ...props
}: FilterChipProps) => {
  return (
    <Chip
      variant="filter"
      selected={active}
      onClick={() => onToggle?.(!active)}
      icon={icon}
      className={cn(
        active && 'bg-accent-water/20 text-accent-water border-accent-water/30',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
      {count !== undefined && count > 0 && (
        <span className="flex-shrink-0 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-accent-water text-white">
          {count}
        </span>
      )}
    </Chip>
  );
};

/* ==========================================================================
   InputChip (for multi-select inputs)
   ============================================================================ */

interface InputChipProps {
  label: string;
  value: string;
  onRemove: () => void;
  disabled?: boolean;
  className?: string;
}

export const InputChip = ({ label, onRemove, disabled = false, className }: InputChipProps) => {
  return (
    <Chip
      variant="input"
      removable
      onRemove={onRemove}
      disabled={disabled}
      className={className}
    >
      {label}
    </Chip>
  );
};

/* ==========================================================================
   ActionChip (for quick actions)
   ============================================================================ */

interface ActionChipProps {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

const actionVariantMap = {
  primary: 'action',
  secondary: 'default',
  danger: 'action',
};

export const ActionChip = ({
  label,
  icon,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  disabled = false,
}: ActionChipProps) => {
  return (
    <Chip
      variant={actionVariantMap[variant]}
      onClick={onClick}
      icon={icon}
      size={size}
      className={cn(
        variant === 'danger' && 'text-accent-alert border-accent-alert/30 hover:bg-accent-alert/10',
        className
      )}
      disabled={disabled}
    >
      {label}
    </Chip>
  );
};

/* ==========================================================================
   ChipGroup (for managing multiple chips)
   ============================================================================ */

interface ChipGroupProps {
  children: React.ReactNode;
  variant?: 'single' | 'multiple' | 'filter';
  onChange?: (values: string[]) => void;
  value?: string[];
  className?: string;
}

export const ChipGroup = ({
  children,
  variant = 'multiple',
  onChange,
  value = [],
  className,
}: ChipGroupProps) => {
  const handleChipClick = (chipValue: string, currentlyActive: boolean) => {
    if (!onChange) return;

    let newValue: string[];
    if (variant === 'single') {
      newValue = currentlyActive ? [] : [chipValue];
    } else {
      newValue = currentlyActive
        ? value.filter(v => v !== chipValue)
        : [...value, chipValue];
    }
    onChange(newValue);
  };

  return (
    <div className={cn('chip-group flex flex-wrap gap-2', className)} role="group">
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        
        const chipValue = child.props.value || child.props.label;
        const isActive = value.includes(chipValue);

        return React.cloneElement(child, {
          value: chipValue,
          active: isActive,
          onToggle: () => handleChipClick(chipValue, isActive),
          selected: isActive,
        });
      })}
    </div>
  );
};

/* ==========================================================================
   SuggestionChips (for search/input suggestions)
   ============================================================================ */

interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  maxVisible?: number;
  className?: string;
}

export const SuggestionChips = ({
  suggestions,
  onSelect,
  maxVisible = 5,
  className,
}: SuggestionChipsProps) => {
  const visible = suggestions.slice(0, maxVisible);

  return (
    <div className={cn('suggestion-chips flex flex-wrap gap-2', className)} role="listbox">
      {visible.map((suggestion) => (
        <Chip
          key={suggestion}
          variant="action"
          size="sm"
          onClick={() => onSelect(suggestion)}
          className="text-primary hover:bg-accent-water/10"
        >
          {suggestion}
        </Chip>
      ))}
      {suggestions.length > maxVisible && (
        <Chip
          variant="default"
          size="sm"
          disabled
          className="text-muted"
        >
          +{suggestions.length - maxVisible} more
        </Chip>
      )}
    </div>
  );
};