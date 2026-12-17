import { useState } from 'react';
import Logo from './Logo';

const links = [
  { href: '#products', label: 'Products' },
  { href: '#where-to-buy', label: 'Where to Buy' },
  { href: '#contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-[var(--site-header-height)] border-b border-brand-ink/10 bg-[#f7f5ef]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
        <a href="#top" className="flex items-center gap-3" aria-label="Glatt home">
          <Logo className="h-16 w-16 object-contain" />
          <span className="hidden border-l border-brand-ink/15 pl-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-stone-500 sm:block">
            Decorative
            <br />
            Solutions
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link block px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-stone-600 transition-colors hover:text-brand-gold-dark"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-brand-ink/15 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-px w-5 bg-brand-ink" />
          <span className="block h-px w-5 bg-brand-ink" />
        </button>
        <a
          href="#quote"
          className="hidden rounded-full bg-brand-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-brand-gold hover:text-brand-ink md:block"
        >
          Get a quote <span aria-hidden="true">&rarr;</span>
        </a>
      </nav>

      {open && (
        <ul className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-brand-ink/10 bg-[#f7f5ef] px-6 py-3 shadow-lg md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-3 text-xs font-semibold uppercase tracking-[0.13em] text-stone-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#quote"
              className="block py-3 text-xs font-semibold uppercase tracking-[0.13em] text-brand-gold-dark"
              onClick={() => setOpen(false)}
            >
              Get a quote &rarr;
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
