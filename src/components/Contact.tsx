import { contact } from '../data/site';

export default function Contact() {
  return (
    <section id="contact" className="flex min-h-[calc(100dvh-80px)] snap-start flex-col justify-center bg-brand-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Contact Us
            </h2>
            <p className="mt-4 max-w-md text-lg text-stone-300">
              Have a question, a bulk order or a project enquiry? Reach out to{' '}
              <span className="font-semibold text-brand-gold">{contact.name}</span>{' '}
              and our team will get back to you.
            </p>
            <a
              href="#quote"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-ink shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:bg-brand-gold-dark"
            >
              Have an Enquiry?
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="space-y-6">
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
            <div className="flex items-center gap-3 pb-4">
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
    <div className="border-b border-white/10 pb-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-1 block text-lg font-medium text-white transition-colors hover:text-brand-gold"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-lg font-medium text-white">{value}</p>
      )}
    </div>
  );
}
