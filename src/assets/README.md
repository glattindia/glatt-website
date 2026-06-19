# Assets

This folder holds all static design assets for the Glatt website. Files placed
here are processed and optimized by Vite when imported from source code.

## Folder structure

| Folder     | What goes here                                                        |
| ---------- | --------------------------------------------------------------------- |
| `logos/`   | Brand logos — the Glatt logo in its variants (light/dark, full/mark). |
| `images/`  | Photos and general raster images (`.png`, `.jpg`, `.webp`).           |
| `icons/`   | UI icons and small SVGs.                                              |
| `fonts/`   | Custom font files (`.woff2`, `.woff`, `.ttf`).                        |

## How to use an asset

Import it from a component so Vite can fingerprint and bundle it:

```tsx
import logoUrl from '../assets/logos/glatt-logo.svg';

<img src={logoUrl} alt="Glatt" />;
```

### Adding the logo

1. Drop your file into `logos/` (e.g. `glatt-logo.svg`).
2. Open `src/components/Logo.tsx` and replace the text placeholder with an
   `<img>` that imports the file (instructions are in that file).

### Adding custom fonts

1. Place font files in `fonts/`.
2. Declare an `@font-face` in `src/index.css` and reference the font in
   `tailwind.config.js` under `theme.extend.fontFamily`.
