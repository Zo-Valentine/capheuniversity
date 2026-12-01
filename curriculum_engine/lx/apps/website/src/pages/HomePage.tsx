import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.logoMark}>Cᴴ</div>
        <h1 className={styles.title}>Caphè University</h1>
        <p className={styles.subtitle}>Financial Literacy Learning Systems</p>
        <div className={styles.actions}>
          <Link to="/curriculum" className={styles.btnPrimary}>View curriculum →</Link>
          <a href="http://localhost:5174/learn" className={styles.btnOutline}>Enter learning app</a>
        </div>
      </header>
    </main>
  );
}
