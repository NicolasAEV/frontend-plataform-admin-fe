import { Loader2 } from 'lucide-react';

/**
 * Facebook Callback View - Presentational Component
 *
 * Responsibilities:
 * - Render loading UI while processing Facebook OAuth callback
 *
 * Does NOT handle:
 * - URL param parsing
 * - Navigation logic
 * - Auth state management
 */
export function FacebookCallbackView() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
        <p className="text-slate-300">Procesando inicio de sesión con Facebook...</p>
      </div>
    </div>
  );
}
