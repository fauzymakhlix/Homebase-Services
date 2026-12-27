import {
  ArrowUp,
  CookingPot,
  Fan,
  Flame,
  Microwave,
  ShieldCheck,
  UtensilsCrossed,
  Wrench,
  Zap,
} from "lucide-react";
import { SERVICES, type Service } from "../data/site";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  flame: Flame,
  wrench: Wrench,
  shield: ShieldCheck,
  utensils: UtensilsCrossed,
  oven: CookingPot,
  fan: Fan,
  cooker: Microwave,
  zap: Zap,
};

type Props = {
  onSelectService: (id: string) => void;
};

export default function Services({ onSelectService }: Props) {
  return (
    <section id="services" className="relative bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-brand-700 ring-1 ring-brand-200">
            Our services
          </span>
          <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-tight text-brand-900 sm:text-[2.6rem]">
            Eight services, one number to call
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
            Boilers, cookers, landlord certificates, commercial kitchens and electrical work — all
            handled by our own Gas Safe and NICEIC approved engineers. Tap{" "}
            <strong className="text-brand-800">Learn more</strong> on any service and we will take
            you to the callback form with that service already selected.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s: Service, i) => {
            const Icon = ICONS[s.icon] ?? Wrench;
            return (
              <article
                key={s.id}
                className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-brand-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="h-[22px] w-[22px]" />
                  </span>
                  <span className="text-[11px] font-bold tabular-nums text-slate-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[17.5px] font-extrabold leading-snug text-brand-900">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{s.blurb}</p>

                <ul className="mt-4 space-y-1.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[13px] text-slate-500">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                      {b}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[12.5px] font-bold uppercase tracking-wide text-brand-700">
                  {s.tag}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectService(s.id)}
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg text-[14px] font-bold text-brand-700 underline decoration-brand-200 decoration-2 underline-offset-4 transition hover:text-brand-900 hover:decoration-brand-600"
                  aria-label={`Learn more about ${s.title} and request a callback`}
                >
                  Learn more
                  <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
