#!/bin/sh
# What this is for: HTTPS. It installs certbot, gets the certificate for <domain> and
# www.<domain>, and sets up its automatic renewal. Run it only on the first deployment.
# It does not turn on automatic updates: that is ansible/maintenance.yml.
#
# Not done here: running nginx (Docker Compose), DNS records (by hand in Cloudflare), and
# security updates, reboots and container updates (ansible/maintenance.yml).
#
# On the first deployment, in the project root:
#   1. sudo sh nginx/setup-certbot.sh <domain> <email>
#   2. docker compose up -d nginx
#   3. sudo sh nginx/setup-certbot.sh <domain> <email>

# Stop at the first error
set -e

DOMAIN="$1"
EMAIL="$2"

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo "Usage: sudo sh nginx/setup-certbot.sh <domain> <email>"
    exit 1
fi

if grep -qs "authenticator = webroot" "/etc/letsencrypt/renewal/$DOMAIN.conf"; then
    echo "Certbot is already set up for $DOMAIN"
    exit 0
fi

apt-get update
apt-get install -y certbot

# The folder that certbot and nginx share
mkdir -p /var/www/certbot

if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    # No certificate yet and nginx isn't running, so certbot answers on port 80 itself
    certbot certonly --standalone -d "$DOMAIN" -d "www.$DOMAIN" -m "$EMAIL" --agree-tos -n
    echo "Now start nginx, then run this script again"
elif ! ss -ltn | grep -q ':80 '; then
    # The certificate exists, but renewal can't be moved to nginx before it's running
    echo "Start nginx, then run this script again"
else
    # nginx is running: renew through the shared folder from now on, so nginx never has to stop
    certbot certonly --webroot -w /var/www/certbot -d "$DOMAIN" -d "www.$DOMAIN" \
        -m "$EMAIL" --agree-tos -n --force-renewal
    echo "Done. Certbot now renews the certificate by itself"
fi
