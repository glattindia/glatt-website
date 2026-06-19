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
    <header className="sticky top-0 z-50 border-b border-stone-300 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
        <a href="#top" className="flex items-center gap-2" aria-label="Glatt home">
          <Logo className="h-16 w-16 object-contain" />
        </a>

        <ul className="hidden items-center gap-2 rounded-full border border-stone-200 bg-stone-100/80 px-2 py-1 shadow-sm md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-full px-4 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-white hover:text-brand-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-brand-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-brand-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-brand-ink" />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-stone-300 bg-white px-6 py-3 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-2 text-sm font-medium text-stone-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
