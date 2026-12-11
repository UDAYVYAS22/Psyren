/* ==========================================================================
   HelpButton Component
   ============================================================================ */

import { forwardRef, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { HelpCircle, X, ChevronRight } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface HelpButtonProps {
  content: React.ReactNode;
  title?: string;
  steps?: Array<{ title: string; description: string }>;
  position?: 'top' | 'bottom' | 'left' | 'right';
  variant?: 'icon' | 'button' | 'fab';
  className?: string;
}

export const HelpButton = ({
  content,
  title = 'Help',
  steps,
  position = 'top',
  variant = 'icon',
  className,
}: HelpButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    setCurrentStep(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight' && steps && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
    if (e.key === 'ArrowLeft' && steps && currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
        close();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleKeyDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const buttonVariants = {
    icon: 'p-2 rounded-xl text-muted hover:text-primary hover:bg-glass-bg transition-colors',
    button: 'btn btn-secondary gap-2',
    fab: 'fab fixed bottom-6 right-6 p-3 min-w-[56px] min-h-[56px]',
  };

  const renderContent = () => {
    if (steps && steps.length > 0) {
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary">{title}</h3>
            <span className="text-sm text-muted">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start gap-3 p-3 bg-glass-bg rounded-xl">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-water/20 flex items-center justify-center text-accent-water font-bold">
                  {currentStep + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-primary mb-1">{steps[currentStep].title}</h4>
                  <p className="text-sm text-muted">{steps[currentStep].description}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {steps.length > 1 && (
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={currentStep === 0}
                className="btn btn-secondary text-sm px-3 py-1.5 disabled:opacity-50"
              >
                Previous
              </button>
              <div className="flex gap-1">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentStep(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentStep ? 'bg-accent-water' : 'bg-muted'
                    }`}
                    aria-label={`Go to step ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={currentStep === steps.length - 1}
                className="btn btn-primary text-sm px-3 py-1.5 disabled:opacity-50"
              >
                {currentStep === steps.length - 1 ? 'Done' : 'Next'}
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <motion.div
        className="p-4 max-w-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {title && <h3 className="font-semibold text-primary mb-3">{title}</h3>}
        <div className="text-muted glass-text-wrapper">
          {content}
        </div>
      </motion.div>
    );
  };

  if (variant === 'fab') {
    return (
      <motion.button
        ref={buttonRef}
        type="button"
        className={cn('fab', buttonVariants.fab, className)}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={title}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <HelpCircle className="w-6 h-6" />
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={popoverRef}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute bottom-full right-0 mb-3 w-80 glass-card rounded-xl shadow-lg p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="fab-help-title"
            >
              {renderContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    );
  }

  if (variant === 'button') {
    return (
      <div className="relative inline-block">
        <button
          ref={buttonRef}
          type="button"
          className={cn('btn btn-secondary gap-2', className)}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={title}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Help</span>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={popoverRef}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 glass-card rounded-xl shadow-lg"
              role="dialog"
              aria-modal="true"
              aria-labelledby="help-button-title"
            >
              {renderContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Default: icon variant
  return (
    <Tooltip content="Help" position="top">
      <button
        ref={buttonRef}
        type="button"
        className={cn('help-button p-2 rounded-xl', buttonVariants.icon, className)}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={title}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <HelpCircle className="w-5 h-5" />
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={popoverRef}
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-80 glass-card rounded-xl shadow-lg"
              role="dialog"
              aria-modal="true"
              aria-labelledby="help-icon-title"
            >
              {renderContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </Tooltip>
    );
};

/* ==========================================================================
   ContextualHelp (inline help text)
   ============================================================================ */

interface ContextualHelpProps {
  text: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const ContextualHelp = ({ text, position = 'right', className }: ContextualHelpProps) => {
  return (
    <Tooltip content={text} position={position} delay={300}>
      <span className={cn('contextual-help inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent-water/20 text-accent-water text-xs font-bold cursor-help', className)} aria-hidden="true">
        ?
      </span>
    </Tooltip>
  );
};

/* ==========================================================================
   OnboardingTooltip (for guided tours)
   ============================================================================ */

interface OnboardingTooltipProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  step: number;
  totalSteps: number;
  title: string;
  description: string;
  targetRef: React.RefObject<HTMLElement>;
  position?: 'top' | 'bottom' | 'left' | 'right';
  showSkip?: boolean;
  onSkip?: () => void;
}

export const OnboardingTooltip = ({
  isOpen,
  onClose,
  onNext,
  onPrevious,
  step,
  totalSteps,
  title,
  description,
  targetRef,
  position = 'bottom',
  showSkip = true,
  onSkip,
}: OnboardingTooltipProps) => {
  const [positionStyle, setPositionStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (targetRef.current && isOpen) {
      const rect = targetRef.current.getBoundingClientRect();
      let top = 0, left = 0, transform = '';

      switch (position) {
        case 'top':
          top = rect.top - 12;
          left = rect.left + rect.width / 2;
          transform = 'translateX(-50%) translateY(-100%)';
          break;
        case 'bottom':
          top = rect.bottom + 12;
          left = rect.left + rect.width / 2;
          transform = 'translateX(-50%)';
          break;
        case 'left':
          top = rect.top + rect.height / 2;
          left = rect.left - 12;
          transform = 'translateY(-50%) translateX(-100%)';
          break;
        case 'right':
          top = rect.top + rect.height / 2;
          left = rect.right + 12;
          transform = 'translateY(-50%)';
          break;
      }

      setPositionStyle({ top, left, transform });
    }
  }, [isOpen, position, targetRef]);

  if (!isOpen) return null;

  return (
    <motion.div
      className="onboarding-tooltip fixed z-50 glass-card rounded-xl shadow-lg p-4 max-w-sm"
      style={positionStyle}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 id="onboarding-title" className="font-semibold text-primary">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="flex-shrink-0 p-1 rounded-lg text-muted hover:text-primary hover:bg-glass-bg"
          aria-label="Close"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-muted glass-text-wrapper">
          Step {step + 1} of {totalSteps}
        </span>
        <div className="flex gap-1">
          {Array.from({ length: totalSteps }, (_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-accent-water' : 'bg-muted'}`}
            />
          ))}
        </div>
      </div>

      <p className="text-muted glass-text-wrapper mb-4">{description}</p>

      <div className="flex items-center justify-between gap-2">
        {step > 0 && onPrevious && (
          <button
            type="button"
            onClick={onPrevious}
            className="btn btn-secondary text-sm px-3 py-1.5"
          >
            Previous
          </button>
        )}
        
        {showSkip && onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="btn btn-ghost text-sm px-3 py-1.5"
          >
            Skip
          </button>
        )}

        {step < totalSteps - 1 && onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="btn btn-primary text-sm px-3 py-1.5"
          >
            Next
          </button>
        ) : onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="btn btn-primary text-sm px-3 py-1.5"
          >
            Done
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="btn btn-primary text-sm px-3 py-1.5"
          >
            Got it
          </button>
        )}
      </div>
    </motion.div>
  );
};