import { useEffect, useState } from 'react';
import screwImage from '../assets/images/Screw tilt 1.svg';
import screwDrawing from '../assets/images/drywall-screw-drawing Final.svg';
import { products } from '../data/site';

export default function Products() {
  const product = products[0];
  const [open, setOpen] = useState(false);

  // Close the modal on Escape and lock background scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <section id="products" className="flex min-h-[calc(100dvh-80px)] snap-start flex-col justify-center bg-gradient-to-b from-stone-200 via-stone-300 to-stone-400 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            Our Products
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-600">
            Fasteners engineered for strength, precision and a clean finish.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-10 md:grid-cols-2">
          <div className="relative flex justify-center md:justify-start">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-brand-primary-light/30 to-transparent blur-2xl" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="View screw images"
              className="group relative cursor-zoom-in rounded-3xl bg-gradient-to-b from-white to-brand-sand p-4 shadow-sm outline-none focus-visible:ring-4 focus-visible:ring-brand-gold/40"
            >
              <img
                src={screwImage}
                alt="Glatt drywall screw"
                className="relative w-64 max-w-full rounded-2xl object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:w-80"
              />
              <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-ink/80 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Click to enlarge
              </span>
            </button>
          </div>

          <article className="flex h-full flex-col justify-center rounded-2xl border border-brand-sand-dark bg-gradient-to-b from-white to-brand-sand p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-brand-ink">
              {product.name}
            </h3>
            <p className="mt-3 text-stone-600">{product.description}</p>
            <ul className="mt-6 space-y-2">
              {product.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-center gap-2 text-sm text-stone-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                  {spec}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-brand-sand-dark bg-white/50 p-6 text-center shadow-sm">
          <p className="text-base font-medium text-stone-600">
            We are adding more products to our inventory, check back soon.
          </p>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-ink/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} images`}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-600 shadow transition-colors hover:bg-white hover:text-brand-ink"
            >
              &times;
            </button>

            <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
              <div className="flex items-center justify-center rounded-2xl bg-brand-sand p-6">
                <img
                  src={screwImage}
                  alt="Glatt drywall screw"
                  className="max-h-72 w-full rounded-xl object-contain"
                />
              </div>
              <div className="flex items-center justify-center rounded-2xl bg-brand-sand p-6">
                <img
                  src={screwDrawing}
                  alt="Glatt drywall screw technical drawing"
                  className="max-h-72 w-full rounded-xl object-contain"
                />
              </div>
            </div>

            <div className="px-6 pb-6 text-center sm:px-8">
              <h3 className="text-xl font-semibold text-brand-ink">
                {product.name}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

