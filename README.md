# App para profes de gimnasio

Un solo software donde **cada profe tiene su propia app**: su dirección, su logo y sus
colores. Sus alumnos la abren desde el link, la anclan en la pantalla de inicio y ven
ahí su rutina y el chat con el profe.

Las funciones son iguales para todos; cada profe cambia solo la estética.
La app no cobra ni procesa pagos entre profes y alumnos.

- Qué hace y qué no: [docs/PRODUCTO.md](docs/PRODUCTO.md)
- Cómo está armado: [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md)
- Cómo trabajamos de a dos: [docs/COMO-TRABAJAMOS.md](docs/COMO-TRABAJAMOS.md)

## La primera vez en tu compu

Hace falta [Node](https://nodejs.org) (la versión de `.nvmrc`) y [GitHub CLI](https://cli.github.com).

```bash
gh auth login --web --git-protocol https --scopes workflow
gh repo clone santideba/app-profes
cd app-profes
bash scripts/preparar.sh
```

Después abrí la carpeta con Claude Code y escribí `/empezar`.

## Verla andando

```bash
npm run dev
```

Abrir http://localhost:3000. `npm run revisar` corre los mismos controles que GitHub.
