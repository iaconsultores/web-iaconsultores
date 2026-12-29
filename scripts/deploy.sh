#!/usr/bin/env bash
# Despliegue automático sin caída en Hostinger Cloud (LiteSpeed lsnode + intercambio atómico de symlink).
# No almacena IPs, usuarios ni secretos en el repositorio: usa el alias SSH local HOSTINGER_SSH (por defecto: hostinger-cloud).
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

DOMAIN="iaconsultores.com"
NODE_BIN="/opt/alt/alt-nodejs24/root/bin"
HEALTH_URL="https://iaconsultores.com/api/salud"
HOSTINGER_SSH="${HOSTINGER_SSH:-hostinger-cloud}"

echo "==> [1/5] Ejecutando batería de pruebas locales (${DOMAIN})..."
npm test

if [[ -n "$(git status --porcelain)" ]]; then
  echo "ERROR: Hay cambios sin confirmar en git. Haz commit antes de desplegar." >&2
  exit 1
fi

SHA="$(git rev-parse --short HEAD)"
BUILD_ID="auto-$(date -u +%Y%m%d-%H%M%S)-${SHA}"
echo "==> [2/5] Subiendo commit ${SHA} (${BUILD_ID}) y compilando en Hostinger..."

PREV_TARGET="$(ssh "$HOSTINGER_SSH" "readlink \"\$HOME/domains/${DOMAIN}/hbuilds/current\"")"

REMOTE_SCRIPT='
set -euo pipefail
DOMAIN="$1"
BUILD_ID="$2"
NODE_BIN="$3"
HBUILDS="$HOME/domains/${DOMAIN}/hbuilds"
REL_DIR="${HBUILDS}/versions/${BUILD_ID}"

mkdir -p "${REL_DIR}/nodejs" "${REL_DIR}/public_html"
tar -xzf - -C "${REL_DIR}/nodejs"

rm -rf "${HBUILDS}/last-source.next"
mkdir -p "${HBUILDS}/last-source.next"
cp -a "${REL_DIR}/nodejs/." "${HBUILDS}/last-source.next/"
rm -rf "${HBUILDS}/last-source"
mv "${HBUILDS}/last-source.next" "${HBUILDS}/last-source"

cp -a "$HOME/domains/${DOMAIN}/public_html/.htaccess" "${REL_DIR}/public_html/.htaccess"
if [[ -f "${HBUILDS}/current/.metadata.json" ]]; then
  "$NODE_BIN/node" -e '\''
    const fs = require("fs");
    const m = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    m.build_id = process.argv[2];
    fs.writeFileSync(process.argv[3], JSON.stringify(m));
  '\'' "${HBUILDS}/current/.metadata.json" "$BUILD_ID" "${REL_DIR}/.metadata.json"
fi

export PATH="${NODE_BIN}:$PATH"
export RAYON_NUM_THREADS=2 TOKIO_WORKER_THREADS=2 UV_THREADPOOL_SIZE=2
trap '\''rm -rf "${REL_DIR}"'\'' ERR
cd "${REL_DIR}/nodejs"
npm install --no-audit --no-fund
"$NODE_BIN/node" -e '\''
  const fs = require("fs");
  const { execSync } = require("child_process");
  if (fs.existsSync(process.argv[1])) process.loadEnvFile(process.argv[1]);
  execSync("npm run build", { stdio: "inherit" });
'\'' "${HBUILDS}/config/.env"
trap - ERR
mkdir -p tmp
touch tmp/restart.txt

cp -f package.json package-lock.json "${HBUILDS}/config/" 2>/dev/null || true

ln -s "versions/${BUILD_ID}" "${HBUILDS}/current.next"
mv -Tf "${HBUILDS}/current.next" "${HBUILDS}/current"
pkill -TERM -f "[l]snode:.*/domains/${DOMAIN}/" || true

ls -1dt "${HBUILDS}/versions"/auto-* 2>/dev/null | tail -n +4 | xargs -r rm -rf
'

git archive --format=tar.gz HEAD | ssh "$HOSTINGER_SSH" "bash -c $(printf '%q' "$REMOTE_SCRIPT") -- $(printf '%q ' "$DOMAIN" "$BUILD_ID" "$NODE_BIN")"

echo "==> [3/5] Verificando salud en vivo (${HEALTH_URL})..."
OK=0
for _ in 1 2 3 4 5; do
  RESP="$(curl -fsS "${HEALTH_URL}?t=$(date +%s)" 2>/dev/null || true)"
  if [[ "$RESP" == *'"ok":true'* ]]; then
    echo "    Salud OK: ${RESP}"
    OK=1
    break
  fi
  sleep 1
done

if [[ "$OK" -ne 1 ]]; then
  echo "ERROR: Falló la comprobación de salud. Revirtiendo a ${PREV_TARGET}..." >&2
  ssh "$HOSTINGER_SSH" "ln -s \"${PREV_TARGET}\" \"\$HOME/domains/${DOMAIN}/hbuilds/current.next\" && mv -Tf \"\$HOME/domains/${DOMAIN}/hbuilds/current.next\" \"\$HOME/domains/${DOMAIN}/hbuilds/current\" && pkill -TERM -f \"[l]snode:.*/domains/${DOMAIN}/\" || true"
  exit 1
fi

echo "==> [4/5] Notificando a buscadores vía IndexNow..."
node scripts/indexnow.mjs "--desde=$(date -u +%Y-%m-%d)" || true

echo "==> [5/5] Despliegue completado en https://${DOMAIN} (${BUILD_ID})."
