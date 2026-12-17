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
    <section id="products" className="site-section relative flex flex-col justify-center overflow-hidden bg-[#f2efe7] py-[clamp(1.5rem,5dvh,4rem)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-brand-ink/5" />
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mb-4 flex items-end justify-between gap-6 border-b border-brand-ink/15 pb-4 lg:mb-6 lg:pb-5">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-dark">The collection · 01</p>
            <h2 className="font-brand text-5xl uppercase leading-none tracking-tight text-brand-ink sm:text-7xl">
              Made to hold.
            </h2>
          </div>
          <p className="hidden max-w-xs pb-1 text-sm leading-6 text-stone-600 sm:block">
            Purpose-built fasteners where strength meets a clean, considered finish.
          </p>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="relative flex items-center justify-center overflow-hidden rounded-[1.75rem] bg-[#ded6c3] p-5 lg:p-8">
            <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(17,17,17,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,.08)_1px,transparent_1px)] [background-size:32px_32px]" />
            <span className="absolute left-6 top-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink/60">Glatt / Drywall series</span>
            <span className="absolute bottom-6 left-6 font-brand text-5xl text-brand-ink/10">01</span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="View screw images"
              className="group relative z-10 flex h-full w-full cursor-zoom-in items-center justify-center rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-brand-gold/50"
            >
              <img
                src={screwImage}
                alt="Glatt drywall screw"
                className="relative max-h-[min(10rem,21dvh)] aspect-square w-auto max-w-[min(70%,24rem)] rounded-[12%] object-contain drop-shadow-[0_24px_20px_rgba(17,17,17,0.2)] transition-transform duration-500 group-hover:scale-105 md:max-h-[min(20rem,36dvh)]"
              />
              <span className="pointer-events-none absolute bottom-0 right-0 rounded-full bg-brand-ink px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View details&nbsp; +
              </span>
            </button>
          </div>

          <article className="flex flex-col justify-between rounded-[1.75rem] bg-brand-ink p-5 text-white lg:p-9">
            <div>
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                Featured fastener
              </span>
              <h3 className="mt-3 font-brand text-4xl uppercase leading-[0.9] text-white lg:mt-5 lg:text-6xl">
                {product.name}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-stone-300 lg:mt-5">
                {product.description}
              </p>
            </div>
            <div className="mt-4 border-t border-white/15 pt-3 lg:mt-8 lg:pt-5">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold-light lg:mb-4">Product specifications</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1 lg:gap-x-4 lg:gap-y-3">
                {product.specs.map((spec, index) => (
                  <li key={spec} className="flex items-center gap-3 text-xs text-stone-200">
                    <span className="font-brand text-xl text-brand-gold">{String(index + 1).padStart(2, '0')}</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-ink/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} images`}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] bg-[#f2efe7] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-ink text-xl text-white shadow transition-colors hover:bg-brand-gold hover:text-brand-ink"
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
              <h3 className="font-brand text-3xl uppercase text-brand-ink">
                {product.name}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

