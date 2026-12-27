import { ArrowRight, Phone } from "lucide-react";
import { SITE } from "../data/site";

type Props = {
  onRequestCallback: () => void;
};

/**
 * Mobile-only sticky bottom action bar.
 * Hidden on md+ where the hero form and header CTAs are always visible.
 */
export default function MobileCallBar({ onRequestCallback }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="border-t border-brand-100 bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-6px_24px_-8px_rgba(20,83,45,0.28)] backdrop-blur">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={SITE.phoneMobileHref}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-brand-700 bg-white px-3 py-3 text-sm font-bold text-brand-800 active:bg-brand-50"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call Now
          </a>
          <button
            type="button"
            onClick={onRequestCallback}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-3 py-3 text-sm font-bold text-white shadow-md shadow-brand-700/30 active:bg-brand-800"
          >
            Request Callback
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[11px] font-medium text-slate-500">
          2-hour emergency callout · {SITE.phoneMobileDisplay}
        </p>
      </div>
    </div>
  );
}
