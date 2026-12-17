import { distributor } from '../data/site';

const highlights = [
  {
    title: 'Bulk & Wholesale',
    detail: 'Stocked for large-volume and project orders.',
  },
  {
    title: 'Authorised Stockist',
    detail: 'Genuine Glatt products, sourced direct.',
  },
  {
    title: 'Fast Local Supply',
    detail: 'Quick dispatch across Bengaluru & beyond.',
  },
  {
    title: 'Trade Enquiries',
    detail: 'Dealer and retailer partnerships welcome.',
  },
];

export default function WhereToBuy() {
  return (
    <section
      id="where-to-buy"
      className="site-section relative flex flex-col justify-center overflow-hidden bg-[#e8e3d8] py-4 md:py-[clamp(1.25rem,3dvh,3rem)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 -top-48 h-[38rem] w-[38rem] rounded-full border border-brand-ink/5" />
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-brand-ink/15 pb-3 lg:mb-6 lg:gap-5 lg:pb-5">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-dark">In good company · Bengaluru</p>
            <h2 className="font-brand text-5xl uppercase leading-none text-brand-ink sm:text-7xl">Get it close.</h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 text-stone-600 sm:block">
            Glatt products are proudly distributed by{' '}
            <span className="font-semibold text-brand-ink">{distributor.name}</span>.
          </p>
        </div>

        <div className="grid items-stretch gap-3 md:grid-cols-[0.9fr_1.1fr] lg:gap-5">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="rounded-[1.5rem] bg-brand-ink p-4 text-white lg:p-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold-light">Authorised stock point</span>
              <h3 className="mt-2 font-brand text-3xl uppercase leading-none lg:text-5xl">
                {distributor.name}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-5 text-stone-300">{distributor.address}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`tel:${distributor.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold-light"
                >
                  Call {distributor.phone}
                </a>
                <a
                  href={distributor.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-3 py-2 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-gold-light"
                >
                  Open in Google Maps
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-ink/10 bg-[#f7f5ef]/70 p-2.5 lg:p-3"
                >
                  <span aria-hidden="true" className="hidden font-brand text-xl leading-none text-brand-gold-dark lg:block">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h4 className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-ink">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-4 text-stone-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[clamp(7rem,15dvh,9rem)] overflow-hidden rounded-[1.5rem] border border-brand-ink/10 bg-white shadow-xl shadow-brand-ink/10">
            <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-brand-ink px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white shadow-lg">
              Find us in Peenya
            </div>
            <iframe
              title={`${distributor.name} on Google Maps`}
              src={distributor.mapsEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
