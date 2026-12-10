import { CuratedLinks } from "@/components/CuratedLinks";
import { CallAnatomyCard } from "@/components/HeroVisuals";
import type { Metadata } from "next";
import Link from "next/link";
import { CallSimulator } from "@/components/CallSimulator";
import { RoiCalculator } from "@/components/RoiCalculator";
import { LeadBand } from "@/components/LeadBand";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLongTail } from "@/components/longtail/RelatedLongTail";
import { getServiceJsonLd, getWebPageJsonLd, VERTICALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Centralino AI 24/7 per artigiani e PMI",
  description:
    "Segretaria AI vocale in italiano sul tuo numero attuale (*61*). Risponde in meno di 1 secondo, filtra urgenze e invia il riepilogo su WhatsApp.",
  alternates: { canonical: "/servizi/centralino-ai" },
};

export default function CentralinoAiPage() {
  return (
    <>
      <JsonLd data={getWebPageJsonLd({ name: "Centralino AI 24/7 per artigiani e PMI", url: "/servizi/centralino-ai", dateModified: "2026-12-10" })} />
      <JsonLd
        data={getServiceJsonLd({
          name: "Centralino AI 24/7 per PMI e Artigiani",
          description:
            "Assistente telefonico AI in italiano naturale sul numero esistente, con riepilogo WhatsApp istantaneo e conformità GDPR/AI Act.",
          url: "/servizi/centralino-ai",
        })}
      />
      <div className="mx-auto max-w-[72rem] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-rame">
          Centralino AI 24/7
        </p>
        <h1 className="mt-2 max-w-[24ch] text-balance font-sans text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
          Il centralino AI che risponde al tuo numero quando lavori
        </h1>
        <p data-answer="geo" className="mt-4 max-w-[65ch] text-[17px] leading-[1.55] text-ink-soft">
          Un centralino AI è un assistente telefonico che risponde al tuo numero esistente quando non puoi farlo: capisce la richiesta in italiano, filtra le urgenze e ti invia il riepilogo su WhatsApp o email. Si attiva con la deviazione su mancata risposta, senza cambiare numero e senza apparecchi.
        </p>
        <p className="mt-2 text-[13px] text-ink-soft">Aggiornato il 10/12/2026</p>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <CallAnatomyCard />
          </div>
        </div>

        <div className="mt-10">
          <CallSimulator defaultSector="idraulici" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-raised p-6 shadow-[var(--shadow-sm)]">
            <h2 className="text-[18px] font-semibold text-ink">Zero cambi numero</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Funziona con qualsiasi operatore italiano (TIM, Vodafone, WindTre, Iliad, Fastweb). Attivi o disattivi la deviazione in 5 secondi.
            </p>
          </div>
          <div className="rounded-xl bg-raised p-6 shadow-[var(--shadow-sm)]">
            <h2 className="text-[18px] font-semibold text-ink">Triage urgenze e zone</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Chiede problema, indirizzo e urgenza, comunica la tua tariffa di uscita e separa i clienti fuori zona dalle chiamate ad alto valore.
            </p>
          </div>
          <div className="rounded-xl bg-raised p-6 shadow-[var(--shadow-sm)]">
            <h2 className="text-[18px] font-semibold text-ink">Conforme GDPR e AI Act</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Dichiara subito di essere un assistente virtuale (AI Act Art. 50) e tratta i dati nel rispetto del GDPR con conservazione controllata.
            </p>
          </div>
        </div>

        <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-raised">
          <table className="w-full min-w-[32rem] border-collapse text-left text-[14px]">
            <caption className="px-4 py-3 text-left text-[15px] font-semibold text-ink">Quando risponde il centralino AI</caption>
            <thead className="border-y border-line bg-surface">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Situazione</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Chi risponde</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Deviazione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ["Sei libero e rispondi", "Tu, come sempre", "Nessuna"],
                ["Non rispondi entro alcuni secondi", "Il centralino AI", "*61* (mancata risposta)"],
                ["Sei già al telefono", "Il centralino AI", "*67* (occupato)"],
                ["Telefono spento o senza campo", "Il centralino AI", "*62* (irraggiungibile)"],
              ].map((r) => (
                <tr key={r[0]}>
                  <th scope="row" className="px-4 py-3 font-medium text-ink">{r[0]}</th>
                  <td className="px-4 py-3 text-ink-soft">{r[1]}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-ink-soft">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12">
          <RoiCalculator />
        </div>

        <div className="mt-14">
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em] text-ink">
            Pagine dedicate per settore
          </h2>
          <div className="mt-5 grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-2 md:gap-x-8">
            {VERTICALS.map((v) => (
              <Link
                key={v.slug}
                href={`/settori/${v.slug}`}
                className="group flex min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:bg-raised/70"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={({
                      idraulici: "/icons/idraulici.svg",
                      elettricisti: "/icons/elettricisti.svg",
                      officine: "/icons/officine.svg",
                      "studi-professionali": "/icons/studi-professionali.svg",
                      pmi: "/icons/pmi.svg",
                      "caldaie-climatizzazione": "/icons/wrench.svg",
                      "studi-medici-dentistici": "/icons/calendar-slot.svg",
                      "imprese-edili-ristrutturazioni": "/icons/artigiani.svg",
                    } as Record<string, string>)[v.slug] || "/icons/centralino-ai.svg"}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-ink group-hover:text-rame">
                      {v.shortTitle}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[13px] text-ink-soft">
                      {v.inBreve}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[14px] text-rame transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>

        <RelatedLongTail path="/servizi/centralino-ai" className="mt-10" />
        <CuratedLinks path="/servizi/centralino-ai" className="mt-6" />

        <LeadBand defaultNeed="Centralino AI" />
      </div>
    </>
  );
}
