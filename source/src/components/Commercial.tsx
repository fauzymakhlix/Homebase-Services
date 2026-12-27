import { Check, Flame, Phone, UtensilsCrossed } from "lucide-react";
import { SITE } from "../data/site";
import { KITCHEN_CHEF, KITCHEN_COMMERCIAL } from "../assets/kitchen";

const COMMERCIAL = [
  "Gas and electrical certification for restaurants, takeaways and catering premises",
  "Tandoori oven repair and servicing, including safe gas connection",
  "Extractor canopy cleaning and repair to keep extraction working",
  "Cooker installation and repair for commercial kitchens and domestic homes",
];

export default function Commercial({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section id="commercial" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative">
            <img
              src={KITCHEN_COMMERCIAL}
              alt="Stainless steel pots on a counter in a professional commercial kitchen"
              width={1200}
              height={627}
              loading="lazy"
              className="aspect-[16/11] w-full rounded-3xl border border-slate-200 object-cover shadow-2xl shadow-brand-900/15"
            />
            <div className="absolute -bottom-6 left-5 flex items-center gap-3 rounded-2xl border border-brand-200 bg-white px-4 py-3 shadow-xl shadow-brand-900/15">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 text-white">
                <UtensilsCrossed className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-[15px] font-extrabold leading-tight text-brand-900">
                  Commercial kitchens
                </p>
                <p className="text-[12.5px] text-slate-500">Restaurants &amp; takeaways</p>
              </div>
            </div>
            <img
              src={KITCHEN_CHEF}
              alt="Chef working behind a serving counter in a restaurant kitchen"
              width={600}
              height={315}
              loading="lazy"
              className="absolute -right-3 -top-5 hidden aspect-[16/9] w-44 rounded-2xl border-4 border-white object-cover shadow-xl sm:block lg:-right-6 lg:w-56"
            />
          </div>

          <div className="lg:pl-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-brand-700 ring-1 ring-brand-200">
              <Flame className="h-3.5 w-3.5" aria-hidden />
              Commercial &amp; catering
            </span>
            <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-tight text-brand-900 sm:text-[2.6rem]">
              Commercial kitchen work that keeps you trading
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
              Alongside domestic plumbing and heating, we look after restaurant and takeaway
              kitchens across Birmingham — gas and electrical certificates, tandoori ovens, extractor
              canopies and cookers. Because the same team covers both trades, one visit can deal with
              the gas side and the electrics.
            </p>

            <ul className="mt-6 space-y-3">
              {COMMERCIAL.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[15px] leading-relaxed text-slate-700">{c}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onEnquire}
                className="rounded-xl bg-brand-700 px-5 py-3.5 font-display text-[16px] font-extrabold text-white shadow-lg shadow-brand-700/25 transition hover:bg-brand-800"
              >
                Book a site visit
              </button>
              <a
                href={SITE.phoneMobileHref}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-200 px-5 py-3.5 font-display text-[16px] font-extrabold text-brand-800 transition hover:border-brand-400 hover:bg-brand-50"
              >
                <Phone className="h-4 w-4" aria-hidden />
                <span className="tabular-nums">{SITE.phoneMobileDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
