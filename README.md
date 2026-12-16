# Misión M6

M6 · Boss Final: Next.js
Recetario con Next.js, con una lista de recetas, la ficha de cada una y opiniones.

## Cómo probarlo

npm install
npm run dev

- Para ver una receta entra en Recetas y pulsa en el nombre
- El error de receta que no existe se puede probar entrando en /recetas/99999
- Las opiniones se cargan con el botón Cargar opiniones

## Estructura

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── recetas/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── error.tsx
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── not-found.tsx
│   ├── opiniones/page.tsx
│   └── api/opiniones/route.ts
└── components/
    └── Opiniones.tsx
```

## Uso de IA

Usé Claude Code (modelo Claude Opus 5.5).

Algunos prompts que he usado:

- ¿Hay algo que he pasado por alto o alguna mejora que le pueda hacer?
- ¿Puedes explicarme que podríamos hacer en este caso y darme alguna idea de como debería empezar esta parte?
- ¿No entiendo esta parte me das un ejemplo mas sencillo para que lo pueda intentar yo solo? ¿Hemos hecho algún ejemplo de esto
    en clase?

Como he comprobado lo generado y lo que he ido implementando:

Para comprobar lo que iba generando Claude lo fui comparando con los ejemplos del temario y probándolo en el navegador. Por ejemplo vi que guardaba las opiniones con globalThis como en los apuntes, pero aquí no hacía falta porque solo las usa la API, y lo dejamos en un array normal.

Después fui probando cada página con npm run dev y las DevTools abiertas. Por ejemplo en Network miré que al pulsar Cargar opiniones saliera el GET a /api/opiniones con un 200 y que el response fuera lo mismo que se veía en la página.

Lo que escribí a mano:

He ido poco a poco leyento todo lo generado para saber qué se estaba haciendo.Al ir haciendo las pruebas e implementando las partes, iba viendo los problemas y lo iba arreglando sobre la marcha.

## Autopsia

1. No he usado loading.tsx en las recetas.La idea era ponerlo para que saliera un mensaje de carga. Lo descarté porque en los apuntes vi que entonces una receta que no existe respondería con un 200 en vez de un 404, y en este caso tiene mucho más sentido un 404.

2.Las opiniones están en un array normal dentro de route.ts. La alternativa era usar globalThis como en algunos ejemplos de clase. La descarté porque eso hace falta cuando también las usa una página y aquí solo las usa la API.
