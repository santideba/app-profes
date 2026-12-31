---
name: entregar
description: Terminar una tarea y pedirle revisión al otro. Usar cuando la persona dice que terminó, que lo suba, o que lo mande a revisar.
---

1. Traé lo último: `git fetch origin` y `git merge origin/main`. Si hay choques, resolvelos
   conservando la intención de los dos; si no se puede, preguntá.
2. Corré `npm run revisar`. Si algo falla, arreglalo. No sigas con controles en rojo.
3. Leé el cambio completo (`git diff origin/main`) buscando claves, datos reales, restos de
   prueba o archivos que no son de la tarea.
4. Probá la pantalla en tamaño celular si cambió algo visible.
5. Subí la rama, completá la plantilla del pull request, sacalo de borrador (`gh pr ready`) y
   pedile revisión al otro (`gh pr edit --add-reviewer`).
6. Pasale a la persona el link y un mensaje corto para mandarle al otro. No lo unas.
