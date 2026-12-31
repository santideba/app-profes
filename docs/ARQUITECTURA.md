# Arquitectura

Next.js (App Router) + React + TypeScript. Datos, cuentas y archivos en Supabase.
Publicado en Vercel. Es una web que se ancla en el celular, sin tiendas de aplicaciones.

## Direcciones

| Ruta | Qué es |
|---|---|
| `/[profe]` | Página pública del profe |
| `/[profe]/app` | La app: según la cuenta, muestra lo del alumno o lo del profe |
| `/[profe]/manifest.webmanifest` | Nombre, ícono y colores al anclarla |
| `/admin` | Nosotros: alta y pausa de profes |

La dirección de un profe no cambia nunca: los alumnos ya la tienen anclada.

## Carpetas

Una función, una carpeta. Es lo que más evita que nos pisemos.

```
src/
  app/            rutas; archivos cortos que solo arman la pantalla
  funciones/
    marca/        logo, colores, letra, ícono
    alumnos/      invitaciones, pausar, eliminar
    rutinas/      editor y vista de hoy
    registro/     entrenos hechos y pesos
    chat/
  comun/          botones, campos, conexión a Supabase
supabase/
  migraciones/    cambios de la base, en orden
```

`src/funciones/x` no importa de otra función: lo que comparten va a `src/comun`.

## Seguridad

- Toda tabla con datos de personas lleva `profe_id` y reglas de acceso (RLS) activas.
  La separación entre profes la garantiza la base, no la pantalla.
- La clave `service_role` de Supabase se usa solo en el servidor. Nunca lleva `NEXT_PUBLIC_`.
- Cada tabla nueva viene con una prueba: el profe B no puede leer ni tocar lo del profe A.

## Colores

El profe elige un color, un realce y un tipo de fondo. El sistema calcula el resto para
que siempre se lea (contraste de 4,5 o más). La lógica está probada en Python en
`docs/referencia/colores.py`: hay que pasarla a TypeScript con sus pruebas y borrar ese archivo.
