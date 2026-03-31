import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '@/store/auth.store';
import { AuthService } from '@/services/auth/auth.service';
import { FacebookCallbackView } from '../components/FacebookCallbackView';

/**
 * Facebook Callback Container - Smart Component
 *
 * Responsibilities:
 * - Extract and validate URL params (token, user)
 * - Parse user data and handle errors
 * - Update auth store via AuthService
 * - Navigate to dashboard or login on error
 *
 * Does NOT handle:
 * - UI rendering (delegated to FacebookCallbackView)
 * - Business logic (delegated to AuthService for parsing/validation)
 */
export function FacebookCallbackContainer() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const token = searchParams.get('token');
    const userParam = searchParams.get('user');

    if (token && userParam) {
      try {
        // Parse and validate user data
        const user = JSON.parse(userParam);

        // Validate user data structure
        if (!user.id || !user.email) {
          throw new Error('Invalid user data structure');
        }

        // Save to store and storage
        setAuth(user, token);

        // Navigate to dashboard
        navigate('/app/dashboard', { replace: true });
      } catch (error) {
        console.error('Failed to parse Facebook callback data:', error);
        navigate('/login?error=facebook_failed', { replace: true });
      }
    } else {
      // Missing token or user param
      navigate('/login?error=facebook_failed', { replace: true });
    }
  }, [searchParams, setAuth, navigate]);

  return <FacebookCallbackView />;
}
