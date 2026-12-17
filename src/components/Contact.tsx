import { contact } from '../data/site';

export default function Contact() {
  return (
    <section id="contact" className="site-section relative flex flex-col justify-center overflow-hidden bg-brand-ink py-[clamp(1.5rem,6dvh,5rem)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-36 h-[34rem] w-[34rem] rounded-full border border-brand-gold/10" />
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div className="flex flex-col justify-between">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-light">A real person. A good conversation.</p>
              <h2 className="font-brand text-6xl uppercase leading-[0.82] tracking-tight sm:text-8xl">
                Let&apos;s
                <br />
                talk
              </h2>
              <p className="mt-4 max-w-md text-base leading-6 text-stone-300">
              Have a question, a bulk order or a project enquiry? Reach out to{' '}
              <span className="font-semibold text-brand-gold">{contact.name}</span>{' '}
              and our team will get back to you.
              </p>
            </div>
            <a
              href="#quote"
              className="mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-brand-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.13em] text-brand-ink transition-colors hover:bg-brand-gold-light md:mt-8"
            >
              Send an enquiry
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4 sm:p-8">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold-light">Glatt India · Get in touch</p>
            <ContactRow label="Company" value={contact.name} />
            <ContactRow
              label="Email"
              value={contact.email}
              href={`mailto:${contact.email}`}
            />
            <ContactRow
              label="Phone"
              value={contact.phone}
              href={`tel:${contact.phone.replace(/\s+/g, '')}`}
            />
            <ContactRow label="Office" value={contact.address} />
            <div className="flex items-center gap-3 pt-3">
              <span
                aria-hidden="true"
                className="flex h-7 w-10 flex-col overflow-hidden rounded-sm shadow ring-1 ring-white/20"
              >
                <span className="flex-1 bg-[#FF9933]" />
                <span className="flex flex-1 items-center justify-center bg-white">
                  <span className="block h-2 w-2 rounded-full border border-[#000080]" />
                </span>
                <span className="flex-1 bg-[#138808]" />
              </span>
              <span className="text-lg font-medium text-white">India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactRowProps {
  label: string;
  value: string;
  href?: string;
}

function ContactRow({ label, value, href }: ContactRowProps) {
  return (
    <div className="border-b border-white/10 pb-2">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-1 block break-words text-base font-medium text-white transition-colors hover:text-brand-gold"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-base font-medium text-white">{value}</p>
      )}
    </div>
  );
}
