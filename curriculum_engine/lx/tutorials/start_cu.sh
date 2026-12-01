#!/usr/bin/env bash
# Caphè University — start all 3 services
# Usage: bash tutorials/start_cu.sh
set -euo pipefail

REPO_ROOT="/Users/crafted_sphere/caphe edu"
LMS_DIR="$REPO_ROOT/lms"
API_DIR="$REPO_ROOT/drvalentine/caphe_university/website-api"
LX_DIR="$REPO_ROOT/drvalentine/caphe_university/curriculum_engine/lx/apps/learning"
LOG_DIR="$REPO_ROOT/drvalentine/caphe_university/curriculum_engine/lx/logs"
mkdir -p "$LOG_DIR"

GREEN='\033[0;32m'; YELLOW='\033[1;33m'; NC='\033[0m'

port_up() { lsof -ti:"$1" > /dev/null 2>&1; }

wait_port() {
  local port=$1 tries=0
  while [ $tries -lt 20 ]; do
    curl -s "http://localhost:$port" -o /dev/null 2>/dev/null && return 0
    sleep 1; tries=$((tries + 1))
  done
  echo "  WARNING: :$port did not respond after 20s — check logs"
}

# ── Moodle ──────────────────────────────────────────────────────
if port_up 8890; then
  echo -e "${YELLOW}[CU] Moodle already on :8890 — skipping${NC}"
else
  echo "[CU] Starting Moodle on :8890..."
  ( cd "$LMS_DIR" && php -S localhost:8890 -t public/ >> "$LOG_DIR/moodle.log" 2>&1 ) &
  wait_port 8890
  echo -e "${GREEN}[CU] Moodle up${NC}"
fi

# ── website-api ─────────────────────────────────────────────────
if port_up 8002; then
  echo -e "${YELLOW}[CU] website-api already on :8002 — skipping${NC}"
else
  echo "[CU] Starting website-api on :8002..."
  ( cd "$API_DIR" && .venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8002 --reload \
      >> "$LOG_DIR/website-api.log" 2>&1 ) &
  wait_port 8002
  echo -e "${GREEN}[CU] website-api up${NC}"
fi

# ── React LX ────────────────────────────────────────────────────
if port_up 5175; then
  echo -e "${YELLOW}[CU] LX already on :5175 — skipping${NC}"
else
  echo "[CU] Starting LX on :5175..."
  ( cd "$LX_DIR" && npm run dev >> "$LOG_DIR/lx.log" 2>&1 ) &
  wait_port 5175
  echo -e "${GREEN}[CU] LX up${NC}"
fi

echo ""
echo -e "${GREEN}[CU] All services running.${NC}"
echo "  Moodle:      http://localhost:8890"
echo "  website-api: http://localhost:8002/health"
echo "  LX:          http://localhost:5175/login"
echo ""
echo "  Logs: $LOG_DIR"
echo ""

open "http://localhost:5175/login"
