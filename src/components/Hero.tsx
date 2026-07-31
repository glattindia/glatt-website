import bottomDesign from '../assets/images/Bottom Design Stripped Glatt.svg';
import { brand } from '../data/site';
import Logo from './Logo';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100dvh-80px)] snap-start flex-col justify-center overflow-hidden bg-gradient-to-b from-white via-stone-100 to-stone-200"
    >
      {/* Decorative brand artwork behind the landing content */}
      <img
        src={bottomDesign}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-bottom opacity-10 brightness-0"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-full bg-white/40 py-16 ring-1 ring-brand-ink/5">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h1 className="sr-only">Glatt — Decorative Screws &amp; Fasteners</h1>
            <Logo className="mx-auto h-64 w-auto object-contain drop-shadow-sm sm:h-80 lg:h-96" />
            <p className="mx-auto -mt-4 max-w-xl text-lg text-stone-600">
              {brand.description}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#products"
                className="rounded-full bg-brand-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-transform hover:scale-105 hover:bg-brand-primary-dark"
              >
                Explore Products
              </a>
              <a
                href="#where-to-buy"
                className="rounded-full border border-brand-gold px-7 py-3 text-sm font-semibold text-brand-gold-dark transition-colors hover:bg-brand-gold hover:text-white"
              >
                Where to Buy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
