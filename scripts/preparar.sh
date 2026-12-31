#!/usr/bin/env bash
# Se corre una sola vez en cada compu, después de clonar.
set -e
cd "$(dirname "$0")/.."
for p in node gh; do command -v $p >/dev/null || { echo "Falta instalar: $p. Mirá el README."; exit 1; }; done
gh auth status >/dev/null 2>&1 || { echo "Primero iniciá sesión: gh auth login --web --git-protocol https --scopes workflow"; exit 1; }

git config core.hooksPath .githooks
git config pull.ff only
gh auth setup-git

# El repositorio puede ser público: los commits llevan el email anónimo de GitHub, no el personal.
usuario=$(gh api user --jq .login); id=$(gh api user --jq .id)
git config user.name "$usuario"
git config user.email "${id}+${usuario}@users.noreply.github.com"

persona=$(git config app.persona || true)
while [ "$persona" != santi ] && [ "$persona" != toto ]; do read -r -p "¿Quién sos? (santi o toto): " persona; done
git config app.persona "$persona"

[ -f package-lock.json ] && npm ci
[ -f .env.example ] && [ ! -f .env.local ] && cp .env.example .env.local && echo "Completá las claves en .env.local"
echo "Listo, $persona. Abrí la carpeta con Claude Code y escribí /empezar"
