#!/bin/bash
# Deploy eSANGGUNI to Hostinger VPS (Two-Container Architecture)
# Usage: ./deploy.sh [--ssl-only]
#
# Domains:
#   - pitogo.esangguni.ph  (landing page)
#   - app101.esangguni.ph  (web application)
#
# VPS IP: 72.60.104.187

set -e

APP_DIR="/opt/esangguni"
LANDING_DOMAIN="pitogo.esangguni.ph"
APP_DOMAIN="app101.esangguni.ph"
ADMIN_EMAIL="admin@esangguni.ph"

echo "============================================"
echo "  eSANGGUNI Deployment Script v2.0"
echo "  Landing: $LANDING_DOMAIN"
echo "  App:     $APP_DOMAIN"
echo "============================================"
echo ""

# ──────────────────────────────────────────────
# Step 1: Install Docker if not present
# ──────────────────────────────────────────────
if ! command -v docker &> /dev/null; then
    echo "[1/7] Installing Docker..."
    curl -fsSL https://get.docker.com | sh
    systemctl enable docker
    systemctl start docker
else
    echo "[1/7] Docker already installed: $(docker --version)"
fi

# ──────────────────────────────────────────────
# Step 2: Install Docker Compose plugin if not present
# ──────────────────────────────────────────────
if ! docker compose version &> /dev/null; then
    echo "[2/7] Installing Docker Compose plugin..."
    apt-get update && apt-get install -y docker-compose-plugin
else
    echo "[2/7] Docker Compose ready: $(docker compose version --short)"
fi

# ──────────────────────────────────────────────
# Step 3: Set up application directory
# ──────────────────────────────────────────────
echo "[3/7] Setting up application directory at $APP_DIR..."
mkdir -p $APP_DIR
cd $APP_DIR

# Verify required files exist
if [ ! -f "docker-compose.yml" ]; then
    echo "ERROR: docker-compose.yml not found in $APP_DIR"
    echo "Please copy the project files first:"
    echo "  rsync -avz --exclude node_modules --exclude .next ./ root@VPS_IP:$APP_DIR/"
    exit 1
fi

if [ ! -f ".env.landing" ] || [ ! -f ".env.app" ]; then
    echo "ERROR: .env.landing and .env.app must exist."
    echo "Copy from .env.landing.example and .env.app.example, then fill in values."
    exit 1
fi

# ──────────────────────────────────────────────
# Step 4: Build Docker image
# ──────────────────────────────────────────────
echo "[4/7] Building Docker image..."
docker compose build esangguni-landing

# ──────────────────────────────────────────────
# Step 5: Start containers (HTTP mode for cert bootstrapping)
# ──────────────────────────────────────────────
if [ "$1" = "--ssl-only" ]; then
    echo "[5/7] Skipping HTTP bootstrap (--ssl-only mode)..."
else
    echo "[5/7] Starting containers in HTTP mode..."
    # Use initial config for cert bootstrapping
    cp nginx/conf.d/default.conf nginx/conf.d/default.conf.ssl
    cp nginx/conf.d/default.conf.initial nginx/conf.d/default.conf
    docker compose up -d esangguni-landing esangguni-app nginx

    # Wait for containers to be healthy
    echo "     Waiting for containers to start..."
    sleep 10

    # Verify containers are running
    if ! docker compose ps | grep -q "esangguni-landing.*Up"; then
        echo "ERROR: Landing container failed to start. Check logs:"
        echo "  docker compose logs esangguni-landing"
        exit 1
    fi
fi

# ──────────────────────────────────────────────
# Step 6: Obtain SSL certificates
# ──────────────────────────────────────────────
echo "[6/7] Obtaining SSL certificates..."
mkdir -p certbot/conf certbot/www

# Get certificate for landing domain
if [ ! -d "certbot/conf/live/$LANDING_DOMAIN" ]; then
    echo "     Requesting cert for $LANDING_DOMAIN..."
    docker compose run --rm certbot certonly \
        --webroot \
        --webroot-path=/var/www/certbot \
        -d $LANDING_DOMAIN \
        --email $ADMIN_EMAIL \
        --agree-tos \
        --no-eff-email
else
    echo "     Certificate for $LANDING_DOMAIN already exists."
fi

# Get certificate for app domain
if [ ! -d "certbot/conf/live/$APP_DOMAIN" ]; then
    echo "     Requesting cert for $APP_DOMAIN..."
    docker compose run --rm certbot certonly \
        --webroot \
        --webroot-path=/var/www/certbot \
        -d $APP_DOMAIN \
        --email $ADMIN_EMAIL \
        --agree-tos \
        --no-eff-email
else
    echo "     Certificate for $APP_DOMAIN already exists."
fi

# ──────────────────────────────────────────────
# Step 7: Enable HTTPS and restart
# ──────────────────────────────────────────────
echo "[7/7] Enabling HTTPS configuration..."

# Restore SSL nginx config
if [ -f "nginx/conf.d/default.conf.ssl" ]; then
    cp nginx/conf.d/default.conf.ssl nginx/conf.d/default.conf
    rm nginx/conf.d/default.conf.ssl
fi

# Restart all services
docker compose down
docker compose up -d

# Start certbot renewal
echo "     Certbot auto-renewal active."

echo ""
echo "============================================"
echo "  DEPLOYMENT COMPLETE"
echo "============================================"
echo ""
echo "  Landing:  https://$LANDING_DOMAIN"
echo "  App:      https://$APP_DOMAIN"
echo "  Sign-in:  https://$APP_DOMAIN/sign-in"
echo ""
echo "  Verify:"
echo "    curl -I https://$LANDING_DOMAIN"
echo "    curl -I https://$APP_DOMAIN"
echo "    docker compose ps"
echo "    docker compose logs -f"
echo ""
echo "  Database setup (run once):"
echo "    npx prisma db push"
echo "    npx tsx prisma/seed.ts"
echo ""
