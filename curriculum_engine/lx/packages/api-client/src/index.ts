export * from './types';
export { MOCK_COURSE, MOCK_LEARNER, SHELL_UNITS, SHELL_COURSES } from './mock';

const USE_MOCK = (import.meta as ImportMeta).env?.['VITE_USE_MOCK'] !== 'false';
const API_BASE: string = (import.meta as ImportMeta).env?.['VITE_API_BASE'] ?? '';

// ── Auth token storage ────────────────────────────────────────────────────────
const TOKEN_KEY = 'caphe_lx_token';

export function getStoredToken(): string | null {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function setStoredToken(token: string): void {
  try { localStorage.setItem(TOKEN_KEY, token); } catch { /* ignore */ }
}

export function clearStoredToken(): void {
  try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
}

const JSON_HEADERS: HeadersInit = { 'Content-Type': 'application/json' };

function authHeaders(): HeadersInit {
  const token = getStoredToken();
  return token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
    : JSON_HEADERS;
}

export async function validateToken(token: string): Promise<{ valid: boolean; user?: { id: number; username: string; fullname: string }; error?: string }> {
  const res = await fetch(`${API_BASE}/auth/validate`, {
    method: 'POST',
    headers: JSON_HEADERS,
    credentials: 'include',
    body: JSON.stringify({ token }),
  });
  if (!res.ok) throw new Error('Auth service unavailable');
  return res.json();
}

// ── Learning API ──────────────────────────────────────────────────────────────

export async function getCourse(slug: string) {
  if (USE_MOCK) {
    const { MOCK_COURSE } = await import('./mock');
    return MOCK_COURSE.slug === slug ? MOCK_COURSE : null;
  }
  const res = await fetch(`${API_BASE}/api/v1/learning/courses/${slug}`, {
    headers: authHeaders(),
    credentials: 'include',
  });
  if (!res.ok) throw new Error(`Failed to fetch course: ${slug}`);
  return res.json();
}

export async function getProgress(courseId: string) {
  if (USE_MOCK) {
    const { MOCK_LEARNER } = await import('./mock');
    return MOCK_LEARNER.progress[courseId] ?? null;
  }
  const res = await fetch(`${API_BASE}/api/v1/learning/me/progress/${courseId}`, {
    headers: authHeaders(),
    credentials: 'include',
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) throw new Error(`Failed to fetch progress: ${courseId}`);
  return res.json();
}

export async function completeUnit(courseId: string, unitId: string) {
  if (USE_MOCK) return { ok: true };
  const res = await fetch(`${API_BASE}/api/v1/learning/activities/${unitId}/complete`, {
    method: 'POST',
    headers: authHeaders(),
    credentials: 'include',
    body: JSON.stringify({ courseId }),
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) throw new Error('Failed to record completion');
  return res.json();
}

export async function submitPreAssessment(courseId: string, score: number, total: number) {
  if (USE_MOCK) return { ok: true, score, total };
  const res = await fetch(`${API_BASE}/api/v1/learning/me/pre-assessment/submit`, {
    method: 'POST',
    headers: authHeaders(),
    credentials: 'include',
    body: JSON.stringify({ course_id: courseId, score, total }),
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) throw new Error('Failed to submit pre-assessment');
  return res.json();
}

export async function getPreAssessment(courseId: string) {
  if (USE_MOCK) return { completed: false };
  const res = await fetch(`${API_BASE}/api/v1/learning/me/pre-assessment/${courseId}`, {
    headers: authHeaders(),
    credentials: 'include',
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) return { completed: false };
  return res.json();
}

export async function submitExitTicket(unitId: string, score: number, total: number) {
  if (USE_MOCK) return { ok: true, unit_id: unitId, score, total };
  const res = await fetch(`${API_BASE}/api/v1/learning/activities/${unitId}/exit-ticket`, {
    method: 'POST',
    headers: authHeaders(),
    credentials: 'include',
    body: JSON.stringify({ score, total }),
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) throw new Error('Failed to submit exit ticket');
  return res.json();
}

export async function submitCapstone(courseId: string, monthlyIncome: number, budget: Record<string, number>) {
  if (USE_MOCK) return { ok: true };
  const res = await fetch(`${API_BASE}/api/v1/learning/me/capstone/submit`, {
    method: 'POST',
    headers: authHeaders(),
    credentials: 'include',
    body: JSON.stringify({ course_id: courseId, monthly_income: monthlyIncome, budget }),
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) throw new Error('Failed to submit capstone');
  return res.json();
}

export async function getCapstone(courseId: string) {
  if (USE_MOCK) return { completed: false };
  const res = await fetch(`${API_BASE}/api/v1/learning/me/capstone/${courseId}`, {
    headers: authHeaders(),
    credentials: 'include',
  });
  if (res.status === 401) { clearStoredToken(); throw new Error('AUTH_REQUIRED'); }
  if (!res.ok) return { completed: false };
  return res.json();
}
