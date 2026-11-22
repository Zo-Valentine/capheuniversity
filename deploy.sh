#!/usr/bin/env bash
# Caphé University — EC2 Deploy Script
#
# Usage:
#   ./deploy.sh                     # deploy to default EC2 (54.144.93.210)
#   ./deploy.sh user@host           # deploy to a custom host
#   SKIP_BUILD=1 ./deploy.sh        # skip Docker build (redeploy existing image)
#
# Prerequisites on local machine:
#   - SSH key at ../property-management/caphe-curbiq/docs/curbiq.pem
#   - Docker running locally (for build)
#
# Prerequisites on EC2:
#   - Docker + Docker Compose installed
#   - /opt/caphe_university/.env populated (see .env.example)
#   - /etc/letsencrypt/live/$DOMAIN/ populated (or run certbot first)

set -euo pipefail

# ---------------------------------------------------------------------------
EC2_HOST="${1:-ubuntu@54.144.93.210}"
PEM="${PEM:-$(dirname "$0")/../property-management/caphe-curbiq/docs/curbiq.pem}"
REMOTE_DIR="/opt/caphe_university"
SSH="ssh -i $PEM -o StrictHostKeyChecking=no $EC2_HOST"
SCP="scp -i $PEM -o StrictHostKeyChecking=no"
# ---------------------------------------------------------------------------

echo "==> Deploying Caphé University to $EC2_HOST"

# 1. Verify SSH connectivity
echo "--- Checking SSH connection..."
$SSH "echo '  connected as $(whoami)'"

# 2. Create remote directory structure
echo "--- Creating remote directories..."
$SSH "sudo mkdir -p $REMOTE_DIR/{nginx,n8n} && sudo chown -R ubuntu:ubuntu $REMOTE_DIR"

# 3. Rsync source files (exclude venv, db, pycache)
echo "--- Syncing files..."
rsync -avz --progress \
  -e "ssh -i $PEM -o StrictHostKeyChecking=no" \
  --exclude '.venv' \
  --exclude '__pycache__' \
  --exclude '*.db' \
  --exclude '.env' \
  --exclude 'node_modules' \
  "$(dirname "$0")/" \
  "$EC2_HOST:$REMOTE_DIR/"

# 4. Build and bring up services
echo "--- Building and starting containers..."
$SSH "cd $REMOTE_DIR && docker compose -f docker-compose.prod.yml build --no-cache university-api"
$SSH "cd $REMOTE_DIR && docker compose -f docker-compose.prod.yml up -d --remove-orphans"

# 5. Wait for health check
echo "--- Waiting for API health check..."
sleep 8
$SSH "curl -sf http://localhost:8003/health || (echo 'Health check failed — check logs:' && docker logs caphe_university_university-api_1 --tail 40 && exit 1)"

echo ""
echo "==> Deploy complete."
echo "    API:     https://\$DOMAIN/api/v1/leads"
echo "    Static:  https://\$DOMAIN/resources/"
echo "    n8n:     https://\$DOMAIN/n8n/"
echo ""
echo "    First-time SSL setup:"
echo "    $SSH 'sudo certbot certonly --standalone -d \$DOMAIN'"
echo "    Then: $SSH 'cd $REMOTE_DIR && docker compose -f docker-compose.prod.yml restart nginx'"
