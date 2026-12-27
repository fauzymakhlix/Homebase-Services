import { useCallback, useRef, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ServiceAreas from "./components/ServiceAreas";
import Commercial from "./components/Commercial";
import { Faq, FinalCta, Reviews } from "./components/Social";
import Footer from "./components/Footer";
import MobileCallBar from "./components/MobileCallBar";

export default function App() {
  const [service, setService] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  /** Smoothly scroll up to the hero callback form and highlight it. */
  const scrollToForm = useCallback(() => {
    const el = formRef.current;
    if (!el) return;

    const headerOffset = 132;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: reduced ? "auto" : "smooth",
    });

    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("homebase:form-flash"));
      document.getElementById("cb-name")?.focus({ preventScroll: true });
    }, reduced ? 60 : 620);
  }, []);

  /** Service card / footer link → pre-select that service, then scroll to the form. */
  const handleSelectService = useCallback(
    (id: string) => {
      setService(id);
      window.setTimeout(scrollToForm, 30);
    },
    [scrollToForm],
  );

  /** Area card → set the area + a sensible service, then scroll to the form. */
  const handleSelectArea = useCallback(
    (areaName: string) => {
      window.setTimeout(scrollToForm, 30);
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("homebase:area-selected", { detail: { area: areaName } }),
        );
      }, 40);
    },
    [scrollToForm],
  );

  const handleRequestCallback = useCallback(() => scrollToForm(), [scrollToForm]);

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#callback"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to callback form
      </a>

      <Header onRequestCallback={handleRequestCallback} />

      <main>
        <Hero service={service} onServiceChange={setService} />
        <Services onSelectService={handleSelectService} />
        <ServiceAreas onSelectArea={handleSelectArea} />
        <Commercial onEnquire={handleRequestCallback} />
        <Reviews />
        <Faq />
        <FinalCta onEnquire={handleRequestCallback} />
      </main>

      <Footer onSelectService={handleSelectService} />
      <MobileCallBar onRequestCallback={handleRequestCallback} />
    </div>
  );
}
