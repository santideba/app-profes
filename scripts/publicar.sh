#!/usr/bin/env bash
# Una sola vez: crea el repositorio público, activa las reglas e invita al otro.
#   bash scripts/publicar.sh [usuario-de-github-del-otro]
set -euo pipefail
cd "$(dirname "$0")/.."
otro="${1:-}"
repo="$(gh api user --jq .login)/app-profes"
if ! gh repo view "$repo" >/dev/null 2>&1; then
  gh repo create "$repo" --public --source . --remote origin --description "Una app para cada profe de gimnasio"
fi
gh auth setup-git
git push -u origin main
# Se une con un solo commit por tarea, y la rama ya unida se borra sola.
gh repo edit "$repo" --delete-branch-on-merge --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false
if ! gh api "repos/$repo/rulesets" --jq '.[].name' | grep -qx "main protegida"; then
  gh api --method POST "repos/$repo/rulesets" --input .github/reglas-main.json --jq '"Reglas activas: " + .name'
fi
[ -n "$otro" ] && gh api --method PUT "repos/$repo/collaborators/$otro" -f permission=push >/dev/null && echo "Invitación enviada a $otro"
echo "Listo: https://github.com/$repo"
