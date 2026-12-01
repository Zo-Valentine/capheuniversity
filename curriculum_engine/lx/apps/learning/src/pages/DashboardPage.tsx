import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_COURSE, SHELL_COURSES, getProgress } from '@caphe/api-client';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const [percent, setPercent] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    getProgress(MOCK_COURSE.id)
      .then(prog => {
        if (prog?.percentComplete > 0) {
          setPercent(prog.percentComplete);
          setStarted(true);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.eyebrow}>Caphè Financial Literacy LMS</div>
        <h1 className={styles.title}>Your Learning Dashboard</h1>
        <p className={styles.subtitle}>Continue building your financial skills.</p>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Enrolled Courses</h2>
        <div className={styles.courseGrid}>
          <div className={styles.courseCard}>
            <div className={styles.courseCode}>{MOCK_COURSE.code}</div>
            <h3 className={styles.courseTitle}>{MOCK_COURSE.title}</h3>
            <p className={styles.courseSubtitle}>{MOCK_COURSE.subtitle}</p>
            <p className={styles.courseDesc}>{MOCK_COURSE.description}</p>
            {started && (
              <div className={styles.progressWrap}>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${percent}%` }} />
                </div>
                <span className={styles.progressMeta}>{percent}% complete</span>
              </div>
            )}
            <div className={styles.courseFooter}>
              <div className={styles.unitCount}>{MOCK_COURSE.units.length} units</div>
              <div className={styles.cardActions}>
                <Link to={`/learn/courses/${MOCK_COURSE.slug}`} className={styles.btnOutline}>
                  View outline
                </Link>
                <Link to={`/learn/classroom/${MOCK_COURSE.id}`} className={styles.btnPrimary}>
                  {started ? 'Continue →' : 'Start learning →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Coming Soon</h2>
        <div className={styles.courseGrid}>
          {SHELL_COURSES.map(shell => (
            <div key={shell.id} className={`${styles.courseCard} ${styles.courseCardShell}`}>
              <div className={styles.shellBadge}>Coming Soon</div>
              <div className={styles.courseCode}>{shell.code}</div>
              <h3 className={styles.courseTitle}>{shell.title}</h3>
              <p className={styles.courseSubtitle}>{shell.subtitle}</p>
              <p className={styles.courseDesc}>{shell.description}</p>
              <div className={styles.courseFooter}>
                <div className={styles.unitCount}>Available soon</div>
                <div className={styles.cardActions}>
                  <span className={styles.btnLocked}>Notify me</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
