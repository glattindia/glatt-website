// Auto-detects an optional intro video + poster dropped into
// `src/assets/videos/`. Uses Vite's import.meta.glob so the build never breaks
// when the files are absent — drop any `.mp4` (and optionally `.webm`
// / `intro-poster.jpg`) into the folder and the site picks it up on the next build.

const videoFiles = import.meta.glob('../assets/videos/*.{mp4,webm}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const posterFiles = import.meta.glob('../assets/videos/intro-poster.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function pick(files: Record<string, string>, ext: string): string | undefined {
  const entry = Object.entries(files).find(([path]) => path.endsWith(ext));
  return entry?.[1];
}

export const introVideo = {
  mp4: pick(videoFiles, '.mp4'),
  webm: pick(videoFiles, '.webm'),
  poster: Object.values(posterFiles)[0],
};

export const hasIntroVideo = Boolean(introVideo.mp4 || introVideo.webm);
