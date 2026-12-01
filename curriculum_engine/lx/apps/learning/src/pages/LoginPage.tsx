import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './LoginPage.module.css';

const API_BASE: string = (import.meta as ImportMeta).env?.['VITE_API_BASE'] ?? '';

type Role = 'student' | 'educator' | 'admin';

const ROLES: { id: Role; label: string; description: string; icon: string }[] = [
  {
    id: 'student',
    label: 'Student',
    description: 'Access your coursework and track your progress.',
    icon: '📚',
  },
  {
    id: 'educator',
    label: 'Educator',
    description: 'Review course content and student progress.',
    icon: '🎓',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'Platform administration and reporting.',
    icon: '⚙️',
  },
];

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/learn';

  const [loading, setLoading] = useState<Role | null>(null);
  const [error, setError] = useState('');

  async function handleRole(role: Role) {
    setLoading(role);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/auth/role`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',           // receive + send HttpOnly cookie
        body: JSON.stringify({ role }),
      });
      const data = await res.json();
      if (data.valid) {
        // Session cookie is set by the server — just redirect
        navigate(from, { replace: true });
      } else {
        setError(data.error ?? 'Could not start session. Please try again.');
      }
    } catch {
      setError('Could not reach the server. Make sure the API is running.');
    } finally {
      setLoading(null);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoRow}>
          <span className={styles.logoMark}>Cᴴ</span>
          <span className={styles.logoText}>Caphè <em>Learning</em></span>
        </div>

        <h1 className={styles.heading}>Welcome</h1>
        <p className={styles.sub}>
          Choose your role to continue.
        </p>

        <div className={styles.roleGrid}>
          {ROLES.map(r => (
            <button
              key={r.id}
              className={`${styles.roleCard} ${loading === r.id ? styles.roleCardLoading : ''}`}
              onClick={() => handleRole(r.id)}
              disabled={!!loading}
              aria-busy={loading === r.id}
            >
              <span className={styles.roleIcon} aria-hidden="true">{r.icon}</span>
              <span className={styles.roleLabel}>{r.label}</span>
              <span className={styles.roleDesc}>{r.description}</span>
              {loading === r.id && <span className={styles.roleSpinner} aria-hidden="true" />}
            </button>
          ))}
        </div>

        {error && (
          <p className={styles.error} role="alert">{error}</p>
        )}

        <p className={styles.hint}>
          Caphè University · Pilot Access · 2026–2027
        </p>
      </div>
    </main>
  );
}
