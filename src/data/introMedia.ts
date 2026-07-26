// Explicit intro video and optional poster
import introVideoMp4 from '../assets/videos/TopDownScrewTrimmed.mp4?url';

const posterFiles = import.meta.glob('../assets/videos/intro-poster.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const introVideo = {
  mp4: introVideoMp4,
  webm: undefined,
  poster: Object.values(posterFiles)[0],
};

export const hasIntroVideo = Boolean(introVideo.mp4);
