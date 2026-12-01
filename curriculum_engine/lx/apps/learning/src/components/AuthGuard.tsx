import { useState, useEffect, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const USE_MOCK = (import.meta as ImportMeta).env?.['VITE_USE_MOCK'] !== 'false';
const API_BASE: string = (import.meta as ImportMeta).env?.['VITE_API_BASE'] ?? '';

interface AuthGuardProps {
  children: ReactNode;
}

/**
 * Wraps protected routes.
 * - In mock/dev mode (VITE_USE_MOCK !== 'false'): always passes through.
 * - In production: checks /health to confirm the session cookie is accepted
 *   by pinging /auth/session. Falls back to /login if not authenticated.
 *
 * Uses the HttpOnly session cookie set by /auth/role — no localStorage needed.
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const location = useLocation();
  const [status, setStatus] = useState<'checking' | 'ok' | 'unauth'>('checking');

  useEffect(() => {
    if (USE_MOCK) { setStatus('ok'); return; }

    fetch(`${API_BASE}/auth/session`, { credentials: 'include' })
      .then(r => setStatus(r.ok ? 'ok' : 'unauth'))
      .catch(() => setStatus('unauth'));
  }, []);

  if (USE_MOCK || status === 'ok') return <>{children}</>;
  if (status === 'checking') return null; // brief flicker guard

  return <Navigate to="/login" state={{ from: location }} replace />;
}
