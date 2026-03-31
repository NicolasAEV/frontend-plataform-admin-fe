import * as React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from './button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
  onConfirm: () => void;
  onCancel: () => void;
}

const variantStyles = {
  danger: {
    icon: 'text-orange-400',
    gradient: 'from-orange-500/5 to-orange-600/5',
    button: 'bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30',
  },
  warning: {
    icon: 'text-orange-400',
    gradient: 'from-orange-500/5 to-orange-600/5',
    button: 'bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30',
  },
  info: {
    icon: 'text-orange-400',
    gradient: 'from-orange-500/5 to-orange-600/5',
    button: 'bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30',
  },
};

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  variant = 'warning',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!open) return null;

  const styles = variantStyles[variant];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <button
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 cursor-default"
        onClick={onCancel}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onCancel();
        }}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-md animate-in zoom-in-95 duration-200">
        <div className="bg-slate-800/95 backdrop-blur-sm border-0 rounded-lg shadow-2xl">
          {/* Header with gradient background */}
          <div className={`bg-linear-to-r ${styles.gradient} p-6`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="shrink-0 mt-1">
                  <AlertTriangle className={`h-6 w-6 ${styles.icon}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
                  <p className="text-slate-300 text-sm leading-relaxed">{message}</p>
                </div>
              </div>
              <button
                onClick={onCancel}
                className="shrink-0 text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 flex gap-3 justify-end bg-slate-800/50">
            <Button
              onClick={onCancel}
              variant="outline"
              className="border-0 bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {cancelLabel}
            </Button>
            <Button
              onClick={() => {
                onConfirm();
                onCancel();
              }}
              className={styles.button}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
