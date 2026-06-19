interface LogoProps {
  className?: string;
}

/**
 * Glatt logo.
 *
 * Currently renders a text-based placeholder so the app builds before an
 * image is added. Once you drop a logo into `src/assets/logos/`, swap the
 * placeholder for an <img>, e.g.:
 *
 *   import logoUrl from '../assets/logos/glatt-logo.svg';
 *   return <img src={logoUrl} alt="Glatt" className={className} />;
 */
export default function Logo({ className }: LogoProps) {
  return (
    <div
      className={`flex items-center justify-center ${className ?? ''}`}
      aria-label="Glatt logo"
      role="img"
    >
      <span className="rounded-md border border-brand-accent/40 px-4 py-2 text-xl font-semibold tracking-[0.3em] text-brand-accent">
        GLATT
      </span>
    </div>
  );
}
