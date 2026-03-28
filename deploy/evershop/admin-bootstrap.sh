#!/usr/bin/env sh
# Run on the server after the stack is up (first deploy).
# Creates the first admin user for https://<your-store>/admin
#
# Usage: ./admin-bootstrap.sh your@email.com 'SecurePassword' 'Your Name'

set -eu

EMAIL="${1:-}"
PASSWORD="${2:-}"
NAME="${3:-Admin}"

if [ -z "$EMAIL" ] || [ -z "$PASSWORD" ]; then
  echo "Usage: $0 <email> <password> [display_name]"
  exit 1
fi

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$SCRIPT_DIR"

docker compose exec app npm run user:create -- --email "$EMAIL" --password "$PASSWORD" --name "$NAME"

echo "Done. Open your store URL + /admin to sign in."
