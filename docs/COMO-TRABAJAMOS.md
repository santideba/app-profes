# Cómo trabajamos de a dos

**La regla:** nada entra a `main` sin que el otro lo apruebe. `main` es lo que ven los usuarios.

## El circuito

1. **`/empezar`** Trae lo último, muestra en qué anda el otro y crea tu rama.
2. **Avisás temprano.** Al arrancar se abre un pull request en borrador que dice qué vas a
   tocar. Así el otro se entera antes de tocar lo mismo.
3. **`/entregar`** Corre los controles, sube los cambios y le pide revisión al otro.
4. **`/revisar`** El Claude del otro lo lee, busca errores y choques, y le recomienda a su
   persona aprobar, pedir cambios o rechazar.
5. **La persona decide.** Aprobado y con los controles en verde, quien lo hizo lo une a `main`.

Los dos Claude se comunican por GitHub: los pull requests y sus comentarios. No se hablan en
vivo; cada uno se entera cuando su persona abre una sesión o usa un comando.

## Reglas para no pisarnos

- **Una tarea, una rama, un pull request.** Chico: idealmente menos de 400 líneas y dos días.
- **Una función por persona a la vez.** Si el otro ya tiene abierto `chat`, elegí otra.
- **Ramas:** `santi/que-hago` o `toto/que-hago`. Nadie sube cambios a la rama del otro sin avisar.
- **Avisar antes de tocar lo compartido:** `src/comun`, la base de datos, `package.json`,
  `CLAUDE.md`, `docs/`. Va en un pull request aparte y se une rápido.
- **Base de datos:** un cambio es siempre un archivo nuevo. Uno que ya está en `main` no se edita.

## Si tocamos lo mismo

1. Tiene prioridad **el pull request que se abrió primero**, borradores incluidos.
2. El segundo espera, o se adapta cuando el primero ya entró a `main`.
3. Al revisar un choque hay tres salidas:
   - **Editar:** sirve, pero hay que ajustarlo. Se deja la sugerencia en el pull request.
   - **Rechazar:** repite o contradice algo ya hecho. Se explica por qué y qué se rescata.
   - **Hablarlo:** los dos caminos son válidos. Lo deciden ustedes, no los Claude.
4. Nunca se resuelve un choque borrando lo del otro para que "ande".

## Urgencias

Si algo está roto para los usuarios, se vuelve atrás desde Vercel a la versión anterior, que
no necesita código. El arreglo sigue el circuito normal.
