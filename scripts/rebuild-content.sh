#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
LOCK_DIR="${REPO_DIR}/.runtime"
LOCK_FILE="${LOCK_DIR}/rebuild-content.lock"
BUN_BIN="${BUN_BIN:-/usr/local/bin/bun}"
PREVIEW_SERVICE_NAME="${PREVIEW_SERVICE_NAME:-currux-vision.service}"

mkdir -p "${LOCK_DIR}"

exec 9>"${LOCK_FILE}"

if ! flock -n 9; then
  echo "Rebuild skipped because another rebuild is already running."
  exit 0
fi

if [[ ! -x "${BUN_BIN}" ]]; then
  if command -v bun >/dev/null 2>&1; then
    BUN_BIN="$(command -v bun)"
  else
    echo "Could not find bun binary."
    exit 1
  fi
fi

cd "${REPO_DIR}"

echo "[$(date -Iseconds)] Starting content rebuild in ${REPO_DIR}"
"${BUN_BIN}" run build
systemctl --user restart "${PREVIEW_SERVICE_NAME}"
echo "[$(date -Iseconds)] Finished content rebuild and restarted ${PREVIEW_SERVICE_NAME}"
