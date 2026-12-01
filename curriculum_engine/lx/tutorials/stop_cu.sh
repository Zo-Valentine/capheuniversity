#!/usr/bin/env bash
# Caphè University — stop all 3 services
# Usage: bash tutorials/stop_cu.sh
set -uo pipefail

RED='\033[0;31m'; GREEN='\033[0;32m'; NC='\033[0m'

kill_port() {
  local port=$1 label=$2
  local pids
  pids=$(lsof -ti:"$port" 2>/dev/null)
  if [ -n "$pids" ]; then
    echo -e "[CU] Stopping $label (:$port)..."
    echo "$pids" | xargs kill 2>/dev/null
    echo -e "  ${GREEN}killed${NC}"
  else
    echo "  :$port — nothing running"
  fi
}

kill_port 5175 "LX"
kill_port 8002 "website-api"
kill_port 8890 "Moodle"

echo ""
echo "[CU] Done."
