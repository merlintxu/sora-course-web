# SORA Prompting — Master Course (UNREALITY-style)

Este proyecto convierte el archivo consolidado `content/course.md` en una **web interactiva** (Next.js + Tailwind) con look & feel inspirado en UNREALITY (tipografía grande, mucho aire, líneas sutiles, navegación minimal).

## Requisitos
- Node.js 18+ (recomendado 20+)

## Instalar
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```

## Build estático (recomendado para colgarlo en unreality.es)
Este proyecto está configurado con `output: 'export'`, así que genera HTML estático.

### Si lo cuelgas en la raíz del dominio
```bash
npm run export
```
Publica la carpeta `out/`.

### Si lo cuelgas en una subruta (p.ej. https://unreality.es/sora )
Define un basePath antes de exportar:
```bash
NEXT_PUBLIC_BASE_PATH=/sora npm run export
```
Publica `out/` dentro de la carpeta `/sora` del servidor (o configura el hosting para que apunte ahí).

## Contenido
- `content/course.md` es el curso (Markdown original)
- `lib/course.ts` lo parsea en tiers + guides y crea rutas `/course/<slug>`

## Interactividad incluida
- Sidebar por tiers / guías
- Buscador (filtra títulos de guías)
- Botón "Copiar" automático en bloques de código/prompt
- Prompt Playground (plantillas editables)

## Nota
El parser detecta guías por líneas tipo:
`### Guide 10 — CAMERA LANGUAGE & MOTION PSYCHOLOGY`

Si cambias el formato de headings, ajusta `lib/course.ts`.
