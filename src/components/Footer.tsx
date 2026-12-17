import Logo from './Logo';
import { brand } from '../data/site';

export default function Footer() {
  return (
    <footer className="site-footer border-t border-white/10 bg-brand-ink py-8 text-stone-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 sm:flex-row sm:px-10 lg:px-12">
        <div className="flex items-center gap-3">
          <Logo className="h-10 w-10 object-contain brightness-0 invert" />
          <span className="text-xs">
            {brand.name} &ndash; <span className="font-tagline">{brand.tagline}</span>&reg;
          </span>
        </div>
        <p className="text-center text-[10px] uppercase tracking-[0.1em] text-stone-500 sm:text-right">
          {new Date().getFullYear()} {brand.name} &ndash;{' '}
          <span className="font-tagline">{brand.tagline}</span>&reg;.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
