# ImpulsaFP

Plataforma que conecta a estudiantes de FP, titulados junior y perfiles en reconversión con empresas tecnológicas y centros formativos.

Este repositorio contiene la **página de inicio** (Fase 04).

## Tecnologías

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (estructura shadcn: `src/components/ui`)
- Prerenderizado del HTML en el build (SEO y carga rápida)

## Funcionalidades de la home

- Diseño *liquid glass* / glassmorphism, tema claro y oscuro
- Responsive (escritorio, tablet y móvil) con menú desplegable
- Barra superior que se encoge al bajar y se agranda al subir
- Asistente flotante (demo con respuestas locales; la IA real requiere backend)

## Uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera la carpeta dist/ lista para publicar
npm run preview  # sirve dist/ en local
```
