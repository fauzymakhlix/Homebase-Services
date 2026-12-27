import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import {
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  User,
} from "lucide-react";
import { AREAS, SERVICES, SITE } from "../data/site";
import { cn } from "../utils/cn";

export type CallbackFormHandle = {
  focusFirstField: () => void;
};

type Props = {
  service: string;
  onServiceChange: (value: string) => void;
};

type Errors = Partial<Record<"name" | "phone" | "service" | "postcode", string>>;

const NAME_RE = /^[a-z ,.'-]{2,60}$/i;
const UK_PHONE_RE = /^(?:\+?44[\s-]?\d{3,4}[\s-]?\d{3,4}[\s-]?\d{3,4}|\d{10,11})$/i;
const POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

function normalisePhone(raw: string) {
  return raw.replace(/[^\d+]/g, "");
}

const CallbackForm = forwardRef<HTMLDivElement, Props>(function CallbackForm(
  { service, onServiceChange },
  ref,
) {
  const nameRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState({
    name: "",
    phone: "",
    postcode: "",
    area: "Birmingham",
    preferred: "As soon as possible",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<null | { name: string; service: string; ref: string }>(
    null,
  );
  const [highlight, setHighlight] = useState(false);

  const serviceLabel = useMemo(
    () => SERVICES.find((s) => s.id === service)?.title ?? "General enquiry",
    [service],
  );

  /** Flash the card whenever something elsewhere (service cards, area pills) scrolls back here. */
  useEffect(() => {
    const handler = () => setHighlight(true);
    window.addEventListener("homebase:form-flash", handler);
    return () => window.removeEventListener("homebase:form-flash", handler);
  }, []);

  /** Area cards can pre-fill the area dropdown. */
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ area: string }>).detail;
      if (detail?.area) setValues((prev) => ({ ...prev, area: detail.area }));
    };
    window.addEventListener("homebase:area-selected", handler);
    return () => window.removeEventListener("homebase:area-selected", handler);
  }, []);

  useEffect(() => {
    if (!highlight) return;
    const t = window.setTimeout(() => setHighlight(false), 1600);
    return () => window.clearTimeout(t);
  }, [highlight]);

  function validate(next: typeof values, svc: string): Errors {
    const errs: Errors = {};
    if (!next.name.trim()) errs.name = "Please tell us your name.";
    else if (!NAME_RE.test(next.name.trim()))
      errs.name = "Letters, spaces, hyphens and apostrophes only.";

    const phone = normalisePhone(next.phone);
    if (!next.phone.trim()) errs.phone = "A phone number is required for the callback.";
    else if (!UK_PHONE_RE.test(phone))
      errs.phone = "Enter a valid UK number, e.g. 07700 900123.";

    if (!svc) errs.service = "Choose the work you need.";
    if (!next.postcode.trim()) errs.postcode = "We need a postcode to find the nearest van.";
    else if (!POSTCODE_RE.test(next.postcode.trim()))
      errs.postcode = "Enter a full UK postcode, e.g. B10 0DP.";
    return errs;
  }

  function set<K extends keyof typeof values>(key: K, value: string) {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      setErrors((prevErrs) => {
        if (!touched[key] && !touched.name) return prevErrs;
        const re = validate(next, service);
        const keep: Errors = {};
        (["name", "phone", "service", "postcode"] as const).forEach((f) => {
          if (prevErrs[f] && re[f]) keep[f] = re[f];
        });
        return keep;
      });
      return next;
    });
  }

  function handleBlur(field: keyof typeof values) {
    setTouched((p) => ({ ...p, [field]: true }));
    setErrors(validate(values, service));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values, service);
    setErrors(errs);
    setTouched({ name: true, phone: true, service: true, postcode: true });
    if (Object.keys(errs).length > 0) {
      const first = errs.name
        ? nameRef.current
        : document.getElementById(`${errs.phone ? "cb-phone" : errs.service ? "cb-service" : "cb-postcode"}`);
      first?.focus();
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const ref = `HS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`;
    setSubmitted({ name: values.name.trim().split(/\s+/)[0], service: serviceLabel, ref });
  }

  function resetForm() {
    setValues({
      name: "",
      phone: "",
      postcode: "",
      area: "Birmingham",
      preferred: "As soon as possible",
      notes: "",
    });
    setErrors({});
    setTouched({});
    setSubmitted(null);
    window.setTimeout(() => nameRef.current?.focus(), 50);
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-3.5 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4";

  if (submitted) {
    return (
      <div
        ref={ref}
        id="callback"
        className="overflow-hidden rounded-3xl border border-brand-200 bg-white shadow-2xl shadow-brand-900/15"
      >
        <div className="bg-brand-700 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BadgeCheck className="h-6 w-6 shrink-0" aria-hidden />
            <p className="font-display text-lg font-extrabold tracking-tight">
              Request confirmed
            </p>
          </div>
        </div>

        <div className="px-6 py-7">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
              <CheckCircle2 className="h-7 w-7" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[19px] font-bold leading-snug text-brand-900">
                Thanks {submitted.name} — your callback request has been logged.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We&rsquo;ve booked in a <strong className="text-slate-900">{submitted.service}</strong>{" "}
                enquiry for <strong className="text-slate-900">{values.area}</strong>{" "}
                (<span className="tabular-nums">{values.postcode.toUpperCase()}</span>). We&rsquo;ll
                ring{" "}
                <a
                  href={`tel:${values.phone.replace(/[^\d+]/g, "")}`}
                  className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2"
                >
                  {values.phone}
                </a>{" "}
                {values.preferred === "As soon as possible"
                  ? "as soon as possible to confirm a time."
                  : `during your ${values.preferred.replace(/\s*\(.*\)$/, "").toLowerCase()} slot.`}
                {" "}
                If it&rsquo;s urgent, call{" "}
                <a href={SITE.phoneMobileHref} className="font-semibold tabular-nums text-brand-700 underline decoration-brand-300 underline-offset-2">
                  {SITE.phoneMobileDisplay}
                </a>{" "}
                and we&rsquo;ll look after it today.
              </p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-brand-50 px-3.5 py-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Reference
              </dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-brand-900">
                {submitted.ref}
              </dd>
            </div>
            <div className="rounded-xl bg-brand-50 px-3.5 py-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Dispatch desk
              </dt>
              <dd className="mt-0.5 font-semibold text-brand-900">Small Heath · B10 0DP</dd>
            </div>
          </dl>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-3 text-[13px] text-amber-900">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />
            <span>
              Smell gas or suspect a leak? Call the National Gas Emergency Service on{" "}
              <strong className="tabular-nums">0800 111 999</strong> straight away, then us on{" "}
              <a href={SITE.phoneMobileHref} className="font-semibold underline">
                {SITE.phoneMobileDisplay}
              </a>
              .
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 transition hover:text-brand-900"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Send another request
            </button>
            <a
              href={SITE.phoneLandlineHref}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-700/25 transition hover:bg-brand-800"
            >
              Call {SITE.phoneLandlineDisplay}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id="callback"
      className={cn(
        "overflow-hidden rounded-3xl border bg-white shadow-2xl transition-all duration-500",
        highlight
          ? "border-brand-500 shadow-brand-700/25 ring-4 ring-brand-300/60"
          : "border-slate-200 shadow-brand-900/15",
      )}
    >
      <div className="bg-brand-700 px-6 py-4 text-white">
        <p className="font-display text-lg font-extrabold tracking-tight">Request a callback</p>
        <p className="mt-0.5 text-[13px] text-brand-100">
          Answered from our {SITE.hq} office · 2-hour emergency callout
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5">
        <div>
          <label htmlFor="cb-name" className="mb-1.5 block text-[13px] font-bold text-slate-700">
            Your name <span className="text-brand-700">*</span>
          </label>
          <div className="relative">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              id="cb-name"
              ref={nameRef}
              type="text"
              autoComplete="name"
              placeholder="e.g. Mohammed Ali"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={!!errors.name}
              className={cn(
                inputBase,
                "pl-10",
                errors.name
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-brand-600 focus:ring-brand-100",
              )}
            />
          </div>
          {errors.name && <p className="mt-1.5 text-[13px] font-medium text-red-600">{errors.name}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cb-phone" className="mb-1.5 block text-[13px] font-bold text-slate-700">
              Phone <span className="text-brand-700">*</span>
            </label>
            <input
              id="cb-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="07700 900123"
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              aria-invalid={!!errors.phone}
              className={cn(
                inputBase,
                errors.phone
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-brand-600 focus:ring-brand-100",
              )}
            />
            {errors.phone && (
              <p className="mt-1.5 text-[13px] font-medium text-red-600">{errors.phone}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="cb-postcode"
              className="mb-1.5 block text-[13px] font-bold text-slate-700"
            >
              Postcode <span className="text-brand-700">*</span>
            </label>
            <input
              id="cb-postcode"
              type="text"
              autoComplete="postal-code"
              placeholder="B10 0DP"
              value={values.postcode}
              onChange={(e) => set("postcode", e.target.value.toUpperCase())}
              onBlur={() => handleBlur("postcode")}
              aria-invalid={!!errors.postcode}
              className={cn(
                inputBase,
                errors.postcode
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-brand-600 focus:ring-brand-100",
              )}
            />
            {errors.postcode && (
              <p className="mt-1.5 text-[13px] font-medium text-red-600">{errors.postcode}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="cb-service" className="mb-1.5 block text-[13px] font-bold text-slate-700">
            What do you need? <span className="text-brand-700">*</span>
          </label>
          <select
            id="cb-service"
            value={service}
            onChange={(e) => onServiceChange(e.target.value)}
            aria-invalid={!!errors.service}
            className={cn(
              inputBase,
              "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:20px_20px] bg-[right_0.75rem_center] bg-no-repeat pr-11",
              errors.service
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:border-brand-600 focus:ring-brand-100",
            )}
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
            <option value="general">Something else / not sure</option>
          </select>
          {errors.service && (
            <p className="mt-1.5 text-[13px] font-medium text-red-600">{errors.service}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cb-area" className="mb-1.5 block text-[13px] font-bold text-slate-700">
              Area
            </label>
            <select
              id="cb-area"
              value={values.area}
              onChange={(e) => set("area", e.target.value)}
              className={cn(inputBase, "border-slate-300 focus:border-brand-600 focus:ring-brand-100")}
            >
              {AREAS.map((a) => (
                <option key={a.id} value={a.name}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="cb-preferred"
              className="mb-1.5 block text-[13px] font-bold text-slate-700"
            >
              Best time to call
            </label>
            <select
              id="cb-preferred"
              value={values.preferred}
              onChange={(e) => set("preferred", e.target.value)}
              className={cn(inputBase, "border-slate-300 focus:border-brand-600 focus:ring-brand-100")}
            >
              <option>As soon as possible</option>
              <option>Morning (8am–11am)</option>
              <option>Lunchtime (11am–2pm)</option>
              <option>Afternoon (2pm–5pm)</option>
              <option>Evening (5pm–8pm)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="cb-notes" className="mb-1.5 block text-[13px] font-bold text-slate-700">
            Anything else? <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="cb-notes"
            rows={3}
            placeholder="e.g. boiler losing pressure, or tandoori oven needs servicing…"
            value={values.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={cn(
              inputBase,
              "resize-none border-slate-300 focus:border-brand-600 focus:ring-brand-100",
            )}
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 font-display text-[16px] font-extrabold text-white shadow-lg shadow-brand-700/30 transition hover:bg-brand-800 active:scale-[0.99]"
        >
          <CalendarClock className="h-5 w-5" aria-hidden />
          Request my callback
        </button>

        <p className="text-center text-[12px] leading-relaxed text-slate-500">
          No obligation, no spam. We only use your details to arrange the visit.
          <br />
          In a gas emergency call the National Gas Emergency Service on{" "}
          <span className="font-semibold tabular-nums text-slate-700">0800 111 999</span>.
        </p>
      </form>
    </div>
  );
});

export default CallbackForm;
