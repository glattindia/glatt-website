import logoUrl from '../assets/logos/GLATT_svg_final.svg';

interface LogoProps {
  className?: string;
}

/**
 * Glatt logo. Renders the brand logo from `src/assets/logos/`.
 */
export default function Logo({ className }: LogoProps) {
  return <img src={logoUrl} alt="Glatt" className={className} />;
}
