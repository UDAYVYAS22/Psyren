/* ==========================================================================
   Tooltip Component
   ============================================================================ */

import { forwardRef, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
  position?: 'top' | 'bottom' | 'left' | 'right';
  offset?: number;
  delay?: number;
  className?: string;
  ariaLabel?: string;
}

const positionStyles = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

const arrowStyles = {
  top: 'bottom-[-4px] left-1/2 -translate-x-1/2 border-t-[5px] border-transparent border-b-teal-900',
  bottom: 'top-[-4px] left-1/2 -translate-x-1/2 border-b-[5px] border-transparent border-t-teal-900',
  left: 'right-[-4px] top-1/2 -translate-y-1/2 border-l-[5px] border-transparent border-r-teal-900',
  right: 'left-[-4px] top-1/2 -translate-y-1/2 border-r-[5px] border-transparent border-l-teal-900',
};

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({
    content,
    children,
    position = 'top',
    offset = 8,
    delay = 200,
    className,
    ariaLabel,
  }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const [tooltipPosition, setTooltipPosition] = useState<DOMRect | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
    const childRef = useRef<HTMLElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);

    const showTooltip = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        if (childRef.current) {
          const rect = childRef.current.getBoundingClientRect();
          setTooltipPosition(rect);
          setIsVisible(true);
        }
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsVisible(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') hideTooltip();
    };

    useEffect(() => {
      const handleResize = () => hideTooltip();
      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', hideTooltip, true);
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', hideTooltip, true);
      };
    }, []);

    const child = React.Children.only(children);
    const childProps = child.props;

    return (
      <div
        ref={ref}
        className="inline-block relative"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        onKeyDown={handleKeyDown}
        aria-describedby={isVisible ? 'tooltip' : undefined}
      >
        {React.cloneElement(child, {
          ref: childRef,
          onMouseEnter: (e) => { childProps.onMouseEnter?.(e); showTooltip(); },
          onMouseLeave: (e) => { childProps.onMouseLeave?.(e); hideTooltip(); },
          onFocus: (e) => { childProps.onFocus?.(e); showTooltip(); },
          onBlur: (e) => { childProps.onBlur?.(e); hideTooltip(); },
          onKeyDown: (e) => { childProps.onKeyDown?.(e); handleKeyDown(e); },
          'aria-describedby': isVisible ? 'tooltip' : undefined,
        })}

        <AnimatePresence>
          {isVisible && tooltipPosition && (
            <motion.div
              ref={tooltipRef}
              id="tooltip"
              role="tooltip"
              className={cn(
                'tooltip absolute z-50 px-3 py-2 text-sm font-medium text-white rounded-lg',
                'whitespace-nowrap max-w-xs',
                'bg-teal-900 shadow-lg',
                positionStyles[position],
                className
              )}
              style={{
                top: position === 'top' ? tooltipPosition.top - offset : undefined,
                bottom: position === 'bottom' ? window.innerHeight - tooltipPosition.bottom - offset : undefined,
                left: position === 'left' ? tooltipPosition.left - offset : undefined,
                right: position === 'right' ? window.innerWidth - tooltipPosition.right - offset : undefined,
                transform: position === 'top' || position === 'bottom' ? 'translateX(-50%)' : 'translateY(-50%)',
              }}
              initial={{ opacity: 0, scale: 0.9, y: position === 'top' ? 4 : position === 'bottom' ? -4 : 0, x: position === 'left' ? 4 : position === 'right' ? -4 : 0 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onKeyDown={(e) => e.key === 'Escape' && setIsVisible(false)}
            >
              {content}
              <div
                className={cn('absolute w-0 h-0 border-4 border-solid', arrowStyles[position])}
                aria-hidden="true"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Tooltip.displayName = 'Tooltip';

/* ==========================================================================
   TooltipTrigger (for complex triggers)
   ============================================================================ */

interface TooltipTriggerProps {
  tooltip: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  children: React.ReactElement;
  className?: string;
}

export const TooltipTrigger = ({
  tooltip,
  position = 'top',
  delay = 200,
  children,
  className,
}: TooltipTriggerProps) => {
  return (
    <Tooltip content={tooltip} position={position} delay={delay} className={className}>
      {children}
    </Tooltip>
  );
};

/* ==========================================================================
   InfoTooltip (for info icons)
   ============================================================================ */

interface InfoTooltipProps {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export const InfoTooltip = ({
  content,
  position = 'top',
  delay = 200,
  className,
}: InfoTooltipProps) => {
  return (
    <Tooltip content={content} position={position} delay={delay} className={className}>
      <button
        type="button"
        className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
        aria-label="More information"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      </button>
    </Tooltip>
  );
};

/* ==========================================================================
   HoverCard (tooltip with more content)
   ============================================================================ */

interface HoverCardProps {
  content: React.ReactNode;
  children: React.ReactElement;
  position?: 'top' | 'bottom' | 'left' | 'right';
  offset?: number;
  delay?: number;
  className?: string;
}

export const HoverCard = ({
  content,
  children,
  position = 'top',
  offset = 12,
  delay = 200,
  className,
}: HoverCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<DOMRect | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const childRef = useRef<HTMLElement>(null);

  const show = () => {
    timeoutRef.current = setTimeout(() => {
      if (childRef.current) {
        setTooltipPosition(childRef.current.getBoundingClientRect());
        setIsVisible(true);
      }
    }, delay);
  };

  const hide = () => {
    clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };

  useEffect(() => {
    window.addEventListener('resize', hide, true);
    window.addEventListener('scroll', hide, true);
    return () => {
      window.removeEventListener('resize', hide, true);
      window.removeEventListener('scroll', hide, true);
    };
  }, []);

  const child = React.Children.only(children);

  return (
    <div
      className="inline-block relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {React.cloneElement(children, {
        ref: childRef,
        onMouseEnter: (e) => { children.props.onMouseEnter?.(e); show(); },
        onMouseLeave: (e) => { children.props.onMouseLeave?.(e); hide(); },
        onFocus: (e) => { children.props.onFocus?.(e); show(); },
        onBlur: (e) => { children.props.onBlur?.(e); hide(); },
      })}

      <AnimatePresence>
        {isVisible && tooltipPosition && (
          <motion.div
            className={cn(
              'absolute z-50 px-4 py-3 max-w-sm glass-card rounded-xl shadow-lg',
              positionStyles.top,
              className
            )}
            style={{
              top: tooltipPosition.top - offset,
              left: tooltipPosition.left + tooltipPosition.width / 2,
              transform: 'translateX(-50%)',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            role="tooltip"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};