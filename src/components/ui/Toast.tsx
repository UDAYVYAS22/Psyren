/* ==========================================================================
   Toast Component
   ============================================================================ */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
  persistent?: boolean;
}

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  maxVisible?: number;
  className?: string;
}

const positionClasses = {
  'top-right': 'fixed top-4 right-4',
  'top-left': 'fixed top-4 left-4',
  'bottom-right': 'fixed bottom-4 right-4',
  'bottom-left': 'fixed bottom-4 left-4',
  'top-center': 'fixed top-4 left-1/2 -translate-x-1/2',
  'bottom-center': 'fixed bottom-4 left-1/2 -translate-x-1/2',
};

const typeConfig = {
  success: { icon: CheckCircle, color: 'text-accent-success', bg: 'bg-accent-success/10', border: 'border-accent-success/30' },
  error: { icon: AlertCircle, color: 'text-accent-alert', bg: 'bg-accent-alert/10', border: 'border-accent-alert/30' },
  warning: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  info: { icon: Info, color: 'text-accent-water', bg: 'bg-accent-water/10', border: 'border-accent-water/30' },
};

export const ToastContainer = ({
  toasts,
  onRemove,
  position = 'top-right',
  maxVisible = 5,
  className,
}: ToastContainerProps) => {
  const visibleToasts = toasts.slice(-maxVisible);

  return (
    <div
      className={cn(
        'toast-container flex flex-col gap-2 z-[100] pointer-events-none',
        positionClasses[position],
        className
      )}
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence>
        {visibleToasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface ToastProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

const Toast = ({ toast, onRemove }: ToastProps) => {
  const config = typeConfig[toast.type];
  const Icon = config.icon;
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (toast.persistent || !toast.duration) return;

    const interval = setInterval(() => {
      setProgress(prev => Math.max(0, prev - (100 / (toast.duration || 5000) * 50)));
    }, 50);

    return () => clearInterval(interval);
  }, [toast.duration]);

  const handleClose = () => onRemove(toast.id);
  const handleAction = () => {
    toast.action?.onClick();
    onRemove(toast.id);
  };

  return (
    <motion.div
      className={cn(
        'toast glass-toast flex items-start gap-3 pointer-events-auto',
        config.bg,
        config.border,
        'rounded-xl shadow-lg border',
        'min-w-[300px] max-w-md'
      )}
      initial={{ opacity: 0, x: 300, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      role="alert"
      aria-live="assertive"
    >
      <div className={cn('flex-shrink-0 pt-0.5', config.color)}>
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-primary glass-text-wrapper">{toast.title}</p>
        {toast.message && (
          <p className="mt-1 text-sm text-muted glass-text-wrapper">{toast.message}</p>
        )}
        {toast.action && (
          <button
            type="button"
            onClick={handleAction}
            className="mt-2 text-sm font-semibold text-accent-water hover:underline"
          >
            {toast.action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleClose}
        className="flex-shrink-0 p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Progress Bar */}
      {!toast.persistent && toast.duration && (
        <motion.div
          className="absolute bottom-0 left-0 h-1 rounded-b-xl"
          style={{ backgroundColor: config.color.replace('text-', 'bg-').replace('/10', '') }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: toast.duration, ease: 'linear' }}
        />
      )}
    </motion.div>
  );
};

/* ==========================================================================
   Toast Hook
   ============================================================================ */

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID();
    const newToast: Toast = { ...toast, id };
    setToasts(prev => [...prev, newToast]);
    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  // Convenience methods
  const success = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    return addToast({ type: 'success', title, message, ...options });
  }, [addToast]);

  const error = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    return addToast({ type: 'error', title, message, ...options });
  }, [addToast]);

  const warning = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    return addToast({ type: 'warning', title, message, ...options });
  }, [addToast]);

  const info = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    return addToast({ type: 'info', title, message, ...options });
  }, [addToast]);

  return {
    toasts,
    addToast,
    removeToast,
    clearToasts,
    success,
    error,
    warning,
    info,
  };
}

/* ==========================================================================
   ToastProvider (for context)
   ============================================================================ */

import { createContext, useContext, ReactNode } from 'react';

const ToastContext = createContext<ReturnType<typeof useToast> | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return context;
}