import { useMemo, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CharacterEngine, CharacterStage, handleLessonCharacterEvent } from '@caphe/character-engine';
import { getCourse, getProgress, completeUnit, getPreAssessment, submitPreAssessment, submitExitTicket, MOCK_COURSE } from '@caphe/api-client';
import type { Course, CourseUnit, Question } from '@caphe/api-client';
import styles from './ClassroomPage.module.css';

type Phase = 'pre-assessment' | 'intro' | 'activity' | 'exit-ticket' | 'unit-complete' | 'course-complete';

const CHAR_COLORS: Record<string, string> = {
  zoey: '#D96F91', ayden: '#1C6049', zari: '#D6A329', keito: '#3478B9', kammy: '#C85E3A',
};

export function ClassroomPage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const slug = courseId === MOCK_COURSE.id ? MOCK_COURSE.slug : courseId ?? '';
    getCourse(slug)
      .then(c => setCourse(c))
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [courseId]);

  const engine = useMemo(() => new CharacterEngine(), []);
  const [unitIndex, setUnitIndex]       = useState(0);
  const [phase, setPhase]               = useState<Phase>('pre-assessment');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected]         = useState<number | null>(null);
  const [submitted, setSubmitted]       = useState(false);
  const [completedUnits, setCompleted]  = useState<Set<number>>(new Set());
  // pre-assessment
  const [preAssessmentDone, setPreAssessmentDone] = useState(false);
  const [preScore, setPreScore]         = useState(0);
  // exit ticket
  const [exitTicketIndex, setExitTicketIndex] = useState(0);
  const [exitSelected, setExitSelected] = useState<number | null>(null);
  const [exitSubmitted, setExitSubmitted] = useState(false);
  const [exitScore, setExitScore]       = useState(0);

  const unit: CourseUnit | undefined = course?.units[unitIndex];

  // Restore persisted progress after the course loads
  useEffect(() => {
    if (!course) return;

    // Check if pre-assessment was already completed; if so, skip straight to intro
    getPreAssessment(course.id)
      .then(pa => {
        if (pa?.completed) {
          setPreAssessmentDone(true);
          setPhase('intro');
        }
      })
      .catch(() => { /* best-effort */ });

    getProgress(course.id)
      .then(prog => {
        if (prog?.completedUnits?.length) {
          const idxSet = new Set<number>(
            (prog.completedUnits as string[])
              .map(uid => course.units.findIndex((u: CourseUnit) => u.id === uid))
              .filter(i => i !== -1)
          );
          setCompleted(idxSet);
          // Returning learner — skip pre-assessment
          setPreAssessmentDone(true);
          setPhase('intro');
        }
      })
      .catch(() => { /* best-effort — React state stays at empty set */ });
  }, [course]);

  useEffect(() => {
    if (unit) {
      engine.setCharacter(unit.character as any);
      handleLessonCharacterEvent(engine, { type: 'lesson.started' });
    }
    return () => { /* cleanup handled in dispose */ };
  }, [unitIndex, unit, engine]);

  useEffect(() => {
    return () => engine.dispose();
  }, [engine]);

  if (loading) return (
    <main className={styles.error} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--caphe-fog)', fontSize: 'var(--text-sm)' }}>Loading course…</p>
    </main>
  );

  if (!course || !unit) return (
    <main className={styles.error}>
      <p>Course not found.</p>
      <Link to="/learn">← Back to dashboard</Link>
    </main>
  );

  const question: Question | undefined = unit.questions[questionIndex];
  const accentColor = CHAR_COLORS[unit.character];
  const isLastQuestion = questionIndex === unit.questions.length - 1;
  if (phase === 'activity' && question == null) return null;
  const isLastUnit     = unitIndex === course.units.length - 1;

  function handlePreAssessmentFinish(score: number) {
    if (course) {
      const pa = course.preAssessment;
      submitPreAssessment(course.id, score, pa?.questions.length ?? 5).catch(() => { /* best-effort */ });
    }
    setPreAssessmentDone(true);
    setPhase('intro');
    setQuestionIndex(0);
    setSelected(null);
    setSubmitted(false);
  }

  function handleStart() {
    setPhase('activity');
    setQuestionIndex(0);
    setSelected(null);
    setSubmitted(false);
    handleLessonCharacterEvent(engine, { type: 'unit.started' });
  }

  function handleSelect(idx: number) {
    if (submitted) return;
    setSelected(idx);
  }

  function handleSubmit() {
    if (selected === null || question == null) return;
    setSubmitted(true);
    const isCorrect = selected === question.correct;
    handleLessonCharacterEvent(engine, { type: isCorrect ? 'answer.correct' : 'answer.incorrect' });
  }

  function handleNext() {
    if (!isLastQuestion) {
      setQuestionIndex((q: number) => q + 1);
      setSelected(null);
      setSubmitted(false);
      handleLessonCharacterEvent(engine, { type: 'question.next' });
    } else {
      handleLessonCharacterEvent(engine, { type: 'activity.completed' });
      // Enter exit-ticket phase if unit has one
      if (unit?.exitTicket?.questions.length) {
        setPhase('exit-ticket');
        setExitTicketIndex(0);
        setExitSelected(null);
        setExitSubmitted(false);
        setExitScore(0);
      } else {
        setCompleted((prev: Set<number>) => new Set([...prev, unitIndex]));
        setPhase('unit-complete');
        if (course && unit) {
          completeUnit(course.id, unit.id).catch(() => { /* best-effort */ });
        }
      }
    }
  }

  function handleExitSelect(idx: number) {
    if (exitSubmitted) return;
    setExitSelected(idx);
  }

  function handleExitSubmit() {
    if (exitSelected === null || !unit?.exitTicket) return;
    const q = unit.exitTicket.questions[exitTicketIndex];
    const correct = exitSelected === q.correct;
    setExitSubmitted(true);
    if (correct) setExitScore((s: number) => s + 1);
  }

  function handleExitNext() {
    if (!unit?.exitTicket) return;
    const isLast = exitTicketIndex === unit.exitTicket.questions.length - 1;
    if (!isLast) {
      setExitTicketIndex((i: number) => i + 1);
      setExitSelected(null);
      setExitSubmitted(false);
    } else {
      const finalScore = exitScore + (exitSelected === unit.exitTicket.questions[exitTicketIndex].correct ? 1 : 0);
      if (course && unit) {
        submitExitTicket(unit.id, finalScore, unit.exitTicket.questions.length).catch(() => { /* best-effort */ });
        completeUnit(course.id, unit.id).catch(() => { /* best-effort */ });
      }
      setCompleted((prev: Set<number>) => new Set([...prev, unitIndex]));
      setPhase('unit-complete');
    }
  }

  function handleNextUnit() {
    if (isLastUnit) {
      handleLessonCharacterEvent(engine, { type: 'lesson.completed' });
      setPhase('course-complete');
    } else {
      setUnitIndex((u: number) => u + 1);
      setPhase('intro');
      setQuestionIndex(0);
      setSelected(null);
      setSubmitted(false);
    }
  }

  // Pre-assessment rendered separately — before unit layout
  if (phase === 'pre-assessment' && course?.preAssessment && !preAssessmentDone) {
    const pa = course.preAssessment;
    const paQuestion = pa.questions[questionIndex];
    const paIsLast = questionIndex === pa.questions.length - 1;
    return (
      <div className={styles.classroom}>
        <aside className={styles.stage} style={{ '--unit-accent': '#5B6B8A' } as React.CSSProperties}>
          <div className={styles.stageInner}>
            <CharacterStage characterId={pa.character as any} engine={engine} />
          </div>
        </aside>
        <main className={styles.content}>
          <div className={styles.contentHeader}>
            <div className={styles.unitBadge} style={{ color: '#5B6B8A' }}>Pre-Assessment</div>
            <h1 className={styles.lessonTitle}>{pa.title}</h1>
          </div>
          {questionIndex === 0 && !submitted ? (
            <div className={styles.introPanel}>
              <p className={styles.introText}>{pa.description}</p>
              <div className={styles.introMeta}>
                <span>{pa.questions.length} questions</span>
                <span>·</span>
                <span>Your answers don't affect your grade</span>
              </div>
              <button className={styles.startBtn} style={{ background: '#5B6B8A' }}
                onClick={() => setSubmitted(false)}>
                Begin →
              </button>
            </div>
          ) : (
            <div className={styles.activityPanel}>
              <div className={styles.questionProgress}>
                Question {questionIndex + 1} of {pa.questions.length}
              </div>
              <p className={styles.questionText}>{paQuestion.text}</p>
              <div className={styles.options}>
                {paQuestion.options.map((opt, i) => {
                  let cls = styles.option;
                  if (submitted) {
                    if (i === paQuestion.correct) cls = `${styles.option} ${styles.optionCorrect}`;
                    else if (i === selected) cls = `${styles.option} ${styles.optionWrong}`;
                  } else if (i === selected) cls = `${styles.option} ${styles.optionSelected}`;
                  return (
                    <button key={i} className={cls} onClick={() => { if (!submitted) setSelected(i); }} disabled={submitted}>
                      <span className={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div className={`${styles.explanation} ${selected === paQuestion.correct ? styles.explanationCorrect : styles.explanationIncorrect}`}>
                  <strong>{selected === paQuestion.correct ? 'Correct!' : 'Not quite —'}</strong> {paQuestion.explanation}
                </div>
              )}
              <div className={styles.activityActions}>
                {!submitted ? (
                  <button className={styles.submitBtn} style={{ background: '#5B6B8A' }}
                    disabled={selected === null}
                    onClick={() => setSubmitted(true)}>
                    Submit answer
                  </button>
                ) : (
                  <button className={styles.nextBtn} style={{ background: '#5B6B8A' }}
                    onClick={() => {
                      const wasCorrect = selected === paQuestion.correct;
                      const newScore = preScore + (wasCorrect ? 1 : 0);
                      if (paIsLast) {
                        handlePreAssessmentFinish(newScore);
                      } else {
                        setPreScore(newScore);
                        setQuestionIndex(q => q + 1);
                        setSelected(null);
                        setSubmitted(false);
                      }
                    }}>
                    {paIsLast ? 'Start course →' : 'Next question →'}
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarLabel}>What's ahead</div>
          <nav className={styles.unitNav}>
            {course.units.map((u, i) => (
              <div key={u.id} className={styles.unitItem} style={{ opacity: 0.5, cursor: 'default' }}>
                <span className={styles.unitDot}>{i + 1}</span>
                <span className={styles.unitItemTitle}>{u.title}</span>
              </div>
            ))}
          </nav>
        </aside>
      </div>
    );
  }

  return (
    <div className={styles.classroom}>

      {/* ── Character stage (left) ── */}
      <aside className={styles.stage} style={{ '--unit-accent': accentColor } as React.CSSProperties}>
        <div className={styles.stageInner}>
          <CharacterStage characterId={unit.character as any} engine={engine} />
        </div>
      </aside>

      {/* ── Lesson content (center) ── */}
      <main className={styles.content}>
        <div className={styles.contentHeader}>
          <div className={styles.unitBadge} style={{ color: accentColor }}>
            Unit {unit.number} of {course.units.length}
          </div>
          <h1 className={styles.lessonTitle}>{unit.title}</h1>
        </div>

        {/* INTRO */}
        {phase === 'intro' && (
          <div className={styles.introPanel}>
            <p className={styles.introText}>{unit.intro}</p>
            <div className={styles.introMeta}>
              <span>{unit.questions.length} questions</span>
              <span>·</span>
              <span>{unit.duration}</span>
            </div>
            <button className={styles.startBtn} style={{ background: accentColor }} onClick={handleStart}>
              Start unit →
            </button>
          </div>
        )}

        {/* ACTIVITY */}
        {phase === 'activity' && question != null && (
          <div className={styles.activityPanel}>
            <div className={styles.questionProgress}>
              Question {questionIndex + 1} of {unit.questions.length}
            </div>
            <p className={styles.questionText}>{question.text}</p>

            <div className={styles.options}>
              {question.options.map((opt, i) => {
                let optClass = styles.option;
                if (submitted) {
                  if (i === question.correct) optClass = `${styles.option} ${styles.optionCorrect}`;
                  else if (i === selected)    optClass = `${styles.option} ${styles.optionWrong}`;
                } else if (i === selected) {
                  optClass = `${styles.option} ${styles.optionSelected}`;
                }
                return (
                  <button key={i} className={optClass} onClick={() => handleSelect(i)} disabled={submitted}>
                    <span className={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className={`${styles.explanation} ${selected === question.correct ? styles.explanationCorrect : styles.explanationIncorrect}`}>
                <strong>{selected === question.correct ? 'Correct!' : 'Not quite —'}</strong> {question.explanation}
              </div>
            )}

            <div className={styles.activityActions}>
              {!submitted ? (
                <button
                  className={styles.submitBtn}
                  style={{ background: accentColor }}
                  disabled={selected === null}
                  onClick={handleSubmit}
                >
                  Submit answer
                </button>
              ) : (
                <button className={styles.nextBtn} style={{ background: accentColor }} onClick={handleNext}>
                  {isLastQuestion ? 'Complete unit →' : 'Next question →'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* EXIT TICKET */}
        {phase === 'exit-ticket' && unit.exitTicket && (() => {
          const etQ = unit.exitTicket.questions[exitTicketIndex];
          const etIsLast = exitTicketIndex === unit.exitTicket.questions.length - 1;
          return (
            <div className={styles.activityPanel}>
              <div className={styles.questionProgress} style={{ color: accentColor }}>
                Exit ticket · {exitTicketIndex + 1} of {unit.exitTicket.questions.length}
              </div>
              <p className={styles.questionText}>{etQ.text}</p>
              <div className={styles.options}>
                {etQ.options.map((opt, i) => {
                  let cls = styles.option;
                  if (exitSubmitted) {
                    if (i === etQ.correct) cls = `${styles.option} ${styles.optionCorrect}`;
                    else if (i === exitSelected) cls = `${styles.option} ${styles.optionWrong}`;
                  } else if (i === exitSelected) cls = `${styles.option} ${styles.optionSelected}`;
                  return (
                    <button key={i} className={cls} onClick={() => handleExitSelect(i)} disabled={exitSubmitted}>
                      <span className={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {exitSubmitted && (
                <div className={`${styles.explanation} ${exitSelected === etQ.correct ? styles.explanationCorrect : styles.explanationIncorrect}`}>
                  <strong>{exitSelected === etQ.correct ? 'Correct!' : 'Not quite —'}</strong> {etQ.explanation}
                </div>
              )}
              <div className={styles.activityActions}>
                {!exitSubmitted ? (
                  <button className={styles.submitBtn} style={{ background: accentColor }}
                    disabled={exitSelected === null} onClick={handleExitSubmit}>
                    Submit answer
                  </button>
                ) : (
                  <button className={styles.nextBtn} style={{ background: accentColor }} onClick={handleExitNext}>
                    {etIsLast ? 'Complete unit →' : 'Next →'}
                  </button>
                )}
              </div>
            </div>
          );
        })()}

        {/* UNIT COMPLETE */}
        {phase === 'unit-complete' && (
          <div className={styles.completePanel}>
            <div className={styles.completeIcon} style={{ background: accentColor }}>✓</div>
            <h2 className={styles.completeTitle}>Unit {unit.number} complete!</h2>
            <p className={styles.completeDesc}>
              {isLastUnit
                ? 'You\'ve reached the final unit. Ready to finish the course?'
                : `Next up: ${course.units[unitIndex + 1].title}`}
            </p>
            <button className={styles.startBtn} style={{ background: accentColor }} onClick={handleNextUnit}>
              {isLastUnit ? 'Finish course →' : 'Next unit →'}
            </button>
          </div>
        )}

        {/* COURSE COMPLETE */}
        {phase === 'course-complete' && (
          <div className={styles.completePanel}>
            <div className={styles.completeIcon} style={{ background: 'var(--caphe-forest)' }}>★</div>
            <h2 className={styles.completeTitle}>Course complete!</h2>
            <p className={styles.completeDesc}>
              You've completed <strong>{course.title}</strong>. All {course.units.length} units finished.
            </p>
            {course.capstone && (
              <p className={styles.completeDesc} style={{ marginTop: '0.5rem', fontSize: 'var(--text-sm)' }}>
                One more step: build your 1-Year Budget Plan to earn your certificate.
              </p>
            )}
            <div className={styles.completeActions}>
              {course.capstone && (
                <Link
                  to={`/learn/classroom/${course.id}/capstone`}
                  className={styles.startBtn}
                  style={{ background: 'var(--caphe-forest)' }}
                >
                  Start Capstone →
                </Link>
              )}
              <Link to="/learn/progress" className={styles.startBtn} style={{ background: 'var(--caphe-forest)', opacity: course.capstone ? 0.7 : 1 }}>
                View progress →
              </Link>
              <Link to="/learn" className={styles.outlineBtn}>
                Back to dashboard
              </Link>
            </div>
          </div>
        )}
      </main>

      {/* ── Unit sidebar (right) ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLabel}>Course units</div>
        <nav className={styles.unitNav}>
          {course.units.map((u, i) => (
            <button
              key={u.id}
              className={`${styles.unitItem} ${i === unitIndex ? styles.unitActive : ''} ${completedUnits.has(i) ? styles.unitDone : ''}`}
              style={i === unitIndex ? { borderColor: CHAR_COLORS[u.character] } : undefined}
              onClick={() => { setUnitIndex(i); setPhase('intro'); setSelected(null); setSubmitted(false); }}
            >
              <span
                className={styles.unitDot}
                style={completedUnits.has(i) ? { background: CHAR_COLORS[u.character] } : i === unitIndex ? { borderColor: CHAR_COLORS[u.character] } : undefined}
              >
                {completedUnits.has(i) ? '✓' : i + 1}
              </span>
              <span className={styles.unitItemTitle}>{u.title}</span>
            </button>
          ))}
        </nav>
        <div className={styles.progressBar}>
          <div className={styles.progressLabel}>
            {completedUnits.size} / {course.units.length} complete
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${(completedUnits.size / course.units.length) * 100}%` }}
            />
          </div>
        </div>
      </aside>

    </div>
  );
}
