import { Mail, MapPin, Phone, ShieldCheck, Zap } from "lucide-react";
import { AREAS, SERVICES, SITE } from "../data/site";

type Props = {
  onSelectService: (id: string) => void;
};

export default function Footer({ onSelectService }: Props) {
  return (
    <footer className="bg-brand-950 pb-28 pt-14 text-brand-100 md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.15fr]">
          <div>
            <p className="font-display text-[19px] font-extrabold text-white">{SITE.name}</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-brand-200/85">
              Plumbing, heating and electrical engineers based in Small Heath, Birmingham. Gas Safe
              registered and NICEIC approved, working for domestic and commercial clients across
              Birmingham, Solihull, Sutton Coldfield and Walsall.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-xl border border-brand-800 bg-brand-900 px-3.5 py-2 text-[13px] font-bold text-brand-100">
                <ShieldCheck className="h-4 w-4 text-brand-400" aria-hidden />
                {SITE.gasSafe}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-brand-800 bg-brand-900 px-3.5 py-2 text-[13px] font-bold text-brand-100">
                <Zap className="h-4 w-4 text-brand-400" aria-hidden />
                {SITE.niceic}
              </span>
            </div>
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-400">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(s.id)}
                    className="text-left text-[14px] text-brand-200/85 transition hover:text-white"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-400">
              Areas covered
            </p>
            <ul className="mt-4 space-y-2.5">
              {AREAS.map((a) => (
                <li key={a.id} className="text-[14px] text-brand-200/85">
                  <a href="#areas" className="transition hover:text-white">
                    {a.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-brand-200/70">
              Gas and electrical certification, boiler work and commercial kitchen servicing across
              all four areas.
            </p>
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-400">
              Contact
            </p>
            <ul className="mt-4 space-y-3.5 text-[14px]">
              <li>
                <a
                  href={SITE.phoneLandlineHref}
                  className="flex items-center gap-2.5 font-bold tabular-nums text-white transition hover:text-brand-300"
                >
                  <Phone className="h-4 w-4 text-brand-400" aria-hidden />
                  {SITE.phoneLandlineDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneMobileHref}
                  className="flex items-center gap-2.5 font-bold tabular-nums text-white transition hover:text-brand-300"
                >
                  <Phone className="h-4 w-4 text-brand-400" aria-hidden />
                  {SITE.phoneMobileDisplay}
                  <span className="rounded-full bg-brand-900 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-brand-300">
                    Emergency
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 break-all transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-400" aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 leading-relaxed text-brand-200/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
                <span>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                  <br />
                  {SITE.addressLine3}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-brand-900 pt-6 text-[13px] text-brand-200/70">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{SITE.credentials}</span>
            <span className="hidden sm:inline">·</span>
            <span>{SITE.areasLine}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
