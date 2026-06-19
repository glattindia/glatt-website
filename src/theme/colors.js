// ---------------------------------------------------------------------------
// Glatt brand palette
// ---------------------------------------------------------------------------
// Single source of truth for the site's colours. Imported by tailwind.config.js
// and exposed as `brand-*` utility classes (e.g. bg-brand-primary, text-brand-ink).
//
// The palette is organised by ROLE rather than by hue, so we can audition
// different accent directions just by editing the values below — the component
// classes never need to change.
//
//   CURRENTLY ACTIVE THEME: "Green + Gold"
//
// To try another direction later, swap the `primary` / `accent` groups:
//   • Green accents only → set accent.* equal to the primary greens
//   • Black accents      → set primary.* to warm near-blacks, drop gold
//   • Warm/taupe accents → set accent.* to the gold/taupe tones
// ---------------------------------------------------------------------------

export const brandColors = {
  // Brand mark gradient (the "Glatt" wordmark in the hero) — charcoal → black, with a gold kiss
  green: '#2b2b2b', // charcoal (gradient start)
  'green-dark': '#141414', // near-black (gradient mid)
  black: '#050505', // black (gradient end)

  // PRIMARY — the dominant action colour (buttons, links, focus rings, icons)
  primary: '#1a1a1a', // rich black
  'primary-dark': '#000000', // hover / pressed
  'primary-light': '#3d3d3d', // tints, subtle highlights

  // ACCENT — the secondary highlight colour (small details, dividers, emphasis)
  gold: '#c2a04a', // warm gold
  'gold-dark': '#9c7d33', // gold text on light backgrounds
  'gold-light': '#e6d39a', // soft gold tints

  // INK — near-black for dark surfaces (footer, contact) and headings
  ink: '#111111',

  // NEUTRALS — soft warm-neutral tones to sit calmly under black + gold
  sand: '#f6f4ef', // alternating section background
  'sand-dark': '#e8e4da', // borders, cards, gradient base
};
