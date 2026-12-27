import { BadgeCheck, Check, Clock, Phone, ShieldCheck, UtensilsCrossed, Zap } from "lucide-react";
import { HERO_POINTS, SITE, TRUST } from "../data/site";
import { HERO_ENGINEER_BOILER } from "../assets/heroEngineer";
import CallbackForm from "./CallbackForm";

type Props = {
  service: string;
  onServiceChange: (value: string) => void;
};

const TRUST_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  zap: Zap,
  clock: Clock,
  building: UtensilsCrossed,
};

export default function Hero({ service, onServiceChange }: Props) {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-900">
      {/* Forest green ambience */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 12% 0%, rgba(22,163,74,0.35), transparent 60%), radial-gradient(700px 500px at 95% 90%, rgba(20,83,45,0.55), transparent 65%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Copy + photo */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/50 bg-brand-800/60 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-brand-200 backdrop-blur">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-400 text-brand-900">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              {SITE.credentials}
            </span>

            <h1 className="mt-5 font-display text-[2.15rem] font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
              Gas, heating &amp; electrical engineers in Birmingham —
              <span className="text-brand-300"> with a two-hour emergency callout.</span>
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-brand-100/90">
              From our base on Golden Hillock Road in Small Heath we install and repair boilers,
              service cookers, issue landlord CP12 and EICR certificates, and look after restaurant
              and takeaway kitchens — domestic and commercial, across Birmingham, Solihull, Sutton
              Coldfield and Walsall.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE.phoneLandlineHref}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-5 py-3.5 font-display text-[17px] font-extrabold text-brand-900 shadow-xl shadow-brand-950/30 transition hover:bg-brand-50"
              >
                <Phone className="h-5 w-5 text-brand-700" aria-hidden />
                <span className="tabular-nums">{SITE.phoneLandlineDisplay}</span>
              </a>
              <a
                href={SITE.phoneMobileHref}
                className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-white/35 px-5 py-3.5 font-display text-[17px] font-extrabold text-white backdrop-blur transition hover:border-white/70 hover:bg-white/10"
              >
                <Phone className="h-5 w-5 text-brand-300" aria-hidden />
                <span className="tabular-nums">{SITE.phoneMobileDisplay}</span>
              </a>
            </div>

            <p className="mt-4 flex items-start gap-2 text-[13.5px] font-semibold text-brand-100">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              <span>
                Landline {SITE.phoneLandlineDisplay} · emergency mobile {SITE.phoneMobileDisplay} —
                {" "}
                115 Golden Hillock Road, Small Heath, Birmingham B10 0DP
              </span>
            </p>

            <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-[14.5px] text-brand-100">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/25 text-brand-200">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            {/* Hero photograph */}
            <figure className="relative mt-9 overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-brand-950/40">
              <img
                src={HERO_ENGINEER_BOILER}
                alt="Gas Safe registered heating engineer in a navy polo standing beside a modern white wall-mounted combi boiler with visible copper pipework in a bright UK kitchen"
                width={1248}
                height={832}
                loading="eager"
                className="aspect-[16/10] w-full object-cover object-right"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-transparent px-5 pb-4 pt-10">
                <p className="text-[13.5px] font-bold text-white">
                  Boiler installations, repairs and servicing by Gas Safe registered engineers.
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Form column */}
          <div className="lg:pt-2">
            <CallbackForm service={service} onServiceChange={onServiceChange} />
          </div>
        </div>

        {/* Real credentials bar (replaces the old invented stats) */}
        <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((item) => {
            const Icon = TRUST_ICONS[item.icon] ?? ShieldCheck;
            return (
              <div key={item.title} className="bg-brand-900/70 px-5 py-5 backdrop-blur">
                <dt className="flex items-center gap-2 font-display text-[15.5px] font-extrabold leading-snug text-white">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-500/25 text-brand-200">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  {item.title}
                </dt>
                <dd className="mt-2 text-[13px] font-medium leading-snug text-brand-200">
                  {item.sub}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
