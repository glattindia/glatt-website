import Logo from '../components/Logo';

export default function UnderConstruction() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 px-6 text-center text-slate-100">
      <Logo className="mb-8 h-16 w-auto" />

      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        Glatt
      </h1>

      <p className="mt-6 max-w-xl text-lg text-slate-300 sm:text-xl">
        We&rsquo;re building something great &mdash; check back soon.
      </p>

      <div className="mt-10 flex items-center gap-3 text-sm uppercase tracking-widest text-brand-accent">
        <span className="h-2 w-2 animate-pulse rounded-full bg-brand-accent" />
        Under Construction
      </div>

      <footer className="absolute bottom-6 text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Glatt. All rights reserved.
      </footer>
    </main>
  );
}
