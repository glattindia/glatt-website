import Logo from '../components/Logo';

export default function UnderConstruction() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-white via-slate-50 to-slate-200 px-6 text-center text-slate-800">
      <Logo className="mb-8 h-56 w-56 object-contain sm:h-72 sm:w-72" />

      <p className="mt-2 max-w-xl text-lg text-slate-600 sm:text-xl">
        We&rsquo;re building something great &mdash; check back soon.
      </p>

      <div className="mt-10 flex items-center gap-3 text-sm uppercase tracking-widest text-slate-500">
        <span className="h-2 w-2 animate-pulse rounded-full bg-slate-400" />
        Under Construction
      </div>

      <footer className="absolute bottom-6 text-xs text-slate-400">
        {new Date().getFullYear()} Glatt. All rights reserved.
      </footer>
    </main>
  );
}
