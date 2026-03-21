#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
SYSTEMD_DIR="${XDG_CONFIG_HOME:-${HOME}/.config}/systemd/user"
ENV_FILE="${ENV_FILE:-${REPO_DIR}/.env}"
BUN_BIN="${BUN_BIN:-$(command -v bun)}"
START_SERVICES=false
STOP_LEGACY_PREVIEW=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --start)
      START_SERVICES=true
      ;;
    --stop-legacy-preview)
      STOP_LEGACY_PREVIEW=true
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
  shift
done

if [[ -z "${BUN_BIN}" ]]; then
  echo "Could not find bun in PATH." >&2
  exit 1
fi

if [[ ! -f "${ENV_FILE}" ]]; then
  echo "Missing env file: ${ENV_FILE}" >&2
  exit 1
fi

mkdir -p "${SYSTEMD_DIR}"

render_template() {
  local template_path="$1"
  sed \
    -e "s|__REPO_DIR__|${REPO_DIR}|g" \
    -e "s|__ENV_FILE__|${ENV_FILE}|g" \
    -e "s|__BUN_BIN__|${BUN_BIN}|g" \
    "${template_path}"
}

render_template "${REPO_DIR}/deploy/systemd/currux-vision.service.template" \
  > "${SYSTEMD_DIR}/currux-vision.service"
render_template "${REPO_DIR}/deploy/systemd/currux-vision-webhook.service.template" \
  > "${SYSTEMD_DIR}/currux-vision-webhook.service"
render_template "${REPO_DIR}/deploy/systemd/currux-vision-rebuild.service.template" \
  > "${SYSTEMD_DIR}/currux-vision-rebuild.service"

systemctl --user daemon-reload
systemctl --user enable currux-vision.service currux-vision-webhook.service >/dev/null

if [[ "${STOP_LEGACY_PREVIEW}" == "true" ]]; then
  pkill -f 'bun run preview -- --host 0.0.0.0 --port 4329' || true
  pkill -f 'astro preview --host 0.0.0.0 --port 4329' || true
fi

if [[ "${START_SERVICES}" == "true" ]]; then
  systemctl --user restart currux-vision.service
  systemctl --user restart currux-vision-webhook.service
fi

echo "Installed user services into ${SYSTEMD_DIR}"
echo "Run 'systemctl --user status currux-vision.service' to inspect the preview service."
echo "Run 'systemctl --user status currux-vision-webhook.service' to inspect the webhook service."
