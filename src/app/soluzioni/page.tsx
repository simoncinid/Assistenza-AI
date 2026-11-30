import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LeadBand } from "@/components/LeadBand";
import { LIVE_LONG_TAIL_PAGES, pathOf } from "@/lib/longTail";
import { getBreadcrumbJsonLd, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Soluzioni AI per artigiani, studi e PMI | Assistenza AI" },
  description:
    "Pagine dedicate ai casi d'uso concreti: centralino virtuale, risponditore WhatsApp e segreteria AI per mestiere e settore. Demo gratuita di 15 minuti.",
  alternates: { canonical: `${SITE_URL}/soluzioni` },
  robots: { index: true, follow: true },
};

export default function SoluzioniHubPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Soluzioni", path: "/soluzioni" },
        ])}
      />
      <div className="mx-auto max-w-[72rem] px-4 sm:px-6">
        <section className="pb-10 pt-8 sm:pt-12">
          <nav aria-label="Breadcrumb" className="text-[13px] text-ink-soft">
            <Link href="/" className="-my-2 inline-block py-2 hover:text-ink">Home</Link> / <span className="text-ink">Soluzioni</span>
          </nav>
          <p className="mt-5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-rame">Soluzioni · Casi d&apos;uso</p>
          <h1 className="mt-2 max-w-[24ch] text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.75rem]">
            Soluzioni AI per il tuo mestiere
          </h1>
          <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.5] text-ink-soft sm:text-[18px]">
            Una pagina per ogni problema concreto: chiamate perse, richieste fuori orario, WhatsApp da gestire.
          </p>
          <nav aria-label="Elenco soluzioni" className="mt-8 divide-y divide-line rounded-lg border border-line bg-raised">
            {LIVE_LONG_TAIL_PAGES.map((p) => (
              <Link key={p.url} href={pathOf(p)} className="flex min-h-14 items-center justify-between gap-3 px-4 py-4 hover:bg-surface sm:px-6">
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{p.eyebrow}</span>
                  <span className="block text-[16px] font-semibold text-ink">{p.h1}</span>
                  <span className="mt-0.5 block text-[14px] text-ink-soft">{p.valueProp}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-rame">→</span>
              </Link>
            ))}
          </nav>
        </section>
        <LeadBand />
      </div>
    </>
  );
}
