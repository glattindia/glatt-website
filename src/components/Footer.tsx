import Logo from './Logo';
import { brand } from '../data/site';

export default function Footer() {
  return (
    <footer className="bg-brand-ink py-10 text-stone-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <Logo className="h-9 w-9 object-contain" />
          <span className="text-sm">
            {brand.name} &ndash; <span className="font-tagline">{brand.tagline}</span>&reg;
          </span>
        </div>
        <p className="text-xs text-stone-500">
          {new Date().getFullYear()} {brand.name} &ndash;{' '}
          <span className="font-tagline">{brand.tagline}</span>&reg;.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
