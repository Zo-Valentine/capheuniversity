import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_COURSE, getProgress } from '@caphe/api-client';
import styles from './ProgressPage.module.css';

const CHAR_COLORS: Record<string, string> = {
  zoey: '#D96F91', ayden: '#1C6049', zari: '#D6A329', keito: '#3478B9',
};

export function ProgressPage() {
  const course = MOCK_COURSE;
  const [completedUnits, setCompletedUnits] = useState<Set<string>>(new Set());
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    getProgress(course.id)
      .then(prog => {
        if (prog?.completedUnits?.length) {
          setCompletedUnits(new Set(prog.completedUnits as string[]));
          setPercent(prog.percentComplete ?? 0);
        }
      })
      .catch(() => {});
  }, [course.id]);

  const completedCount = completedUnits.size;

  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Progress</h1>
        <p className={styles.subtitle}>Caphè Financial Literacy LMS · {course.code}</p>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.courseCode}>{course.code}</div>
          <h2 className={styles.courseTitle}>{course.title}</h2>
          <div className={styles.progressRow}>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${percent}%` }} />
            </div>
            <span className={styles.progressText}>{completedCount}/{course.units.length} units · {percent}%</span>
          </div>
        </div>
        <div className={styles.units}>
          {course.units.map(unit => (
            <div key={unit.id} className={styles.unitRow}>
              <div className={styles.unitDot} style={{ background: CHAR_COLORS[unit.character] }}>
                {completedUnits.has(unit.id) ? '✓' : unit.number}
              </div>
              <div className={styles.unitInfo}>
                <div className={styles.unitTitle}>{unit.title}</div>
                <div className={styles.unitMeta}>{unit.duration} · {unit.questions.length} questions · with {unit.character}</div>
              </div>
              <div className={completedUnits.has(unit.id) ? styles.unitStatusDone : styles.unitStatus}>
                {completedUnits.has(unit.id) ? 'Completed' : 'Not started'}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.cardFooter}>
          <Link to={`/learn/classroom/${course.id}`} className={styles.continueBtn}>
            {completedCount > 0 ? 'Continue learning →' : 'Start learning →'}
          </Link>
        </div>
      </div>

      <div className={styles.note}>
        Progress syncs to Moodle automatically.
      </div>
    </main>
  );
}
