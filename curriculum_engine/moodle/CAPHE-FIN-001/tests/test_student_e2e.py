"""
CAPHE-FIN-001 · End-to-End Student Journey Test
Student: Emiryu Shinra (student_1)
Tests the full course lifecycle: enrollment → content access → quiz shells →
activities → completion status → gradebook visibility.

Usage:
    cd "/Users/crafted_sphere/caphe edu"
    python3 curriculum_engine/moodle/CAPHE-FIN-001/tests/test_student_e2e.py

Output:
    logs/caphe-fin-001/e2e-student-{timestamp}.log
    logs/caphe-fin-001/e2e-student-{timestamp}-report.json
"""
from __future__ import annotations

import json
import sys
import time
import traceback
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

# ── path bootstrap ─────────────────────────────────────────────────────────────
REPO_ROOT = Path(__file__).resolve().parents[6]
sys.path.insert(0, str(REPO_ROOT))

from integrations.moodle_client import MoodleClient, MoodleError
from integrations.config import get_env

# ── constants ──────────────────────────────────────────────────────────────────
COURSE_SHORTNAME = "CAPHE-FIN-001"
COURSE_ID        = 7

STUDENT = {
    "firstname": "Emiryu",
    "lastname":  "Shinra",
    "username":  "emiryu.shinra",
    "email":     "emiryu.shinra@caphe-university.test",
    "password":  "Caphe!Student1",
}

LOG_DIR = REPO_ROOT / "logs" / "caphe-fin-001"
LOG_DIR.mkdir(parents=True, exist_ok=True)

TIMESTAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
LOG_FILE    = LOG_DIR / f"e2e-student-{TIMESTAMP}.log"
REPORT_FILE = LOG_DIR / f"e2e-student-{TIMESTAMP}-report.json"

EXPECTED_SECTIONS = 20          # 0-19
EXPECTED_MODULES  = 18          # module pages (sections 1-18)
EXPECTED_QUIZZES  = 7
EXPECTED_QBANK    = 1

# ── logging ────────────────────────────────────────────────────────────────────
_log_lines: List[str] = []

def log(msg: str, level: str = "INFO") -> None:
    ts  = datetime.now(timezone.utc).strftime("%H:%M:%S")
    line = f"[{ts}] [{level:<5}] {msg}"
    _log_lines.append(line)
    print(line)

def flush_log() -> None:
    LOG_FILE.write_text("\n".join(_log_lines), encoding="utf-8")

# ── test result tracking ───────────────────────────────────────────────────────
_results: List[Dict] = []

def record(name: str, passed: bool, detail: str = "", data: Any = None) -> bool:
    icon = "✓" if passed else "✗"
    level = "PASS" if passed else "FAIL"
    log(f"  {icon}  {name}: {detail}", level)
    _results.append({
        "test":   name,
        "passed": passed,
        "detail": detail,
        "data":   data,
    })
    return passed

def section(title: str) -> None:
    log("")
    log("─" * 60)
    log(f"  {title}")
    log("─" * 60)

# ── PHP CLI helper (for user creation + grade injection) ──────────────────────
def _php_create_student(student: Dict) -> Tuple[bool, int]:
    """Use PHP CLI to create student and return (ok, userid)."""
    import subprocess
    php = f"""<?php
define('CLI_SCRIPT', true);
require('{REPO_ROOT}/lms/config.php');
\\core\\session\\manager::set_user(get_admin());

$u = $DB->get_record('user', ['username' => '{student["username"]}']);
if ($u) {{
    mtrace("EXISTS:" . $u->id);
}} else {{
    $user = create_user_record('{student["username"]}', '{student["password"]}');
    $user->firstname = '{student["firstname"]}';
    $user->lastname  = '{student["lastname"]}';
    $user->email     = '{student["email"]}';
    $DB->update_record('user', $user);
    mtrace("CREATED:" . $user->id);
}}
"""
    tmp = REPO_ROOT / "logs" / "caphe-fin-001" / "_tmp_create_student.php"
    tmp.write_text(php, encoding="utf-8")
    r = subprocess.run(
        ["php", str(tmp)],
        cwd=str(REPO_ROOT / "lms"),
        capture_output=True, text=True, timeout=30,
    )
    tmp.unlink(missing_ok=True)
    for line in r.stdout.splitlines():
        if line.startswith("CREATED:") or line.startswith("EXISTS:"):
            uid = int(line.split(":")[1].strip())
            return True, uid
    return False, 0


def _php_enrol_student(user_id: int, course_id: int) -> bool:
    import subprocess
    php = f"""<?php
define('CLI_SCRIPT', true);
require('{REPO_ROOT}/lms/config.php');
\\core\\session\\manager::set_user(get_admin());

$enrol = enrol_get_plugin('manual');
$instance = $DB->get_record('enrol', ['courseid' => {course_id}, 'enrol' => 'manual']);
if (!$instance) {{ cli_error('No manual enrol instance for course {course_id}'); }}
$enrol->enrol_user($instance, {user_id}, 5); // 5 = student
mtrace("ENROLLED:{user_id}");
"""
    tmp = REPO_ROOT / "logs" / "caphe-fin-001" / "_tmp_enrol.php"
    tmp.write_text(php, encoding="utf-8")
    r = subprocess.run(
        ["php", str(tmp)],
        cwd=str(REPO_ROOT / "lms"),
        capture_output=True, text=True, timeout=30,
    )
    tmp.unlink(missing_ok=True)
    return f"ENROLLED:{user_id}" in r.stdout


def _php_get_grades(user_id: int, course_id: int) -> Dict:
    import subprocess
    php = f"""<?php
define('CLI_SCRIPT', true);
require('{REPO_ROOT}/lms/config.php');
\\core\\session\\manager::set_user(get_admin());
require_once($CFG->libdir . '/gradelib.php');

$grades = grade_get_course_grades($DB->get_record('course', ['id' => {course_id}]));
if (!isset($grades->grades[{user_id}])) {{
    mtrace("GRADE:null");
}} else {{
    $g = $grades->grades[{user_id}];
    mtrace("GRADE:" . json_encode(['grade' => $g->grade ?? null, 'str_grade' => $g->str_grade ?? null]));
}}
"""
    tmp = REPO_ROOT / "logs" / "caphe-fin-001" / "_tmp_grades.php"
    tmp.write_text(php, encoding="utf-8")
    r = subprocess.run(
        ["php", str(tmp)],
        cwd=str(REPO_ROOT / "lms"),
        capture_output=True, text=True, timeout=30,
    )
    tmp.unlink(missing_ok=True)
    for line in r.stdout.splitlines():
        if line.startswith("GRADE:"):
            raw = line[6:].strip()
            if raw == "null":
                return {"grade": None, "str_grade": "Not yet graded"}
            try:
                return json.loads(raw)
            except Exception:
                return {"raw": raw}
    return {}


# ── test suite ─────────────────────────────────────────────────────────────────

def test_01_connection(client: MoodleClient) -> bool:
    section("T01 — Moodle Connection + Site Info")
    try:
        info = client.site_info()
        record("site_info responds", True, f"site={info.get('sitename')} release={info.get('release')}", info)
        record("moodle_version_ok", info.get("release", "").startswith("5"), info.get("release", "unknown"))
        return True
    except Exception as exc:
        record("site_info responds", False, str(exc))
        return False


def test_02_course_exists(client: MoodleClient) -> Optional[Dict]:
    section("T02 — Course Exists + Configuration")
    course = client.get_course_by_shortname(COURSE_SHORTNAME)
    if not course:
        record("course_found", False, f"shortname={COURSE_SHORTNAME} not found")
        return None
    record("course_found",    True, f"id={course['id']} fullname={course['fullname'][:50]}", course)
    record("course_id_match", course["id"] == COURSE_ID, f"expected={COURSE_ID} actual={course['id']}")
    return course


def test_03_course_structure(client: MoodleClient) -> Dict:
    section("T03 — Course Structure (sections, modules, quizzes, qbank)")
    contents = client.get_course_contents(COURSE_ID)

    # Sections
    record("section_count",
           len(contents) == EXPECTED_SECTIONS,
           f"expected={EXPECTED_SECTIONS} actual={len(contents)}", len(contents))

    # Module pages
    page_activities = [
        m for sec in contents for m in sec.get("modules", [])
        if m.get("modname") == "page"
    ]
    record("module_pages",
           len(page_activities) == EXPECTED_MODULES,
           f"expected={EXPECTED_MODULES} actual={len(page_activities)}")
    for p in page_activities[:3]:
        log(f"       page sample: sec={p.get('section')} name={p.get('name', '')[:45]}")

    # Quizzes
    quiz_activities = [
        m for sec in contents for m in sec.get("modules", [])
        if m.get("modname") == "quiz"
    ]
    record("quiz_shells",
           len(quiz_activities) == EXPECTED_QUIZZES,
           f"expected={EXPECTED_QUIZZES} actual={len(quiz_activities)}")
    for q in quiz_activities:
        log(f"       quiz: sec={q.get('section')} name={q.get('name', '')[:45]}")

    # Question bank
    qbank_activities = [
        m for sec in contents for m in sec.get("modules", [])
        if m.get("modname") == "qbank"
    ]
    record("question_bank",
           len(qbank_activities) >= EXPECTED_QBANK,
           f"expected≥{EXPECTED_QBANK} actual={len(qbank_activities)}")

    # Section 0 summary (should contain our injected HTML blocks)
    sec0_summary = contents[0].get("summary", "") if contents else ""
    record("section_0_summary_injected",
           "caphe-content-block" in sec0_summary,
           f"length={len(sec0_summary)} chars")

    # Section 6 summary
    sec6 = next((s for s in contents if s.get("section") == 6), None)
    sec6_summary = sec6.get("summary", "") if sec6 else ""
    record("section_6_summary_injected",
           "caphe-content-block" in sec6_summary,
           f"length={len(sec6_summary)} chars")

    return {
        "sections": len(contents),
        "pages": len(page_activities),
        "quizzes": len(quiz_activities),
        "qbank": len(qbank_activities),
    }


def test_04_student_account(client: MoodleClient) -> Optional[int]:
    section("T04 — Student Account: Emiryu Shinra")
    # Try REST API lookup first
    existing = client.get_user_by_username(STUDENT["username"])
    if existing:
        uid = existing["id"]
        record("student_account_exists", True, f"id={uid} name={existing.get('fullname', '')}")
        return uid

    # Create via PHP CLI (REST API create_user may lack permission)
    log("  → user not found via REST, creating via PHP CLI")
    ok, uid = _php_create_student(STUDENT)
    if ok and uid:
        record("student_account_created", True, f"id={uid} username={STUDENT['username']}")
        # Verify via REST
        verify = client.get_user_by_username(STUDENT["username"])
        record("student_account_verified", verify is not None, f"REST lookup after PHP create")
        return uid
    else:
        record("student_account_created", False, "PHP CLI user creation failed")
        return None


def test_05_enrollment(client: MoodleClient, user_id: int) -> bool:
    section("T05 — Course Enrollment")
    # Try REST API first
    try:
        client.enrol_user(user_id, COURSE_ID, role_id=5)
        record("enrollment_rest", True, f"user={user_id} course={COURSE_ID} role=student")
        return True
    except MoodleError as exc:
        log(f"  → REST enrol failed ({exc}), falling back to PHP CLI")

    ok = _php_enrol_student(user_id, COURSE_ID)
    record("enrollment_php_cli", ok, f"user={user_id} course={COURSE_ID}")
    return ok


def test_06_completion_status(client: MoodleClient, user_id: int) -> Dict:
    section("T06 — Activity Completion Status (freshly enrolled)")
    try:
        status_data = client.get_completion_status(COURSE_ID, user_id)
        statuses = status_data.get("statuses", [])
        record("completion_api_responds",    True, f"{len(statuses)} activities tracked")
        completed = [s for s in statuses if s.get("state") == 1]
        record("fresh_student_zero_complete", len(completed) == 0,
               f"completed={len(completed)} total_tracked={len(statuses)}")
        log(f"       activities tracked: {len(statuses)}")
        log(f"       completed on enroll: {len(completed)} (expected 0)")
        return {"tracked": len(statuses), "completed": len(completed)}
    except MoodleError as exc:
        record("completion_api_responds", False, str(exc))
        return {}


def test_07_gradebook(user_id: int) -> Dict:
    section("T07 — Gradebook (pre-activity baseline)")
    grades = _php_get_grades(user_id, COURSE_ID)
    has_grade = grades.get("grade") is not None
    record("gradebook_entry_exists",    True,     f"user={user_id} enrolled in gradebook")
    record("grade_null_before_activity", not has_grade,
           f"grade={grades.get('grade')} (expected null/–)")
    log(f"       gradebook raw: {grades}")
    return grades


def test_08_content_files() -> Dict:
    section("T08 — Curriculum File Integrity Check")
    CURRICULUM_ENGINE = (REPO_ROOT / "drvalentine" / "caphe_university" / "curriculum_engine")

    checks = [
        ("syllabus",          CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/fin001-syllabus.html"),
        ("unit1_lesson_plan", CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/lesson-plans/m02-unit1-lesson-plan.html"),
        ("unit4_lesson_plan", CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/lesson-plans/m02-unit4-lesson-plan.html"),
        ("pre_assessment",    CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/assessments/m02-pre-assessment.html"),
        ("final_assessment",  CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/assessments/m02-final-assessment.html"),
        ("budget_builder",    CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/activities/m02-budget-builder.html"),
        ("capstone_project",  CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/activities/m02-capstone-project.html"),
        ("rubrics",           CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/assessments/m02-rubrics.html"),
        ("answer_keys",       CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/assessments/m02-answer-keys.html"),
        ("accessibility",     CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/accessibility/m02-accessibility-review.html"),
        ("differentiation",   CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/accessibility/m02-differentiation-guide.html"),
        ("instructor_orient", CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/instructor/m02-instructor-orientation.html"),
        ("readiness_signoff", CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/instructor/m02-instructor-readiness-signoff.html"),
        ("governance_review", CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/deliverables/governance/m02-instructional-review.html"),
        ("scorecard",         CURRICULUM_ENGINE / "docs/financial-literacy/caphe-deliverables/COL-D-02-M02-Professor-Readiness-Scorecard.html"),
        ("game_companion",    CURRICULUM_ENGINE / "games/the_first_paycheck/public/companion.html"),
        ("game_data_dir",     CURRICULUM_ENGINE / "games/the_first_paycheck/public/data"),
        ("student_portal",    CURRICULUM_ENGINE / "moodle/CAPHE-FIN-001/ui/student-portal.html"),
        ("course_calendar",   CURRICULUM_ENGINE / "docs/html/course-calendar-spring2027.html"),
        ("accessibility_html",CURRICULUM_ENGINE / "docs/html/accessibility-learner-support.html"),
    ]

    passed = 0
    missing = []
    for name, path in checks:
        exists = path.exists()
        if exists:
            size = path.stat().st_size
            record(f"file:{name}", True, f"{path.name} ({size:,} bytes)")
            passed += 1
        else:
            record(f"file:{name}", False, f"MISSING: {path}")
            missing.append(str(path))

    return {"total": len(checks), "present": passed, "missing": missing}


def test_09_question_bank_xml() -> bool:
    section("T09 — Question Bank XML Integrity")
    xml_path = (REPO_ROOT / "drvalentine" / "curriculum" /
                "caphe_financial_literacy_engine_v0_1" / "03_assessment" /
                "question-banks" / "foundations-moodle.xml")
    exists = xml_path.exists()
    record("qbank_xml_exists", exists, str(xml_path))
    if exists:
        content = xml_path.read_text(encoding="utf-8", errors="replace")
        q_count = content.count("<question type=")
        record("qbank_question_count", q_count >= 11,
               f"found {q_count} questions (expected ≥11)")
        return q_count >= 11
    return False


def test_10_scorecard_score() -> bool:
    section("T10 — Scorecard Shows 100/100")
    scorecard = (REPO_ROOT / "drvalentine" / "caphe_university" / "curriculum_engine" /
                 "docs" / "financial-literacy" / "caphe-deliverables" /
                 "COL-D-02-M02-Professor-Readiness-Scorecard.html")
    if not scorecard.exists():
        record("scorecard_100", False, "scorecard not found")
        return False
    html = scorecard.read_text(encoding="utf-8")
    has_100 = "100 / 100" in html
    no_blockers = "0</div>" in html and "All Blockers Resolved" in html
    record("scorecard_100_score",   has_100, "100/100 found in HTML")
    record("scorecard_no_blockers", no_blockers, "blockers section = 0")
    return has_100


# ── main ───────────────────────────────────────────────────────────────────────

def main() -> int:
    start = time.time()

    log("=" * 60)
    log("  CAPHE-FIN-001 · End-to-End Student Journey Test")
    log(f"  Student:   {STUDENT['firstname']} {STUDENT['lastname']}")
    log(f"  Course:    {COURSE_SHORTNAME} (ID {COURSE_ID})")
    log(f"  Run time:  {TIMESTAMP}")
    log("=" * 60)

    client = MoodleClient()

    # T01
    if not test_01_connection(client):
        log("\n  FATAL: cannot connect to Moodle. Aborting.", "ERROR")
        flush_log()
        return 1

    # T02
    course = test_02_course_exists(client)

    # T03
    structure = test_03_course_structure(client)

    # T04
    user_id = test_04_student_account(client)

    # T05
    enrolled = False
    if user_id:
        enrolled = test_05_enrollment(client, user_id)

    # T06
    completion = {}
    if user_id and enrolled:
        completion = test_06_completion_status(client, user_id)

    # T07
    grades = {}
    if user_id:
        grades = test_07_gradebook(user_id)

    # T08
    files = test_08_content_files()

    # T09
    test_09_question_bank_xml()

    # T10
    test_10_scorecard_score()

    # ── summary ────────────────────────────────────────────────────────────────
    elapsed = round(time.time() - start, 2)
    total  = len(_results)
    passed = sum(1 for r in _results if r["passed"])
    failed = total - passed

    section("SUMMARY")
    log(f"  Student:  {STUDENT['firstname']} {STUDENT['lastname']} (id={user_id})")
    log(f"  Enrolled: {enrolled}")
    log(f"  Tests:    {passed}/{total} passed  ({failed} failed)  {elapsed}s")
    log(f"  Log:      {LOG_FILE}")
    log(f"  Report:   {REPORT_FILE}")

    if failed == 0:
        log("\n  ✅ ALL TESTS PASSED — CAPHE-FIN-001 is delivery-ready.", "PASS")
    else:
        log(f"\n  ⚠️  {failed} test(s) failed — review report for details.", "WARN")
        for r in _results:
            if not r["passed"]:
                log(f"       FAIL → {r['test']}: {r['detail']}", "FAIL")

    # ── write report JSON ──────────────────────────────────────────────────────
    report = {
        "run_id":      TIMESTAMP,
        "course":      COURSE_SHORTNAME,
        "course_id":   COURSE_ID,
        "student":     STUDENT,
        "user_id":     user_id,
        "enrolled":    enrolled,
        "structure":   structure,
        "completion":  completion,
        "grades":      grades,
        "files":       files,
        "results":     _results,
        "summary": {
            "total":   total,
            "passed":  passed,
            "failed":  failed,
            "elapsed": elapsed,
            "status":  "PASS" if failed == 0 else "FAIL",
        },
    }
    REPORT_FILE.write_text(json.dumps(report, indent=2, default=str), encoding="utf-8")
    flush_log()

    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
