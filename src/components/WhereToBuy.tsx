import { distributor } from '../data/site';

const highlights = [
  {
    icon: '📦',
    title: 'Bulk & Wholesale',
    detail: 'Stocked for large-volume and project orders.',
  },
  {
    icon: '🏬',
    title: 'Authorised Stockist',
    detail: 'Genuine Glatt products, sourced direct.',
  },
  {
    icon: '🚚',
    title: 'Fast Local Supply',
    detail: 'Quick dispatch across Bengaluru & beyond.',
  },
  {
    icon: '🤝',
    title: 'Trade Enquiries',
    detail: 'Dealer and retailer partnerships welcome.',
  },
];

export default function WhereToBuy() {
  return (
    <section
      id="where-to-buy"
      className="flex min-h-[calc(100dvh-80px)] snap-start flex-col justify-center bg-gradient-to-b from-white via-stone-100 to-stone-200 py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            Where to Buy
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-stone-600">
            Glatt products are proudly distributed by{' '}
            <span className="font-semibold text-brand-primary">{distributor.name}</span>.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
          {/* Left: distributor card + highlights */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-brand-sand-dark bg-white p-6 shadow-lg shadow-brand-ink/10 ring-1 ring-black/5">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold-dark">
                Stock Point
              </span>
              <h3 className="mt-2 text-xl font-semibold text-brand-ink">
                {distributor.name}
              </h3>
              <p className="mt-2 text-stone-600">{distributor.address}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`tel:${distributor.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-brand-ink shadow-sm transition-colors hover:border-brand-gold hover:text-brand-gold-dark"
                >
                  Call {distributor.phone}
                </a>
                <a
                  href={distributor.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-transform hover:scale-105 hover:bg-brand-primary-dark"
                >
                  Open in Google Maps
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-sand-dark bg-white/70 p-5 shadow-sm"
                >
                  <span aria-hidden="true" className="text-2xl">
                    {item.icon}
                  </span>
                  <h4 className="mt-2 text-sm font-semibold text-brand-ink">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-stone-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: always-visible map */}
          <div className="relative min-h-[18rem] overflow-hidden rounded-2xl border border-brand-sand-dark shadow-lg shadow-brand-ink/10 ring-1 ring-black/5 lg:min-h-0">
            <iframe
              title={`${distributor.name} on Google Maps`}
              src={distributor.mapsEmbedUrl}
              className="h-full w-full border-0"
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
