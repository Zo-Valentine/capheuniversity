import { Link, useParams } from 'react-router-dom';
import { MOCK_COURSE, SHELL_UNITS } from '@caphe/api-client';
import styles from './CoursePage.module.css';

const CHAR_COLORS: Record<string, string> = {
  zoey: '#D96F91', ayden: '#1C6049', zari: '#D6A329', keito: '#3478B9',
};

function charPortraitSrc(character: string, pose = 'idle') {
  return `/characters/${character}/poses/${pose}.webp`;
}

export function CoursePage() {
  const { slug } = useParams();
  const course = slug === MOCK_COURSE.slug ? MOCK_COURSE : null;

  if (!course) return (
    <main className={styles.page}>
      <p>Course not found.</p>
      <Link to="/learn">← Back to dashboard</Link>
    </main>
  );

  const allUnits = [...course.units, ...SHELL_UNITS];

  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/learn">Dashboard</Link> / {course.title}
      </div>

      <header className={styles.header}>
        <div className={styles.code}>{course.code}</div>
        <h1 className={styles.title}>{course.title}</h1>
        <p className={styles.subtitle}>{course.subtitle}</p>
        <p className={styles.desc}>{course.description}</p>
        <Link to={`/learn/classroom/${course.id}`} className={styles.startBtn}>
          Begin course →
        </Link>
      </header>

      <section className={styles.outline}>
        <h2 className={styles.outlineLabel}>Course Units</h2>
        <div className={styles.units}>
          {allUnits.map((unit) => (
            <div key={unit.id} className={`${styles.unit}${unit.locked ? ` ${styles.unitLocked}` : ''}`}>
              <div
                className={styles.unitAccent}
                style={{ background: unit.locked ? 'var(--color-border)' : CHAR_COLORS[unit.character] }}
              />
              <div className={styles.unitBody}>
                <div className={styles.unitMeta}>
                  <span className={styles.unitNum}>Unit {unit.number}</span>
                  {!unit.locked && (
                    <>
                      <span className={styles.unitDuration}>{unit.duration}</span>
                      <span className={styles.unitChar} style={{ color: CHAR_COLORS[unit.character] }}>
                        with {unit.character.charAt(0).toUpperCase() + unit.character.slice(1)}
                      </span>
                    </>
                  )}
                  {unit.locked && <span className={styles.unitComingSoon}>Coming soon</span>}
                </div>
                <h3 className={styles.unitTitle}>{unit.title}</h3>
                <p className={styles.unitIntro}>{unit.intro}</p>
                {!unit.locked && (
                  <div className={styles.unitQuestions}>{unit.questions.length} questions</div>
                )}
              </div>

              {/* Character portrait — live units only */}
              {!unit.locked && (
                <div
                  className={styles.unitPortrait}
                  style={{ '--portrait-accent': CHAR_COLORS[unit.character] } as React.CSSProperties}
                >
                  <img
                    src={charPortraitSrc(unit.character)}
                    alt={unit.character}
                    className={styles.unitPortraitImg}
                    draggable={false}
                  />
                </div>
              )}

              {unit.locked && <div className={styles.lockIcon}>🔒</div>}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
