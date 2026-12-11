import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LeadBand } from "@/components/LeadBand";
import { LIVE_LONG_TAIL_PAGES, pathOf, slugOf } from "@/lib/longTail";
import { GUIDES } from "@/lib/guides";
import { getBreadcrumbJsonLd, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Soluzioni AI per artigiani, studi e PMI | Assistenza AI" },
  description:
    "Pagine dedicate ai casi d'uso concreti: centralino virtuale, risponditore WhatsApp e segreteria AI per mestiere e settore. Demo gratuita di 15 minuti.",
  alternates: { canonical: `${SITE_URL}/soluzioni` },
  robots: { index: true, follow: true },
};

const HUB_UPDATED = "10/12/2026";
const HUB_ANSWER =
  "Le soluzioni di Assistenza AI rispondono a problemi concreti di artigiani, studi e PMI: chiamate perse mentre lavori, richieste fuori orario e messaggi WhatsApp senza risposta. Ogni pagina spiega come funziona sul tuo numero attuale, a chi serve e come si attiva, con una demo gratuita di 15 minuti.";

/** Una riga descrittiva per scheda, scritta per l'hub (non copiata dalle pagine figlie). */
const HUB_LINES: Record<string, { group: "mestiere" | "whatsapp" | "costi"; line: string }> = {
  "segreteria-ai-gommisti-carrozzerie": { group: "mestiere", line: "Per chi ha le mani sotto un'auto: richieste di gomme e preventivi raccolte senza fermare il lavoro." },
  "segreteria-ai-fabbri-serramentisti": { group: "mestiere", line: "Sopralluoghi, urgenze e preventivi di serramenti filtrati prima che tu richiami." },
  "segreteria-ai-commercialisti": { group: "mestiere", line: "Telefonate di clienti e scadenze smistate per lo studio, con riepilogo a fine giornata." },
  "segreteria-ai-fisioterapisti": { group: "mestiere", line: "Risponde ai pazienti mentre sei in seduta e sposta appuntamenti, senza consigli clinici." },
  "segreteria-ai-veterinari": { group: "mestiere", line: "Urgenze e prenotazioni dell'ambulatorio gestite anche a studio chiuso." },
  "risponditore-automatico-whatsapp-officina": { group: "whatsapp", line: "Risposta immediata ai messaggi dei clienti dell'officina, con le informazioni essenziali raccolte." },
  "chatbot-whatsapp-studio-dentistico": { group: "whatsapp", line: "Prenotazioni e domande frequenti dei pazienti su WhatsApp, anche la sera." },
  "promemoria-appuntamenti-whatsapp": { group: "whatsapp", line: "Promemoria automatici per ridurre i no-show, con conferma o spostamento in un messaggio." },
  "segreteria-telefonica-ai": { group: "costi", line: "Che cosa cambia rispetto alla segreteria classica e come si collega al numero che hai già." },
  "quanto-costa-segretaria-ai": { group: "costi", line: "Da cosa dipende il costo e come stimare se conviene nel tuo caso." },
  "software-gestionale-su-misura-pmi": { group: "costi", line: "Quando un gestionale su misura ha senso rispetto a un software standard." },
  "centralino-virtuale-o-centralino-ai": { group: "costi", line: "Centralino virtuale (VoIP) o centralino AI: cosa fa ciascuno, quando basta uno e quando servono entrambi." },
  "messaggio-automatico-chiamata-persa-whatsapp": { group: "whatsapp", line: "Dopo una chiamata senza risposta, il cliente riceve un messaggio WhatsApp e può scrivere cosa gli serve." },
};
const GUIDE_LINES: Record<string, string> = {
  "deviazione-chiamate-61-segreteria-ai": "Codici *61*, ##61# e *#61#: attivare, verificare e disattivare la deviazione.",
  "come-non-perdere-chiamate-cantiere-officina": "Segreteria, SMS automatico, call center e centralino AI a confronto.",
  "preventivi-automatici-ai-pmi-artigiani": "Dalla richiesta su WhatsApp o email alla bozza di preventivo da approvare.",
  "segreteria-ai-vs-call-center-pmi": "Dove conviene una segreteria AI e dove resta meglio una persona.",
  "centralino-ai-idraulici-artigiani": "Costi e funzionamento del centralino AI per chi lavora in cantiere.",
  "come-scegliere-segreteria-ai": "8 domande da fare a qualsiasi fornitore prima di firmare, con cosa aspettarti e quando diffidare.",
  "messaggio-fuori-orario-whatsapp-business": "5 messaggi da copiare, come impostarlo in WhatsApp Business e quando non basta più.",
  "messaggio-segreteria-telefonica-professionale": "12 testi di segreteria pronti da copiare, per artigiani, officine e studi.",
};
const GROUP_TITLES = { mestiere: "Segreteria e centralino per mestiere", whatsapp: "WhatsApp per prenotazioni e clienti", costi: "Costi, confronti e software" } as const;

const HUB_GROUPS = [
  ...(["mestiere", "whatsapp", "costi"] as const).map((g) => ({
    id: g,
    title: GROUP_TITLES[g],
    items: LIVE_LONG_TAIL_PAGES.filter((p) => HUB_LINES[slugOf(p)]?.group === g).map((p) => ({
      href: pathOf(p),
      title: p.h1,
      line: HUB_LINES[slugOf(p)].line,
    })),
  })),
  {
    id: "guide",
    title: "Guide pratiche",
    items: GUIDES.map((gd) => ({ href: `/guide/${gd.slug}`, title: gd.h1, line: GUIDE_LINES[gd.slug] ?? gd.metaDescription })),
  },
];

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
          <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.55] text-ink sm:text-[17px]" data-answer="hub">{HUB_ANSWER}</p>
          <p className="mt-2 text-[13px] text-ink-soft">Aggiornato il {HUB_UPDATED}</p>
          {HUB_GROUPS.map((group) => (
            <section key={group.title} aria-labelledby={`g-${group.id}`} className="mt-9">
              <h2 id={`g-${group.id}`} className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.5rem]">{group.title}</h2>
              <nav aria-label={group.title} className="mt-3 divide-y divide-line rounded-lg border border-line bg-raised">
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href} className="flex min-h-14 items-center justify-between gap-3 px-4 py-4 hover:bg-surface sm:px-6">
                    <span>
                      <span className="block text-[16px] font-semibold text-ink">{item.title}</span>
                      <span className="mt-0.5 block text-[14px] text-ink-soft">{item.line}</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-rame">→</span>
                  </Link>
                ))}
              </nav>
            </section>
          ))}
        </section>
        <LeadBand />
      </div>
    </>
  );
}
