import { useState } from 'react';
import { contact } from '../data/site';

// Optional Formspree endpoint (e.g. https://formspree.io/f/abcXYZ).
// Set VITE_FORMSPREE_ENDPOINT in .env to send the form directly by email.
// If it's left blank, the form gracefully falls back to opening the visitor's
// own mail app via a mailto: link.
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function QuoteForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  function openMailClient() {
    const subject = `Enquiry from ${name || 'a customer'}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      '',
      'Details:',
      message,
    ].join('\n');

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // No endpoint configured → fall back to the visitor's mail app.
    if (!FORMSPREE_ENDPOINT) {
      openMailClient();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          _subject: `Enquiry from ${name || 'a customer'}`,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="quote" className="flex min-h-[calc(100dvh-80px)] snap-start flex-col justify-center bg-gradient-to-b from-stone-200 via-stone-300 to-stone-400 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            Have an Enquiry?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
            {FORMSPREE_ENDPOINT
              ? 'Fill in the details below and our team will get back to you.'
              : 'Fill in the details below and your email app will open with a ready-to-send message addressed to our team.'}
          </p>
        </div>

        {status === 'success' ? (
          <div className="mt-12 rounded-2xl border border-brand-sand-dark bg-brand-sand p-10 text-center shadow-sm">
            <p className="text-2xl font-semibold text-brand-ink">Thank you!</p>
            <p className="mt-2 text-stone-600">
              Your message has been sent. We&apos;ll be in touch shortly.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-6 rounded-full border border-brand-ink/15 bg-white px-6 py-2.5 text-sm font-semibold text-brand-ink shadow-sm transition-colors hover:border-brand-gold hover:text-brand-gold-dark"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-12 grid gap-6 rounded-2xl border border-brand-sand-dark bg-brand-sand p-8 shadow-sm sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Name" htmlFor="q-name">
                <input
                  id="q-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder="Your name"
                />
              </Field>
              <Field label="Email" htmlFor="q-email">
                <input
                  id="q-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="you@example.com"
                />
              </Field>
            </div>

            <Field label="Phone (optional)" htmlFor="q-phone">
              <input
                id="q-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input"
                placeholder="+91 00000 00000"
              />
            </Field>

            <Field label="What do you need?" htmlFor="q-message">
              <textarea
                id="q-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input resize-none"
                placeholder="Tell us the products, quantities and any details…"
              />
            </Field>

            {status === 'error' && (
              <p className="text-sm font-medium text-red-700">
                Something went wrong. Please try again or email us directly at{' '}
                <a
                  href={`mailto:${contact.email}`}
                  className="underline underline-offset-2"
                >
                  {contact.email}
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="justify-self-start rounded-full bg-brand-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-transform hover:scale-105 hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending'
                ? 'Sending…'
                : FORMSPREE_ENDPOINT
                  ? 'Send Message'
                  : 'Compose Email'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}

function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-sm font-medium text-stone-700">
        {label}
      </span>
      {children}
    </label>
  );
}
