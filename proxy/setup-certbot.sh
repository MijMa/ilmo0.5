#!/bin/sh
# Gets the HTTPS certificate on the server. Only certbot: Docker Compose runs nginx.
#
# On the first deployment, in the project root:
#   1. sudo sh proxy/setup-certbot.sh <domain> <email>
#   2. docker compose --profile fixthislater up -d nginx
#   3. sudo sh proxy/setup-certbot.sh <domain> <email>

# Stop at the first error
set -e

DOMAIN="$1"
EMAIL="$2"

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo "Usage: sudo sh proxy/setup-certbot.sh <domain> <email>"
    exit 1
fi

if grep -qs "authenticator = webroot" "/etc/letsencrypt/renewal/$DOMAIN.conf"; then
    echo "Certbot is already set up for $DOMAIN"
    exit 0
fi

apt-get update
apt-get install -y certbot unattended-upgrades

# Turns on apt's automatic security updates, for certbot and the rest of the server
cat > /etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
EOF

# The folder that certbot and nginx share
mkdir -p /var/www/certbot

if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    # No certificate yet and nginx isn't running, so certbot answers on port 80 itself
    certbot certonly --standalone -d "$DOMAIN" -m "$EMAIL" --agree-tos -n
    echo "Now start nginx, then run this script again"
else
    # nginx is running: renew through the shared folder from now on, so nginx never has to stop
    certbot certonly --webroot -w /var/www/certbot -d "$DOMAIN" -m "$EMAIL" --agree-tos -n \
        --force-renewal
    echo "Done. Certbot now renews the certificate by itself"
fi
