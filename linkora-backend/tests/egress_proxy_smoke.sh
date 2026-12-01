#!/bin/sh
set -eu

PROXY_URL="${LINKORA_EGRESS_PROXY_URL:-http://127.0.0.1:3128}"

check_blocked() {
  target="$1"
  code="$(curl --silent --show-error --max-time 8 --noproxy "" --output /dev/null --write-out '%{http_code}' --proxy "$PROXY_URL" "$target" || true)"
  if [ "$code" != "403" ]; then
    printf 'FAIL: expected proxy 403 for %s, got %s\n' "$target" "$code" >&2
    exit 1
  fi
  printf 'PASS: blocked %s\n' "$target"
}

check_blocked "http://127.0.0.1:8080/"
check_blocked "http://10.0.0.1/"
check_blocked "http://169.254.169.254/latest/meta-data/"
check_blocked "http://192.168.1.1/"
check_blocked "https://[::1]/"
check_blocked "https://[fc00::1]/"
