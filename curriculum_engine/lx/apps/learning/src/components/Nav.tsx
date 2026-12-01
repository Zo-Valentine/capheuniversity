import { NavLink, useNavigate } from 'react-router-dom';
import { clearStoredToken, getStoredToken } from '@caphe/api-client';
import styles from './Nav.module.css';

const USE_MOCK = (import.meta as ImportMeta).env?.['VITE_USE_MOCK'] !== 'false';

export function Nav() {
  const navigate = useNavigate();
  const isAuthenticated = USE_MOCK || !!getStoredToken();

  function handleSignOut() {
    clearStoredToken();
    navigate('/login', { replace: true });
  }

  return (
    <header className={styles.nav}>
      <NavLink to="/learn" className={styles.brand}>
        <span className={styles.logoMark}>Cᴴ</span>
        <span className={styles.logoText}>Caphè <em>Learning</em></span>
      </NavLink>
      <nav className={styles.links}>
        <NavLink to="/learn" end className={({ isActive }: { isActive: boolean }) => isActive ? styles.active : ''}>Dashboard</NavLink>
        <NavLink to="/learn/progress" className={({ isActive }: { isActive: boolean }) => isActive ? styles.active : ''}>Progress</NavLink>
        <a href="https://capheuniversity.tech" target="_blank" rel="noopener" className={styles.external}>
          capheuniversity.tech ↗
        </a>
        {isAuthenticated && !USE_MOCK && (
          <button className={styles.signOut} onClick={handleSignOut}>
            Sign out
          </button>
        )}
      </nav>
    </header>
  );
}
