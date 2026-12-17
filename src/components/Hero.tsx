import screwImage from '../assets/images/Screw tilt 1.svg';
import { brand } from '../data/site';

export default function Hero() {
  return (
    <section
      id="hold-it-together"
      className="site-section hero-section relative flex items-center overflow-hidden bg-brand-ink text-brand-sand"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -right-36 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-brand-gold/20 sm:right-[-8rem] lg:right-[4%] lg:h-[42rem] lg:w-[42rem]">
        <div className="absolute inset-8 rounded-full border border-brand-gold/20" />
        <div className="absolute inset-20 rounded-full border border-brand-gold/20" />
        <div className="absolute inset-32 rounded-full border border-brand-gold/20" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-3 px-6 py-5 sm:px-10 md:py-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold-light lg:mb-7">
            <span className="h-px w-9 bg-brand-gold" />
            Decorative fasteners · Made to be seen
          </p>
          <h2 className="font-brand text-[clamp(4rem,min(10vw,18dvh),9rem)] uppercase leading-[0.78] tracking-tight text-white">
            Hold it
            <br />
            <span className="text-brand-gold">together.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-stone-300 sm:text-lg lg:mt-8">
            {brand.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-9 lg:gap-4">
            <a
              href="#products"
              className="group inline-flex items-center gap-4 rounded-full bg-brand-gold px-6 py-3.5 text-sm font-bold text-brand-ink transition-colors hover:bg-brand-gold-light"
            >
              Explore the range
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                &rarr;
              </span>
            </a>
            <a
              href="#where-to-buy"
              className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold-light"
            >
              Find a stockist
            </a>
          </div>
          <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-3 text-xs uppercase tracking-[0.18em] text-stone-400 lg:mt-10 lg:pt-5">
            <span className="font-brand text-2xl tracking-normal text-brand-gold">01</span>
            <span>Precision in every thread</span>
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-[min(14rem,20dvh)] items-center justify-center lg:max-w-[min(34rem,68dvh)]">
          <div className="absolute inset-[8%] rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="absolute inset-[12%] rounded-full border border-brand-gold/30" />
          <div className="absolute inset-[19%] rounded-full border border-dashed border-brand-gold/35" />
          <div className="absolute inset-[26%] rounded-full bg-[#d7c18a] shadow-[0_0_100px_rgba(194,160,74,0.2)]" />
          <img
            src={screwImage}
            alt="Glatt decorative drywall screw"
            className="relative z-10 w-[68%] -rotate-[13deg] rounded-[12%] drop-shadow-[0_28px_28px_rgba(0,0,0,0.45)]"
          />
          <div className="absolute -right-5 top-[20%] z-20 rounded-full border border-brand-gold/40 bg-brand-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold-light backdrop-blur lg:right-[4%] lg:px-4 lg:py-2">
            Fine thread
          </div>
          <div className="absolute -left-5 bottom-[13%] z-20 rounded-full border border-brand-gold/40 bg-brand-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold-light backdrop-blur lg:left-0 lg:px-4 lg:py-2">
            Flawless finish
          </div>
        </div>
      </div>
      <a
        href="#products"
        aria-label="Scroll to products"
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-stone-400 lg:flex"
      >
        Scroll to discover
        <span className="h-5 w-px bg-brand-gold/70" />
      </a>
    </section>
  );
}
