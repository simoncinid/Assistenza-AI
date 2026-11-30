import type { SimulatorSectorKey } from "@/lib/site";
import { LEAD_NEEDS, LEAD_SECTORS } from "@/lib/site";

export { LEAD_NEEDS, LEAD_SECTORS };

export type LeadSector = (typeof LEAD_SECTORS)[number];
export type LeadNeed = (typeof LEAD_NEEDS)[number];
export type TagTone = "urgente" | "appuntamento" | "neutro";

export interface LongTailPage {
  /** Pagina ritirata: resta nel build ma il Worker la redirige (301) e non compare in hub, link o sitemap. */
  retired?: boolean;
  /** URL assoluto canonico, es. https://www.assistenza-ai.it/centralino-virtuale-idraulico */
  url: string;
  keyword: string;
  intent: "commerciale" | "informativo-commerciale";
  /** ≤ 60 caratteri, title del brief identico, senza suffisso (usato con title.absolute) */
  title: string;
  /** ≤ 155 caratteri */
  metaDescription: string;
  eyebrow: string;
  /** ≤ 60 caratteri, contiene la keyword */
  h1: string;
  /** ≤ 95 caratteri */
  valueProp: string;
  formSector: LeadSector;
  formNeed: LeadNeed;
  simulatorKey: SimulatorSectorKey;
  heroExample: { tag: string; tone: TagTone; strong: string; text: string; time: string };
  proof: { label: string; value: string; nowrap?: string; short: string }[];
  beforeAfter: {
    titleTop: string;
    titleBottom: string;
    lede: string;
    before: { time: string; text: string }[];
    beforeResult: string;
    after: { time: string; text: string; urgent?: string }[];
    afterResult: string;
  };
  stepsTitleTop: string;
  stepsTitleBottom: string;
  stepsLede: string;
  steps: { title: string; text: string }[];
  roiExample: { lostPerWeek: number; ticket: number };
  useCasesTitleTop: string;
  useCasesTitleBottom: string;
  useCasesLede: string;
  useCases: { when: string; tag: string; tone: TagTone; title: string; text: string; outcome: string }[];
  faqLede: string;
  faqs: { question: string; answer: string }[];
  related: { settore: string; servizio: string; guida: string };
  linkedFrom: string[];
  /** anchor text usato nei link contestuali dalle pagine linkedFrom */
  anchor: string;
  breadcrumbParent: { name: string; path: string };
  breadcrumbName: string;
  leadBand: { heading: string; lede: string };
  publishedAt: string;
}

export const STANDARD_PROOF: LongTailPage["proof"] = [
  { label: "Attivazione", value: "lavorativi", nowrap: "5–7 giorni", short: "5–7 gg lav." },
  { label: "Numero", value: "Resta il tuo", short: "Resta il tuo" },
  { label: "Risposta", value: "lavorativo", nowrap: "Entro 1 giorno", short: "≤ 1 gg lav." },
];

export const LONG_TAIL_PAGES: LongTailPage[] = [
  {
    retired: true,
    url: "https://www.assistenza-ai.it/soluzioni/centralino-virtuale-idraulico",
    keyword: "centralino virtuale idraulico",
    intent: "commerciale",
    title: "Centralino virtuale per idraulici: risponde 24/7",
    metaDescription:
      "Il centralino virtuale per idraulici risponde 24/7, riconosce le urgenze e ti manda su WhatsApp nome, indirizzo e problema. Demo gratuita in 15 minuti.",
    eyebrow: "Centralino AI · Idraulici",
    h1: "Centralino virtuale per idraulici: nessuna chiamata persa",
    valueProp: "Risponde 24/7 mentre sei in cantiere e ti manda su WhatsApp nome, indirizzo e urgenza.",
    formSector: "Idraulico",
    formNeed: "Centralino AI",
    simulatorKey: "idraulici",
    heroExample: {
      tag: "URGENTE",
      tone: "urgente",
      strong: "Perdita sotto il lavello",
      text: ", acqua sul pavimento. Via dei Mille 14, 2° piano. Richiamare al 347 ··· 21.",
      time: "22:47",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Martedì, 22:47. Una perdita.",
      titleBottom: "Due finali diversi.",
      lede: "Stessa chiamata, stesso cliente. Cambia solo chi risponde quando tu non puoi.",
      before: [
        { time: "22:47", text: "Squilla 6 volte. Segreteria piena." },
        { time: "22:49", text: "Il cliente chiama il secondo risultato su Google." },
        { time: "07:30", text: "Vedi la chiamata persa. Il lavoro è già di un altro." },
      ],
      beforeResult: "intervento perso",
      after: [
        { time: "22:47", text: "Risponde al primo squillo con il nome della tua ditta." },
        { time: "22:48", text: "Chiede cosa succede e dove. Marca ", urgent: "URGENTE" },
        { time: "22:48", text: "Ti arriva su WhatsApp la scheda con indirizzo e richiamo." },
      ],
      afterResult: "decidi tu se uscire",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "senza cambiare numero",
    stepsLede: "Tre passaggi. Il tuo numero e il tuo telefono restano quelli di oggi.",
    steps: [
      { title: "Ci racconti la ditta", text: "Zone, orari, tariffe di uscita, cosa è urgente per te." },
      { title: "Attiviamo la deviazione", text: "Su occupato o non risposta. Si spegne con un codice." },
      { title: "Ricevi le schede", text: "Su WhatsApp, già ordinate per urgenza." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 150 },
    useCasesTitleTop: "Le chiamate di un idraulico,",
    useCasesTitleBottom: "gestite una per una",
    useCasesLede: "Regole diverse per ogni tipo di richiesta. Le decidi tu in fase di attivazione.",
    useCases: [
      {
        when: "01 · Notte",
        tag: "Urgente",
        tone: "urgente",
        title: "Perdita o allagamento",
        text: "Indirizzo, piano, se l'acqua è chiusa. Ti arriva subito, con richiamo.",
        outcome: "WhatsApp immediato",
      },
      {
        when: "02 · Giorno",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Preventivo bagno o caldaia",
        text: "Raccoglie misure e foto su WhatsApp, propone due fasce orarie.",
        outcome: "Scheda in agenda",
      },
      {
        when: "03 · Sempre",
        tag: "Info",
        tone: "neutro",
        title: "Costo uscita e zone servite",
        text: "Risponde con le tue tariffe e i tuoi comuni, senza disturbarti.",
        outcome: "Riepilogo serale",
      },
    ],
    faqLede: "Le 4 che ci fanno gli idraulici prima di attivarlo.",
    faqs: [
      {
        question: "Devo cambiare numero di telefono?",
        answer:
          "No. Il tuo numero resta lo stesso: attiviamo una deviazione di chiamata (su occupato, non risposta o sempre) verso il centralino virtuale.",
      },
      {
        question: "Come riconosce un'urgenza idraulica?",
        answer:
          "Chiede cosa succede e dove. Perdite attive, allagamenti e caldaie in blocco vengono marcate URGENTE e ti arrivano subito su WhatsApp con indirizzo e richiamo.",
      },
      {
        question: "Quanto tempo serve per attivarlo?",
        answer:
          "Di solito 5–7 giorni lavorativi: raccogliamo zone, orari e tariffe di uscita, configuriamo le risposte e facciamo una prova sul tuo numero prima di andare live.",
      },
      {
        question: "E se il cliente vuole parlare con me?",
        answer:
          "Il centralino lo dice chiaramente, prende nome e recapito e ti passa la richiesta. Decidi tu le regole: quali chiamate inoltrare e in quali orari.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/idraulici",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/centralino-ai-idraulici-artigiani",
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/settori/idraulici",
      "https://www.assistenza-ai.it/guide/centralino-ai-idraulici-artigiani",
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/soluzioni",
    ],
    anchor: "Centralino virtuale per idraulici",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Idraulici",
    leadBand: {
      heading: "Vuoi provarlo sul tuo numero?",
      lede: "Demo di 15 minuti con le tue zone e le tue tariffe. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-11-30",
  },
];

export const LIVE_LONG_TAIL_PAGES = LONG_TAIL_PAGES.filter((p) => !p.retired);

export const ORIGIN = "https://www.assistenza-ai.it";

/** URL assoluto del sito → path interno ("/settori/idraulici"). */
export function toPath(url: string): string {
  return url.startsWith(ORIGIN) ? url.slice(ORIGIN.length) || "/" : url;
}

export function slugOf(page: LongTailPage): string {
  return new URL(page.url).pathname.replace(/^\/soluzioni\//, "").replace(/\/$/, "");
}

export function pathOf(page: LongTailPage): string {
  return new URL(page.url).pathname;
}

// slug già usati da /settori/* e /guide/* (evita cannibalizzazione)
const RESERVED_SLUGS = [
  "idraulici", "elettricisti", "officine", "caldaie-climatizzazione", "studi-medici-dentistici",
  "studi-professionali", "imprese-edili-ristrutturazioni", "pmi",
  "centralino-ai-idraulici-artigiani", "come-non-perdere-chiamate-cantiere-officina",
  "preventivi-automatici-ai-pmi-artigiani", "segreteria-ai-vs-call-center-pmi",
];

function stem(word: string) {
  return word.toLowerCase().slice(0, 6);
}

export function validateLongTailPages(pages: LongTailPage[] = LONG_TAIL_PAGES) {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const p of pages) {
    const id = p.url;
    if (!p.url.startsWith(`${ORIGIN}/soluzioni/`) || p.url.endsWith("/"))
      errors.push(`${id}: url deve essere assoluto sotto ${ORIGIN}/soluzioni/ senza slash finale`);
    for (const u of [...p.linkedFrom, p.related.settore, p.related.servizio, p.related.guida])
      if (!u.startsWith(`${ORIGIN}/`) && u !== ORIGIN) errors.push(`${id}: URL non assoluto: ${u}`);
    const slug = slugOf(p);
    if (!slug || slug.includes("/")) errors.push(`${id}: slug non valido`);
    if (seen.has(slug)) errors.push(`${id}: slug duplicato`);
    if (RESERVED_SLUGS.includes(slug)) errors.push(`${id}: slug in conflitto con una route esistente`);
    seen.add(slug);
    if (p.title.length > 60) errors.push(`${id}: title ${p.title.length} > 60`);
    if (p.title.includes("| Assistenza AI")) errors.push(`${id}: title con suffisso (va senza)`);
    if (p.metaDescription.length > 155) errors.push(`${id}: metaDescription ${p.metaDescription.length} > 155`);
    if (p.h1.length > 60) errors.push(`${id}: h1 ${p.h1.length} > 60`);
    const h1 = p.h1.toLowerCase();
    const kwOk = p.keyword
      .split(/\s+/)
      .filter((w) => w.length > 3)
      .every((w) => h1.includes(stem(w)));
    if (!kwOk) errors.push(`${id}: h1 non contiene la keyword "${p.keyword}"`);
    if (p.valueProp.length > 95) errors.push(`${id}: valueProp ${p.valueProp.length} > 95`);
    if (!(LEAD_SECTORS as readonly string[]).includes(p.formSector)) errors.push(`${id}: formSector non in SECTORS`);
    if (p.faqs.length < 3 || p.faqs.length > 5) errors.push(`${id}: servono 3–5 FAQ`);
    if (p.steps.length !== 3 || p.useCases.length !== 3 || p.proof.length !== 3)
      errors.push(`${id}: steps/useCases/proof devono essere 3`);
    if (!p.linkedFrom.length) errors.push(`${id}: linkedFrom vuoto`);
    for (const k of ["settore", "servizio", "guida"] as const)
      if (!p.related[k]) errors.push(`${id}: related.${k} mancante`);
  }
  if (errors.length) throw new Error(`LONG_TAIL_PAGES non valide:\n- ${errors.join("\n- ")}`);
}

validateLongTailPages();

export function getLongTailBySlug(slug: string): LongTailPage | undefined {
  return LONG_TAIL_PAGES.find((p) => slugOf(p) === slug);
}

export function getLongTailLinkedFrom(path: string): LongTailPage[] {
  return LIVE_LONG_TAIL_PAGES.filter((p) => p.linkedFrom.some((u) => toPath(u) === path));
}

export function roiMonthly({ lostPerWeek, ticket }: LongTailPage["roiExample"]) {
  const raw = lostPerWeek * ticket * 4.33;
  return Math.round(raw / 50) * 50;
}
