import * as React from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastProps {
  toast: Toast;
  onClose: (id: string) => void;
}

const toastIcons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const toastStyles = {
  success: 'bg-gradient-to-r from-green-500/90 to-green-600/90 border-green-400/30',
  error: 'bg-gradient-to-r from-red-500/90 to-red-600/90 border-red-400/30',
  info: 'bg-gradient-to-r from-blue-500/90 to-blue-600/90 border-blue-400/30',
  warning: 'bg-gradient-to-r from-orange-500/90 to-orange-600/90 border-orange-400/30',
};

const iconStyles = {
  success: 'text-green-100',
  error: 'text-red-100',
  info: 'text-blue-100',
  warning: 'text-orange-100',
};

export function ToastItem({ toast, onClose }: ToastProps) {
  const Icon = toastIcons[toast.type];

  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onClose]);

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-lg border backdrop-blur-sm shadow-2xl',
        'animate-in slide-in-from-right-full duration-300',
        'min-w-[320px] max-w-md',
        toastStyles[toast.type]
      )}
    >
      <Icon className={cn('h-5 w-5 shrink-0 mt-0.5', iconStyles[toast.type])} />

      <div className="flex-1 min-w-0">
        {toast.title && (
          <h3 className="font-semibold text-white text-sm mb-1">{toast.title}</h3>
        )}
        <p className="text-white/90 text-sm">{toast.message}</p>
      </div>

      <button
        onClick={() => onClose(toast.id)}
        className="shrink-0 text-white/70 hover:text-white transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer({ toasts, onClose }: { toasts: Toast[]; onClose: (id: string) => void }) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onClose={onClose} />
        </div>
      ))}
    </div>
  );
}
