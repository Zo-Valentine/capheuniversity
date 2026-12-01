FROM python:3.12-slim

WORKDIR /app

# System deps for psycopg2-binary (needs libpq)
RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq5 \
  && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/
COPY migrations/ ./migrations/
COPY alembic.ini .
COPY scripts/entrypoint.sh ./entrypoint.sh
RUN chmod +x entrypoint.sh

EXPOSE 8002

# Production: migrate then serve via gunicorn + uvicorn workers.
# Dev override: docker compose sets command: uvicorn app.main:app --reload
ENTRYPOINT ["./entrypoint.sh"]
