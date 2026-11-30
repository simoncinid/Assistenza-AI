"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

/** S7 — CTA fissa mobile: compare quando il form hero è sopra il viewport, sparisce quando arriva la LeadBand. */
export function StickyCta({ keyword }: { keyword: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("demo");
    const band = document.getElementById("contatti-form");
    if (!hero || !band || typeof IntersectionObserver === "undefined") return;
    let formPast = false;
    let bandReached = false;
    const update = () => setHidden(!formPast || bandReached);
    const o1 = new IntersectionObserver(([e]) => {
      formPast = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    // la banda resta "raggiunta" anche quando si scorre oltre, nel footer
    const o2 = new IntersectionObserver(([e]) => {
      bandReached = e.isIntersecting || e.boundingClientRect.top < 0;
      update();
    });
    o1.observe(hero);
    o2.observe(band);
    return () => {
      o1.disconnect();
      o2.disconnect();
    };
  }, []);

  return (
    <div
      id="sticky-cta"
      data-hidden={String(hidden)}
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 px-4 pt-2 backdrop-blur-md transition-transform duration-[180ms] ease-[cubic-bezier(.22,1,.36,1)] lg:hidden ${
        hidden ? "translate-y-[110%]" : "translate-y-0"
      }`}
      style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center gap-2">
        <a
          href="#demo"
          tabIndex={hidden ? -1 : 0}
          onClick={() => trackEvent("cta_click", { position: "sticky", page_type: "long_tail", keyword })}
          className="inline-flex h-12 flex-1 items-center justify-center rounded-md bg-rame text-[16px] font-semibold text-on-rame"
        >
          Prova la demo gratuita
        </a>
        <a
          href="#simulatore"
          tabIndex={hidden ? -1 : 0}
          aria-label="Ascolta un esempio"
          onClick={() => trackEvent("cta_click", { position: "sticky-listen", page_type: "long_tail", keyword })}
          className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-line bg-raised"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M5 3.5v11l9-5.5-9-5.5z" fill="#141413" />
          </svg>
        </a>
      </div>
    </div>
  );
}
