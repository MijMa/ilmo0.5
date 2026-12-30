# This script is designed to make an agent user directory, swap all certs from main user to the agent user,
#  and make the agent's default user redirect folder the user's host folder. 
#  (Note, delete your user key that gets copied from your main user .ssh from the agent's .ssh folder
#   if you want to keep its traffic traceable)
# Start with my own credentials to run this script, than this script adds claude
$VM = "myvm"
$Key = "$HOME/.ssh/claude-my-vmservice.pub"
$REPONAME = "ilmo0.5"

$PublicKey = [Convert]::ToBase64String(
    [IO.File]::ReadAllBytes($Key)
)

$Script = @'
set -euo pipefail

ADMIN_HOME=$(getent passwd "$SUDO_USER" | cut -d: -f6)

# Create Claude user
if ! id claude >/dev/null 2>&1; then
    adduser --disabled-password --gecos "" claude
fi

# Install SSH public key
install -d -m 700 -o claude -g claude /home/claude/.ssh
KEY_FILE=/home/claude/.ssh/authorized_keys

touch "$KEY_FILE"
KEY=$(printf '%s' "$1" | base64 -d | tr -d '\r')

grep -qxF "$KEY" "$KEY_FILE" ||
    printf '%s\n' "$KEY" >> "$KEY_FILE"

chown claude:claude "$KEY_FILE"
chmod 600 "$KEY_FILE"

# Install ACL utilities if missing
if ! command -v setfacl >/dev/null; then
    apt-get update
    apt-get install -y acl
fi

# Allow Claude to enter your home directory
setfacl -m u:claude:rx "$ADMIN_HOME"

# Set initial working directory for SSH sessions
BASHRC=/home/claude/.bashrc

if ! grep -q '# claude-start-directory' "$BASHRC"; then
    TMP=$(mktemp)
    {
        echo '# claude-start-directory'
        printf 'if [ -n "${SSH_CONNECTION:-}" ]; then cd %q; fi\n' "$ADMIN_HOME"
        cat "$BASHRC"
    } > "$TMP"
    install -m 644 -o claude -g claude "$TMP" "$BASHRC"
    rm "$TMP"
fi

# Configure passwordless Docker sudo and logging
DOCKER=$(command -v docker)
TMP=$(mktemp)

printf '%s\n' \
    'Defaults:claude logfile="/var/log/claude-sudo.log"' \
    "claude ALL=(root) NOPASSWD: $DOCKER" > "$TMP"

chmod 440 "$TMP"
visudo -cf "$TMP"

if [ -e /etc/sudoers.d/claude ]; then
    echo "Existing Claude sudo configuration retained."
else
    install -m 440 "$TMP" /etc/sudoers.d/claude
fi

rm "$TMP"

# Copy personal server-side SSH configuration to Claude
for FILE in "$ADMIN_HOME/.ssh/"*; do
    [ "$(basename "$FILE")" = "authorized_keys" ] && continue
    cp -a "$FILE" /home/claude/.ssh/
done

chown -R claude:claude /home/claude/.ssh
chmod 700 /home/claude/.ssh

# Grant Claude access to the shared repository
PROJECT="$ADMIN_HOME/$2"

setfacl -R -m u:claude:rwX "$PROJECT"

# Maintain permissions for newly created files
find "$PROJECT" -type d -exec setfacl \
    -m "d:u:claude:rwx,d:u:$SUDO_USER:rwx" {} +

# Allow Claude to use the repository despite different ownership
sudo -u claude -H git config --global \
    --add safe.directory "$PROJECT"

echo "Claude setup complete."
echo "Initial directory: $ADMIN_HOME"
'@

$Payload = [Convert]::ToBase64String(
    [Text.Encoding]::UTF8.GetBytes(
        ($Script -replace "`r", "")
    )
)

ssh $VM "printf '%s' '$Payload' | base64 -d | sudo -n bash -s -- '$PublicKey' '$REPONAME'"