import { useEffect, useRef, useState } from 'react';

export default function Navbar() {
  const [loginOpen, setLoginOpen] = useState(false);
  const loginRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setLoginOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#dashboard" className="group inline-flex items-center gap-3" onClick={() => setLoginOpen(false)}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900 text-xs font-bold tracking-[0.24em] text-white shadow-sm transition group-hover:scale-[1.02]">
            AP
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-slate-900">Adpilot</span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.22em] text-slate-400">Ad decision dashboard</span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href="#dashboard"
            aria-current="page"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
            onClick={() => setLoginOpen(false)}
          >
            Dashboard
          </a>
          <a
            href="#roadmap"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            onClick={() => setLoginOpen(false)}
          >
            Coming Soon
          </a>

          <div ref={loginRef} className="relative">
            <button
              type="button"
              onClick={() => setLoginOpen((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-900 hover:shadow"
              aria-label="Login or signup"
              aria-expanded={loginOpen}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 21a8 8 0 10-16 0" />
                <circle cx="12" cy="8" r="3.25" />
              </svg>
            </button>

            {loginOpen ? (
              <div className="absolute right-0 top-12 w-52 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-xl">
                <div className="font-medium text-slate-900">Login / Signup</div>
                <div className="mt-1 text-slate-500">Coming Soon</div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}
