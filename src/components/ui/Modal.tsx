/* ==========================================================================
   Modal Component
   ============================================================================ */

import { forwardRef, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  footer?: React.ReactNode;
  className?: string;
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-4xl w-full mx-4',
};

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({
    isOpen,
    onClose,
    title,
    description,
    children,
    size = 'md',
    showCloseButton = true,
    closeOnOverlayClick = true,
    closeOnEscape = true,
    footer,
    className,
  }, ref) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);

    // Focus trap
    useFocusTrap(modalRef, { enabled: isOpen, onEscape: closeOnEscape ? onClose : undefined });

    // Save/restore focus
    useEffect(() => {
      if (isOpen) {
        previousActiveElement.current = document.activeElement as HTMLElement;
        // Focus first focusable element
        setTimeout(() => {
          const focusable = modalRef.current?.querySelector<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          focusable?.focus();
        }, 0);
      } else if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }, [isOpen]);

    // Prevent body scroll
    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
      return () => {
        document.body.style.overflow = '';
      };
    }, [isOpen]);

    const handleOverlayClick = (e: React.MouseEvent) => {
      if (e.target === e.currentTarget && closeOnOverlayClick) {
        onClose();
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && closeOnEscape) {
        onClose();
      }
    };

    return (
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleOverlayClick}
              onKeyDown={handleKeyDown}
              role="presentation"
            />

            {/* Modal Content */}
            <motion.div
              ref={modalRef}
              className={cn(
                'modal-content glass-modal-content relative z-50 w-full',
                'rounded-2xl shadow-2xl overflow-hidden',
                sizeClasses[size]
              )}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? 'modal-title' : undefined}
              aria-describedby={description ? 'modal-description' : undefined}
            >
              {(title || showCloseButton) && (
                <div className="flex items-start justify-between gap-4 p-4 border-b border-glass-border">
                  <div className="flex-1">
                    {title && (
                      <h2 id="modal-title" className="text-xl font-bold text-primary glass-text-wrapper">
                        {title}
                      </h2>
                    )}
                    {description && (
                      <p id="modal-description" className="mt-1 text-sm text-muted glass-text-wrapper">
                        {description}
                      </p>
                    )}
                  </div>
                  {showCloseButton && (
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-shrink-0 p-2 rounded-xl text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}

              <div className="p-4 max-h-[70vh] overflow-y-auto">
                {children}
              </div>

              {footer && (
                <div className="flex items-center justify-end gap-3 p-4 border-t border-glass-border">
                  {footer}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }
);

Modal.displayName = 'Modal';

/* ==========================================================================
   ConfirmDialog (convenience modal)
   ============================================================================ */

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary' | 'warning';
  loading?: boolean;
}

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary',
  loading = false,
}: ConfirmDialogProps) => {
  const variantColors = {
    danger: 'btn-danger',
    primary: 'btn-primary',
    warning: 'btn-primary',
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary"
            disabled={loading}
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={cn('btn', variantColors[variant])}
            disabled={loading}
          >
            {loading ? 'Processing...' : confirmText}
          </button>
        </>
      }
    >
      <p className="text-muted glass-text-wrapper">{message}</p>
    </Modal>
  );
};

/* ==========================================================================
   AlertDialog (for simple alerts)
   ============================================================================ */

interface AlertDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  confirmText?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
}

export const AlertDialog = ({
  isOpen,
  onClose,
  title,
  message,
  confirmText = 'OK',
  variant = 'info',
}: AlertDialogProps) => {
  const variantIcons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌',
  };

  const variantColors = {
    info: 'btn-primary',
    success: 'btn-success',
    warning: 'btn-primary',
    error: 'btn-danger',
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <button
          type="button"
          onClick={onClose}
          className={cn('btn w-full', variantColors[variant])}
        >
          {confirmText}
        </button>
      }
    >
      <div className="flex items-start gap-4">
        <span className="text-4xl" aria-hidden="true">{variantIcons[variant]}</span>
        <p className="text-muted glass-text-wrapper mt-1">{message}</p>
      </div>
    </Modal>
  );
};

/* ==========================================================================
   Drawer (slide-in panel)
   ============================================================================ */

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  position?: 'left' | 'right' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
  showCloseButton?: boolean;
  className?: string;
}

const drawerSizeClasses = {
  sm: 'w-64',
  md: 'w-80',
  lg: 'w-96',
  full: 'w-full max-w-xl',
};

const drawerPositionClasses = {
  left: 'left-0',
  right: 'right-0',
  bottom: 'bottom-0 left-0 right-0',
};

export const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  position = 'right',
  size = 'md',
  showCloseButton = true,
  className,
}: DrawerProps) => {
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(drawerRef, { enabled: isOpen, onEscape: onClose });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          <motion.div
            ref={drawerRef}
            className={cn(
              'drawer-content fixed z-50 glass-modal-content overflow-y-auto',
              drawerPositionClasses[position],
              drawerSizeClasses[size],
              'shadow-2xl'
            )}
            initial={position === 'left' ? { x: -300 } : position === 'right' ? { x: 300 } : { y: 300 }}
            animate={{ x: 0, y: 0 }}
            exit={position === 'left' ? { x: -300 } : position === 'right' ? { x: 300 } : { y: 300 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? 'drawer-title' : undefined}
          >
            {(title || showCloseButton) && (
              <div className="flex items-start justify-between gap-4 p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur supports-[backdrop-filter]:bg-glass-bg/95 z-10">
                <div className="flex-1">
                  {title && (
                    <h2 id="drawer-title" className="text-xl font-bold text-primary glass-text-wrapper">
                      {title}
                    </h2>
                  )}
                </div>
                {showCloseButton && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-shrink-0 p-2 rounded-xl text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                    aria-label="Close drawer"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>
            )}
            
            <div className="p-4 max-h-[calc(100vh-120px)] overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};