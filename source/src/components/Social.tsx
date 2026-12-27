import { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { FAQS, REVIEWS, SITE } from "../data/site";
import { cn } from "../utils/cn";

export function Reviews() {
  return (
    <section id="reviews" className="bg-brand-900 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-800/60 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-brand-200">
              Reviews
            </span>
            <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-tight text-white sm:text-[2.6rem]">
              Recommended by Birmingham households, landlords &amp; takeaways
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-brand-800/60 px-5 py-3.5 backdrop-blur">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/25 text-brand-200">
              <Quote className="h-4 w-4" aria-hidden />
            </span>
            <p className="text-[14px] font-bold text-white">
              In our customers&rsquo; own words
              <span className="block text-[12.5px] font-medium text-brand-200">
                Domestic &amp; commercial clients
              </span>
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-2xl border border-white/15 bg-brand-800/50 p-6 backdrop-blur"
            >
              <Quote className="h-7 w-7 text-brand-400" aria-hidden />
              <blockquote className="mt-3 flex-1 text-[15.5px] leading-relaxed text-brand-50">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-white/10 pt-4">
                <p className="font-display text-[15px] font-extrabold text-white">{r.name}</p>
                <p className="text-[13px] text-brand-300">{r.place}</p>
                <p className="mt-1 text-[12.5px] font-semibold uppercase tracking-wider text-brand-400">
                  {r.context}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-brand-700 ring-1 ring-brand-200">
              FAQ
            </span>
            <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-tight text-brand-900 sm:text-[2.6rem]">
              Common questions
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-slate-600">
              Still not sure? Speak to a real engineer on{" "}
              <a
                href={SITE.phoneLandlineHref}
                className="font-bold tabular-nums text-brand-700 underline decoration-brand-300 underline-offset-2"
              >
                {SITE.phoneLandlineDisplay}
              </a>{" "}
              or{" "}
              <a
                href={SITE.phoneMobileHref}
                className="font-bold tabular-nums text-brand-700 underline decoration-brand-300 underline-offset-2"
              >
                {SITE.phoneMobileDisplay}
              </a>
              .
            </p>
          </div>

          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={cn("bg-white", isOpen && "bg-brand-50/40")}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-[16.5px] font-bold text-brand-900">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>
                  <div
                    className={cn(
                      "grid overflow-hidden transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0">
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section className="relative overflow-hidden bg-brand-700 py-16 lg:py-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 300px at 80% 20%, rgba(255,255,255,0.16), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div>
          <h2 className="font-display text-[1.9rem] font-extrabold leading-tight text-white sm:text-[2.3rem]">
            Boiler, electrics or kitchen equipment — talk to an engineer today.
          </h2>
          <p className="mt-2 text-[16px] text-brand-100">
            {SITE.addressFull}
            <span className="mt-1 block text-[14.5px] text-brand-200/90">
              2-hour emergency callout · {SITE.areasLine}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SITE.phoneLandlineHref}
            className="rounded-xl bg-white px-5 py-3.5 font-display text-[16px] font-extrabold text-brand-900 shadow-lg transition hover:bg-brand-50"
          >
            <span className="tabular-nums">{SITE.phoneLandlineDisplay}</span>
          </a>
          <a
            href={SITE.phoneMobileHref}
            className="rounded-xl border-2 border-white/40 px-5 py-3.5 font-display text-[16px] font-extrabold text-white transition hover:border-white hover:bg-white/10"
          >
            <span className="tabular-nums">{SITE.phoneMobileDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onEnquire}
            className="rounded-xl border-2 border-white/40 px-5 py-3.5 font-display text-[16px] font-extrabold text-white transition hover:border-white hover:bg-white/10"
          >
            Request Callback
          </button>
        </div>
      </div>
    </section>
  );
}
