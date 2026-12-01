#!/bin/sh
set -eu

PROXY_URL="${LINKORA_EGRESS_PROXY_URL:-http://127.0.0.1:3128}"

check_blocked() {
  target="$1"

  # HTTPS requests are rejected during the proxy CONNECT handshake. In that
  # case curl's %{http_code} is 000 because TLS never starts; inspect the
  # proxy's actual CONNECT response with %{http_connect} instead.
  case "$target" in
    https://*) write_out='%{http_connect}' ;;
    *)         write_out='%{http_code}' ;;
  esac

  code="$(curl --silent --show-error --max-time 8 --noproxy "" \
    --output /dev/null --write-out "$write_out" \
    --proxy "$PROXY_URL" "$target" 2>/dev/null || true)"

  if [ "$code" != "403" ]; then
    printf 'FAIL: expected proxy 403 for %s, got %s\n' "$target" "${code:-000}" >&2
    exit 1
  fi
  printf 'PASS: proxy denied %s with HTTP 403\n' "$target"
}

check_blocked "http://127.0.0.1:8080/"
check_blocked "http://10.0.0.1/"
check_blocked "http://169.254.169.254/latest/meta-data/"
check_blocked "http://192.168.1.1/"
check_blocked "https://[::1]/"
check_blocked "https://[fc00::1]/"
