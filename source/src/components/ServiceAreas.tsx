import { useState } from "react";
import { ChevronDown, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { AREAS, SITE, type Area } from "../data/site";
import { cn } from "../utils/cn";

type Props = {
  onSelectArea: (name: string) => void;
};

export default function ServiceAreas({ onSelectArea }: Props) {
  const [active, setActive] = useState<string | null>("birmingham");

  function toggle(area: Area) {
    setActive((prev) => (prev === area.id ? null : area.id));
  }

  return (
    <section id="areas" className="relative overflow-hidden bg-brand-50 py-16 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(21,128,61,0.18) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-brand-700 ring-1 ring-brand-200">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Coverage
          </span>
          <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-tight text-brand-900 sm:text-[2.6rem]">
            Tap your area to see what we cover
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
            We work across four areas, all run from our base on Golden Hillock Road in Small Heath.
            Select an area to see the neighbourhoods we visit and how to book.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => {
            const open = active === area.id;
            return (
              <div
                key={area.id}
                className={cn(
                  "self-start rounded-2xl border bg-white transition-all duration-300",
                  open
                    ? "border-brand-500 shadow-xl shadow-brand-900/10 ring-2 ring-brand-200"
                    : "border-slate-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggle(area)}
                  aria-expanded={open}
                  className="w-full p-5 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-xl transition",
                        open ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-700",
                      )}
                    >
                      <MapPin className="h-[22px] w-[22px]" aria-hidden />
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300",
                        open && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </div>

                  <h3 className="mt-4 font-display text-[19px] font-extrabold text-brand-900">
                    {area.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-semibold text-slate-500">{area.distance}</p>

                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand-50 px-3 py-2.5 ring-1 ring-brand-100">
                    <Clock className="h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                    <span className="text-[13px] font-bold text-brand-800">{area.emergency}</span>
                  </div>

                  <p className="mt-3 text-[12.5px] font-semibold uppercase tracking-wider text-brand-600">
                    {open ? "Showing local details" : "Tap for local details"}
                  </p>
                </button>

                <div
                  className={cn(
                    "grid overflow-hidden transition-all duration-300 ease-out",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0">
                    <div className="border-t border-slate-100 px-5 pb-5 pt-4">
                      <p className="flex items-start gap-2 text-[14px] font-bold leading-snug text-brand-900">
                        <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                        {area.response}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
                        {area.note}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {area.coverage.map((c) => (
                          <span
                            key={c}
                            className="rounded-full bg-slate-100 px-2.5 py-1 text-[12px] font-medium text-slate-600"
                          >
                            {c.trim()}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectArea(area.name)}
                          className="rounded-xl bg-brand-700 px-3 py-2.5 text-[13px] font-bold text-white transition hover:bg-brand-800"
                        >
                          Request a visit
                        </button>
                        <a
                          href={SITE.phoneMobileHref}
                          className="flex items-center justify-center gap-1.5 rounded-xl border border-brand-200 px-3 py-2.5 text-[13px] font-bold text-brand-800 transition hover:bg-brand-50"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden />
                          Call
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 rounded-2xl border border-brand-200 bg-white px-5 py-4 text-[14.5px] leading-relaxed text-slate-600">
          <strong className="text-brand-900">Not sure if we reach you?</strong> We are based at{" "}
          <strong className="text-brand-800">{SITE.addressFull}</strong> and work across Birmingham,
          Solihull, Sutton Coldfield and Walsall. Call{" "}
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
          </a>{" "}
          and we will confirm a slot for your postcode.
        </p>
      </div>
    </section>
  );
}
