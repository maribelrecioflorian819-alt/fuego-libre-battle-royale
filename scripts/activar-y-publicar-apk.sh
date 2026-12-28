#!/usr/bin/env bash
# Activa GitHub Actions en el repo y/o sube el APK precompilado a GitHub Releases
# usando TUS credenciales locales (git / GitHub CLI gh).
# Uso (desde la carpeta descomprimida del código fuente):
#   bash scripts/activar-y-publicar-apk.sh
set -euo pipefail
cd "$(dirname "$0")/.."

REPO="maribelrecioflorian819-alt/fuego-libre-battle-royale"

# 1) Si hay un APK precompilado en la carpeta padre y está instalado gh, lo publica en Releases al instante.
APK_FILE=""
for cand in "../FuegoLibre-BattleRoyale-v1.1.apk" "./FuegoLibre-BattleRoyale.apk"; do
  if [ -f "$cand" ]; then APK_FILE="$cand"; break; fi
done

if [ -n "$APK_FILE" ] && command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  echo "Publicando APK precompilado en GitHub Releases..."
  gh release create apk-latest --repo "$REPO" --title "Fuego Libre v1.1.0 — APK Android" --notes "APK Android de Fuego Libre v1.1.0 (apuntado asistido + dificultad de IA)." --latest || true
  gh release upload apk-latest --repo "$REPO" --clobber "$APK_FILE#FuegoLibre-BattleRoyale.apk"
  echo "APK disponible en: https://github.com/$REPO/releases/tag/apk-latest"
fi

# 2) Copia el workflow a .github/workflows/ para que Actions compile el APK en cada push.
mkdir -p .github/workflows
cp ci/build-apk.yml .github/workflows/build-apk.yml

if [ ! -d .git ]; then
  git init -b main
  git remote add origin "https://github.com/$REPO.git" || git remote set-url origin "https://github.com/$REPO.git"
fi
git add .
git -c user.name="${GIT_AUTHOR_NAME:-$(git config user.name || echo 'maribelrecioflorian819-alt')}" \
    -c user.email="${GIT_AUTHOR_EMAIL:-$(git config user.email || echo 'maribelrecioflorian819-alt@users.noreply.github.com')}" \
    commit -m "feat: Fuego Libre v1.1 mejorado + compilacion automatica de APK" || true
echo "Subiendo codigo completo y workflow a GitHub (puede pedir tus credenciales de GitHub)..."
git push -u origin main
echo "Listo. GitHub Actions generara y adjuntara el APK en la seccion Releases del repositorio."
