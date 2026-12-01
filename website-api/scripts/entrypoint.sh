#!/usr/bin/env sh
# Production entrypoint: migrate then serve.
set -e

echo "[entrypoint] Running database migrations..."
alembic upgrade head

echo "[entrypoint] Starting gunicorn..."
exec gunicorn app.main:app \
  --worker-class uvicorn.workers.UvicornWorker \
  --workers "${GUNICORN_WORKERS:-2}" \
  --bind "0.0.0.0:${PORT:-8002}" \
  --timeout 120 \
  --access-logfile - \
  --error-logfile -
