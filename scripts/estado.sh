#!/usr/bin/env bash
# En qué anda cada uno y si hay riesgo de pisarse. No cambia nada.
cd "$(dirname "$0")/.." || exit 0
rama=$(git branch --show-current)
echo "== Estado del proyecto =="
echo "Rama actual: ${rama:-ninguna}"
[ "$rama" = main ] && echo "AVISO: estás en main. Usá /empezar antes de tocar código."
sueltos=$(git status --porcelain | wc -l | tr -d ' ')
[ "$sueltos" != 0 ] && echo "Cambios sin guardar: $sueltos archivo(s)."

git remote get-url origin >/dev/null 2>&1 || { echo "Todavía no está conectado a GitHub."; exit 0; }
if ! GIT_TERMINAL_PROMPT=0 git fetch --quiet --prune origin 2>/dev/null; then
  echo "AVISO: no se pudo consultar GitHub; lo de abajo puede estar viejo."
fi
atras=$(git rev-list --count HEAD..origin/main 2>/dev/null || echo 0)
[ "$atras" != 0 ] && echo "main avanzó: te faltan $atras cambio(s) del equipo."

command -v gh >/dev/null || { echo "AVISO: falta GitHub CLI, no puedo ver los pull requests."; exit 0; }
prs=$(gh pr list --state open --limit 30 --json number,title,author,headRefName,isDraft,reviewDecision \
  --jq '.[] | [.number, .headRefName, .author.login, (if .isDraft then "en curso" elif .reviewDecision == "APPROVED" then "aprobado" elif .reviewDecision == "CHANGES_REQUESTED" then "piden cambios" else "espera revisión" end), .title] | @tsv' 2>/dev/null) \
  || { echo "AVISO: no se pudieron leer los pull requests (probá: gh auth login)."; exit 0; }
[ -z "$prs" ] && { echo "No hay pull requests abiertos."; exit 0; }

base=$(git merge-base HEAD origin/main 2>/dev/null)
mios=$( { [ -n "$base" ] && git diff --name-only "$base"; git ls-files --others --exclude-standard; } | sort -u)
echo "Pull requests abiertos:"
while IFS=$'\t' read -r num suya autor estado titulo; do
  echo "- #$num ($autor, $estado): $titulo"
  [ "$suya" = "$rama" ] && continue
  comunes=$(comm -12 <(printf '%s\n' "$mios") <(gh pr diff "$num" --name-only 2>/dev/null | sort -u) | sed '/^$/d')
  [ -n "$comunes" ] && echo "  CHOQUE con tus cambios en: $(echo "$comunes" | paste -sd, - | sed 's/,/, /g')"
done <<< "$prs"
exit 0
