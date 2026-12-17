# Glatt Website

Static marketing website for **Glatt**, built with Vite, React, TypeScript,
Tailwind CSS and React Router. The homepage opens with the original Glatt
logo-led screen, followed by the “Hold It Together” showcase on scroll.
Sections snap below the sticky header. If a section is taller than the
available viewport, its remaining content can be scrolled before advancing.

## Tech stack

- [Vite](https://vitejs.dev/) — build tool & dev server
- [React 18](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [React Router](https://reactrouter.com/) — routing (ready for future pages)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check and build for production into dist/
npm run preview  # preview the production build locally
```

## Project structure

```
.
├─ index.html               # HTML shell
├─ src/
│  ├─ main.tsx              # app entry (Router provider)
│  ├─ App.tsx              # route definitions
│  ├─ index.css            # Tailwind directives + base styles
│  ├─ pages/
│  │  └─ UnderConstruction.tsx
│  ├─ components/
│  │  └─ Logo.tsx
│  └─ assets/              # logos, images, icons, fonts (see assets/README.md)
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.ts
└─ tsconfig.json
```

## Adding the logo

Drop your logo into `src/assets/logos/` and update `src/components/Logo.tsx`
(instructions are inside that file). See [`src/assets/README.md`](src/assets/README.md)
for where each type of asset belongs.

## Pushing to a Git remote

This repo is already initialized with an initial commit. To push it to a remote
(e.g. GitHub), create an empty repository, then run:

```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```
