import { useEffect, useState } from "react";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { SITE } from "../data/site";
import { cn } from "../utils/cn";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Areas", href: "#areas" },
  { label: "Commercial", href: "#commercial" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

type Props = {
  onRequestCallback: () => void;
};

export default function Header({ onRequestCallback }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility strip — sticky with the nav, both numbers clickable */}
      <div className="bg-brand-800 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[12px] sm:px-6 sm:text-[13px]">
          <span className="hidden items-center gap-1.5 font-medium sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-300" aria-hidden />
            {SITE.credentials}
          </span>
          <span className="font-medium sm:hidden">Gas Safe Registered · NICEIC</span>
          <div className="hidden items-center divide-x divide-white/25 sm:flex">
            <a
              href={SITE.phoneLandlineHref}
              className="flex items-center gap-1.5 px-3 py-0.5 font-semibold tracking-tight transition hover:text-brand-200"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              <span className="tabular-nums">{SITE.phoneLandlineDisplay}</span>
            </a>
            <a
              href={SITE.phoneMobileHref}
              className="flex items-center gap-1.5 px-3 py-0.5 font-semibold tracking-tight transition hover:text-brand-200"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              <span className="tabular-nums">{SITE.phoneMobileDisplay}</span>
            </a>
          </div>
          <a
            href={SITE.phoneMobileHref}
            className="flex items-center gap-1.5 font-semibold tabular-nums sm:hidden"
          >
            <Phone className="h-3 w-3" aria-hidden />
            {SITE.phoneMobileDisplay}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={cn(
          "border-b bg-white/95 backdrop-blur transition-shadow duration-300",
          scrolled ? "border-brand-100 shadow-lg shadow-brand-900/10" : "border-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 shadow-md shadow-brand-700/30">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" aria-hidden>
                <path
                  d="M12 3.5c2.2 1.9 3.4 4 3.4 6.3 0 2.4-1.3 4.2-3.4 6.2-2.1-2-3.4-3.8-3.4-6.2 0-2.3 1.2-4.4 3.4-6.3Z"
                  fill="currentColor"
                />
                <path
                  d="M8.6 12.6c-1.7.7-2.6 1.9-2.6 3.5 0 1.6 1.1 3 3.1 3.6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M15.4 12.6c1.7.7 2.6 1.9 2.6 3.5 0 1.6-1.1 3-3.1 3.6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[17px] font-extrabold text-brand-900">
                Homebase Services
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-600">
                {SITE.tagline}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-brand-50 hover:text-brand-800"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.phoneLandlineHref}
              className="hidden items-center gap-2 rounded-xl border border-brand-200 px-3.5 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-400 hover:bg-brand-50 md:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              <span className="tabular-nums">{SITE.phoneLandlineDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onRequestCallback}
              className="hidden rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-700/25 transition hover:bg-brand-800 sm:inline-flex"
            >
              Request Callback
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 lg:hidden">
            <nav className="grid grid-cols-2 gap-1">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-800"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={SITE.phoneLandlineHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-brand-200 px-3 py-2.5 text-sm font-bold text-brand-800"
              >
                <Phone className="h-4 w-4" aria-hidden />
                <span className="tabular-nums">{SITE.phoneLandlineDisplay}</span>
              </a>
              <a
                href={SITE.phoneMobileHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-brand-200 px-3 py-2.5 text-sm font-bold text-brand-800"
              >
                <Phone className="h-4 w-4" aria-hidden />
                <span className="tabular-nums">{SITE.phoneMobileDisplay}</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onRequestCallback();
              }}
              className="mt-2 w-full rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
            >
              Request Callback
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
