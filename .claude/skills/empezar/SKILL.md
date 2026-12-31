---
name: empezar
description: Arrancar una tarea nueva sin pisar al otro. Usar cuando la persona dice qué quiere hacer, pide empezar algo, o se va a escribir código estando en main.
---

1. Corré `bash scripts/estado.sh`. Si hay cambios sin guardar, preguntá qué hacer con ellos: no los descartes.
2. Si la persona no dijo la tarea, preguntásela. Una sola, chica.
3. Mirá qué archivos tocan los pull requests abiertos del otro. Si coinciden con esta tarea,
   frená y proponé esperar, repartir o elegir otra cosa.
4. `git switch main && git pull --ff-only`, y después `git switch -c <nombre>/<tarea-corta>`.
   El nombre es `santi` o `toto`: sale de `git config app.persona`.
5. Contale a la persona el plan en pocas líneas y qué carpetas vas a tocar.
6. Con el primer commit, subí la rama y abrí un pull request **en borrador** que diga qué vas
   a tocar: es el aviso para el otro.
