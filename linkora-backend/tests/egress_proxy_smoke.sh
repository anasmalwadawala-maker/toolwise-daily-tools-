#!/bin/sh
set -eu

PROXY_URL="${LINKORA_EGRESS_PROXY_URL:-http://127.0.0.1:3128}"

check_blocked() {
  target="$1"
  case "$target" in
    https://*)
      # For HTTPS, Squid's deny response is returned during CONNECT. curl
      # reports %{http_code}=000 when the tunnel is rejected, so inspect
      # %{http_connect}, which records the proxy's actual CONNECT status.
      code="$(curl --silent --show-error --max-time 8 --noproxy "" \
        --output /dev/null --write-out '%{http_connect}' \
        --proxy "$PROXY_URL" "$target" 2>/dev/null || true)"
      ;;
    *)
      code="$(curl --silent --show-error --max-time 8 --noproxy "" \
        --output /dev/null --write-out '%{http_code}' \
        --proxy "$PROXY_URL" "$target" 2>/dev/null || true)"
      ;;
  esac

  if [ "$code" != "403" ]; then
    printf 'FAIL: expected proxy 403 for %s, got %s\n' "$target" "${code:-000}" >&2
    exit 1
  fi
  printf 'PASS: blocked %s (proxy returned 403)\n' "$target"
}

check_blocked "http://127.0.0.1:8080/"
check_blocked "http://10.0.0.1/"
check_blocked "http://169.254.169.254/latest/meta-data/"
check_blocked "http://192.168.1.1/"
check_blocked "https://[::1]/"
check_blocked "https://[fc00::1]/"
