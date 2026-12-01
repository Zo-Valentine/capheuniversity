import { MOCK_COURSE } from '@caphe/api-client';
import styles from './CurriculumPage.module.css';

const CHAR_COLORS: Record<string, string> = {
  zoey: '#D96F91', ayden: '#1C6049', zari: '#D6A329', keito: '#3478B9',
};
const CHAR_NAMES: Record<string, string> = {
  zoey: 'Zoey', ayden: 'Ayden', zari: 'Zari', keito: 'Keito',
};

export function CurriculumPage() {
  const LMS_URL = 'http://localhost:5174';

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>Caphè Financial Literacy LMS</div>
          <h1 className={styles.title}>Curriculum</h1>
          <p className={styles.subtitle}>
            Standards-aligned financial literacy courses for California educators and learners.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Available Courses</h2>
          <span className={styles.badge}>1 course · AB 2927 aligned</span>
        </div>

        <div className={styles.courseCard}>
          <div className={styles.courseHeader}>
            <div className={styles.courseCode}>{MOCK_COURSE.code}</div>
            <h3 className={styles.courseTitle}>{MOCK_COURSE.title}</h3>
            <p className={styles.courseSubtitle}>{MOCK_COURSE.subtitle}</p>
          </div>

          <p className={styles.courseDesc}>{MOCK_COURSE.description}</p>

          <div className={styles.unitGrid}>
            {MOCK_COURSE.units.map(unit => (
              <div key={unit.id} className={styles.unitChip}>
                <span className={styles.unitDot} style={{ background: CHAR_COLORS[unit.character] }} />
                <span>Unit {unit.number}: {unit.title}</span>
                <span className={styles.unitWith} style={{ color: CHAR_COLORS[unit.character] }}>
                  with {CHAR_NAMES[unit.character]}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.courseActions}>
            <a href={`${LMS_URL}/learn/classroom/${MOCK_COURSE.id}`} className={styles.startBtn}>
              Start learning →
            </a>
            <a href={`${LMS_URL}/learn/courses/${MOCK_COURSE.slug}`} className={styles.outlineBtn}>
              View outline
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
