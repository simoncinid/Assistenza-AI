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
  formSector: LeadSector | "";
  formNeed: LeadNeed;
  simulatorKey: SimulatorSectorKey;
  heroExample: { tag: string; tone: TagTone; strong: string; text: string; time: string };
  proof: { label: string; value: string; nowrap?: string; short: string }[];
  beforeAfter: {
    titleTop: string;
    titleBottom: string;
    lede: string;
    beforeLabel?: string;
    afterLabel?: string;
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
  related: { settore: string; servizio: string; guida: string; extra?: { label: string; url: string }[] };
  linkedFrom: string[];
  /** anchor text usato nei link contestuali dalle pagine linkedFrom */
  anchor: string;
  breadcrumbParent: { name: string; path: string };
  breadcrumbName: string;
  leadBand: { heading: string; lede: string };
  publishedAt: string;
  /** GEO: risposta autonoma di 40–60 parole sotto l'H1 (verificata dal validatore). */
  answer?: string;
  /** Ultima modifica reale del contenuto (AAAA-MM-GG): «Aggiornato il» visibile + dateModified. */
  updatedAt?: string;
  /** Tabella citabile con caption (celle senza numeri non verificati). */
  comparison?: { caption: string; headers: string[]; rows: string[][] };
  /** Sezione H2 «query» con risposta 40–60 parole + elenco (opzionale). */
  topic?: { heading: string; answer: string; items: { label: string; text: string }[]; after?: string };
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
  {
    url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-gommisti-carrozzerie",
    keyword: "segreteria AI per gommisti",
    intent: "commerciale",
    title: "Segreteria AI per gommisti e carrozzerie",
    metaDescription:
      "Cambio gomme, sinistri e preventivi: la segreteria AI risponde quando sei al ponte, raccoglie targa e misura dei pneumatici e ti scrive su WhatsApp.",
    eyebrow: "Segreteria AI · Gommisti e carrozzerie",
    h1: "Segreteria AI per gommisti e carrozzerie: nessuna chiamata persa nei giorni di picco",
    valueProp: "Risponde quando sei al ponte, raccoglie targa e misura e ti manda la scheda su WhatsApp.",
    formSector: "Gommista / Carrozzeria",
    formNeed: "Centralino AI",
    simulatorKey: "officine",
    heroExample: {
      tag: "APPUNTAMENTO",
      tone: "appuntamento",
      strong: "Cambio gomme, targa AB 123 CD",
      text: ", 205/55 R16. Le invernali sono già in deposito. Proporre mercoledì mattina.",
      time: "17:42",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Cambio gomme, 17:42.",
      titleBottom: "Due finali diversi.",
      lede: "Stessa chiamata, stesso cliente. Cambia solo chi risponde mentre hai un'auto sul ponte.",
      before: [
        { time: "17:42", text: "Squilla mentre sei sotto il ponte. Non puoi rispondere." },
        { time: "17:44", text: "Il cliente richiama una volta, poi prova il gommista dopo." },
        { time: "18:30", text: "Vedi la chiamata persa. Lo slot è già di un altro." },
      ],
      beforeResult: "prenotazione persa",
      after: [
        { time: "17:42", text: "Risponde al primo squillo con il nome della tua officina." },
        { time: "17:43", text: "Chiede targa e misura, propone due fasce libere." },
        { time: "17:43", text: "Ti arriva su WhatsApp la scheda, già pronta da confermare." },
      ],
      afterResult: "appuntamento da confermare",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "senza cambiare numero",
    stepsLede: "Il telefono squilla prima a te. Se non rispondi, interviene l'assistente con la deviazione *61*.",
    steps: [
      { title: "Ci racconti l'attività", text: "Orari, ponti, deposito gomme, cosa è urgente per te (sinistri compresi)." },
      { title: "Attiviamo la deviazione", text: "Su occupato o non risposta (*61*). Si spegne con un codice." },
      { title: "Ricevi le schede", text: "Su WhatsApp: nome, targa, misura o tipo di danno, urgenza." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 120 },
    useCasesTitleTop: "Gommisti e carrozzerie,",
    useCasesTitleBottom: "chiamata per chiamata",
    useCasesLede: "Regole diverse per cambio gomme, preventivi e sinistri. Le scriviamo con te.",
    useCases: [
      {
        when: "01 · Picco",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Prenotazione cambio gomme",
        text: "Targa, modello, misura (es. 205/55 R16) e se le gomme sono già in deposito da te.",
        outcome: "Scheda in agenda",
      },
      {
        when: "02 · Giorno",
        tag: "Preventivo",
        tone: "neutro",
        title: "Pneumatici nuovi",
        text: "Raccoglie misura, uso (città, autostrada) e fascia di prezzo. Tu confermi il preventivo.",
        outcome: "Richiesta ordinata",
      },
      {
        when: "03 · Sinistro",
        tag: "Priorità",
        tone: "urgente",
        title: "Primo contatto dopo un incidente",
        text: "Targa, compagnia, constatazione amichevole, auto marciante. Senza consulenze assicurative.",
        outcome: "WhatsApp prioritario",
      },
    ],
    faqLede: "Le domande che ci fanno gommisti e carrozzieri prima di attivarla.",
    faqs: [
      {
        question: "La segreteria AI può prendere appuntamenti per il cambio gomme?",
        answer:
          "Sì, se colleghiamo il tuo calendario: propone gli orari liberi e raccoglie targa e misura. In alternativa prende la richiesta e ti manda la scheda su WhatsApp per la conferma.",
      },
      {
        question: "Gestisce le chiamate per i sinistri?",
        answer:
          "Raccoglie i dati essenziali (targa, compagnia, se c'è la constatazione amichevole, se l'auto è marciante) e ti segnala la chiamata come prioritaria. Non dà consulenze assicurative.",
      },
      {
        question: "Devo cambiare numero?",
        answer:
          "No. Usa la deviazione su mancata risposta *61* sul numero che hai già: l'assistente interviene solo quando non rispondi.",
      },
      {
        question: "Quanto costa?",
        answer:
          "Per un servizio chiavi in mano la fascia indicativa è 90–250 € al mese, in base al volume di chiamate e alle integrazioni.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/officine",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
      extra: [
        { label: "WhatsApp", url: "https://www.assistenza-ai.it/soluzioni/risponditore-automatico-whatsapp-officina" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/settori/officine",
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
    ],
    anchor: "Segreteria AI per gommisti e carrozzerie",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Gommisti e carrozzerie",
    leadBand: {
      heading: "Il prossimo picco del cambio gomme arriva presto.",
      lede: "Demo di 15 minuti con i tuoi orari e il tuo deposito. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-01",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/quanto-costa-segretaria-ai",
    keyword: "quanto costa una segretaria AI",
    intent: "commerciale",
    title: "Quanto costa una segretaria AI per artigiani e PMI",
    metaDescription:
      "Segretaria AI telefonica chiavi in mano: fascia indicativa 90–250 €/mese, cosa incide sul prezzo e come capire se si ripaga. Demo gratuita in 15 minuti.",
    eyebrow: "Segretaria AI · Costi",
    h1: "Quanto costa una segretaria AI (e quando si ripaga davvero)",
    valueProp: "Chiavi in mano: fascia 90–250 € al mese. Si ripaga se recupera anche un solo lavoro.",
    formSector: "",
    formNeed: "Centralino AI",
    simulatorKey: "idraulici",
    heroExample: {
      tag: "CONTO",
      tone: "neutro",
      strong: "3 chiamate perse a settimana",
      text: ". Una su tre sarebbe un lavoro da 150 €: oltre 600 € al mese che vanno a un concorrente.",
      time: "21:47",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "La domanda giusta",
      titleBottom: "non è solo «quanto costa».",
      lede: "Confronta il canone con il fatturato che perdi quando nessuno risponde.",
      beforeLabel: "Senza segretaria AI",
      afterLabel: "Con la segretaria AI",
      before: [
        { time: "Lunedì", text: "Perdi tre chiamate mentre sei in cantiere o in officina." },
        { time: "Mercoledì", text: "Richiami. Il lavoro è già stato assegnato a un altro." },
        { time: "Fine mese", text: "Quattro interventi andati altrove, oltre 600 € di fatturato." },
      ],
      beforeResult: "il canone «risparmiato» costa di più",
      after: [
        { time: "Lunedì", text: "L'assistente risponde sul tuo numero, anche se sei occupato." },
        { time: "Stesso giorno", text: "Ti arriva su WhatsApp la scheda: nome, richiesta, urgenza." },
        { time: "Fine mese", text: "Anche un solo lavoro recuperato ripaga la fascia 90–250 €." },
      ],
      afterResult: "decidi tu con i tuoi numeri",
    },
    stepsTitleTop: "Cosa fa salire",
    stepsTitleBottom: "o scendere il canone",
    stepsLede: "Il punto esatto nella fascia dipende da volume, integrazioni e da quanta assistenza vuoi.",
    steps: [
      { title: "Quante chiamate arrivano", text: "Il canone si costruisce sul volume reale: quante richieste perdi oggi, non su un listino fisso uguale per tutti." },
      { title: "Le integrazioni che ti servono", text: "La base manda la scheda su WhatsApp. Calendario, promemoria o gestionale spostano il canone verso l'alto." },
      { title: "Configurazione inclusa", text: "Scriviamo noi regole, zone e tariffe, le testiamo con te e le aggiorniamo quando cambi listino o orari." },
    ],
    roiExample: { lostPerWeek: 1, ticket: 150 },
    useCasesTitleTop: "Cosa è compreso",
    useCasesTitleBottom: "nel servizio chiavi in mano",
    useCasesLede: "Non ti diamo un pannello da riempire la sera. Configuriamo, testiamo e seguiamo il servizio con te.",
    useCases: [
      {
        when: "01 · Avvio",
        tag: "Incluso",
        tone: "neutro",
        title: "Call di 15 minuti e test",
        text: "Raccogliamo servizi, zone, tariffe base e orari. Configuriamo e facciamo una prova sul tuo numero.",
        outcome: "Attivazione in 5–7 giorni lavorativi",
      },
      {
        when: "02 · Numero",
        tag: "Incluso",
        tone: "appuntamento",
        title: "Resta il tuo numero",
        text: "L'assistente lavora con la deviazione su mancata risposta (*61*). Non cambi SIM e non ristampi i biglietti.",
        outcome: "Nessun cambio numero",
      },
      {
        when: "03 · Conformità",
        tag: "Incluso",
        tone: "neutro",
        title: "AI Act e GDPR",
        text: "Si presenta come assistente virtuale (Art. 50 del Reg. UE 2024/1689, dal 2 agosto 2026) e tratta i dati in modo conforme al GDPR.",
        outcome: "Messaggio iniziale trasparente",
      },
    ],
    faqLede: "Le 4 domande che arrivano quando si parla di prezzo.",
    faqs: [
      {
        question: "Quanto costa al mese una segretaria AI?",
        answer:
          "Per un servizio chiavi in mano con assistenza continuativa la fascia indicativa è 90–250 € al mese. Il punto esatto dipende dal volume di chiamate e dalle integrazioni (WhatsApp, Google Calendar, gestionale).",
      },
      {
        question: "Devo cambiare numero di telefono?",
        answer:
          "No. L'assistente risponde sul numero che usi già, tramite la deviazione su mancata risposta *61*: il telefono squilla prima a te e l'AI interviene solo se non rispondi.",
      },
      {
        question: "Come capisco se mi conviene?",
        answer:
          "Moltiplica le chiamate perse al mese per la quota che diventerebbe lavoro e per il valore medio di un intervento. Se il risultato supera il canone, conviene. Il calcolatore sul sito fa il conto per te.",
      },
      {
        question: "La segretaria AI è in regola con l'AI Act?",
        answer:
          "Sì. Dal 2 agosto 2026 l'Art. 50 del Regolamento UE 2024/1689 impone di informare chi parla con un sistema AI: l'assistente si presenta sempre come assistente virtuale della tua attività.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/idraulici",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/centralino-ai-idraulici-artigiani",
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/guide/centralino-ai-idraulici-artigiani",
      "https://www.assistenza-ai.it/faq",
      "https://www.assistenza-ai.it/settori/idraulici",
      "https://www.assistenza-ai.it/settori/elettricisti",
    ],
    anchor: "quanto costa una segretaria AI",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Costo segretaria AI",
    leadBand: {
      heading: "Vuoi un numero preciso per la tua attività?",
      lede: "Raccontaci quante chiamate perdi e che integrazioni ti servono: ti rispondiamo entro 1 giorno lavorativo.",
    },
    publishedAt: "2026-12-01",
    answer: "Una segreteria AI costa indicativamente 90–250 € al mese nella formula chiavi in mano, in base a chiamate gestite, orari coperti e integrazioni. Il costo preciso si definisce in una demo gratuita di 15 minuti, dopo aver visto il volume di chiamate reali.",
    updatedAt: "2026-12-10",
    comparison: {"caption": "Cosa incide sul costo di una segreteria AI", "headers": ["Fattore", "Come incide"], "rows": [["Chiamate gestite", "Il volume di chiamate reali è il primo dato da guardare in demo"], ["Orari coperti", "Solo fuori orario o tutto il giorno: la copertura scelta cambia il canone"], ["Integrazioni", "WhatsApp, calendario o gestionale collegati vanno configurati"], ["Fascia indicativa", "90–250 € al mese, formula chiavi in mano"]]},
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/risponditore-automatico-whatsapp-officina",
    keyword: "risponditore automatico WhatsApp officina",
    intent: "commerciale",
    title: "Risponditore automatico WhatsApp per officine",
    metaDescription:
      "Risponditore WhatsApp AI per officine: prenota tagliandi con targa e modello, chiede la foto della spia e avvisa quando l'auto è pronta. Demo in 15 minuti.",
    eyebrow: "WhatsApp AI · Officine",
    h1: "Risponditore automatico WhatsApp per la tua officina",
    valueProp: "Risponde subito, chiede targa e foto della spia e ti passa la chat quando serve.",
    formSector: "Officina",
    formNeed: "WhatsApp AI",
    simulatorKey: "officine",
    heroExample: {
      tag: "PRENOTAZIONE",
      tone: "appuntamento",
      strong: "Tagliando, targa CD 456 EF",
      text: ", Fiat Panda 2020. Foto della spia arancione in allegato. Proporre giovedì pomeriggio.",
      time: "10:12",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "«È pronta la macchina?»",
      titleBottom: "Due modi di rispondere.",
      lede: "Stesso messaggio, stesso cliente. Cambia solo chi risponde mentre hai le mani sporche.",
      beforeLabel: "Senza risponditore",
      afterLabel: "Con il risponditore WhatsApp",
      before: [
        { time: "10:12", text: "Arriva un messaggio. Sei sotto il ponte e non puoi rispondere." },
        { time: "12:40", text: "Il cliente riscrive. Poi prova un'altra officina." },
        { time: "18:00", text: "Vedi i messaggi in coda. Lo slot è già di un altro." },
      ],
      beforeResult: "prenotazione persa",
      after: [
        { time: "10:12", text: "L'assistente risponde in pochi secondi e chiede targa e modello." },
        { time: "10:13", text: "Raccoglie la foto della spia e propone gli orari liberi." },
        { time: "10:13", text: "Ti arriva la richiesta già completa. La diagnosi resta tua." },
      ],
      afterResult: "appuntamento da confermare",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "sul WhatsApp che hai già",
    stepsLede: "Tre passaggi. Usiamo il numero WhatsApp Business dell'officina, se ce l'hai già.",
    steps: [
      { title: "Call di 15 minuti", text: "Servizi, orari, prezzi fissi che vuoi comunicare, quanti ponti hai." },
      { title: "Colleghiamo il numero", text: "WhatsApp Business sulla piattaforma ufficiale di Meta, con le tue risposte." },
      { title: "Test e avvio", text: "Proviamo insieme le conversazioni, poi attivazione in pochi giorni lavorativi." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 150 },
    useCasesTitleTop: "Cosa fa il risponditore,",
    useCasesTitleBottom: "in pratica",
    useCasesLede: "Prenota, raccoglie foto e vocali, ricorda gli appuntamenti. Non fa diagnosi e non inventa prezzi.",
    useCases: [
      {
        when: "01 · Prenota",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Tagliando o revisione",
        text: "Chiede targa, modello, anno e tipo di lavoro, e propone solo gli orari che hai liberi.",
        outcome: "Appuntamento già completo",
      },
      {
        when: "02 · Raccoglie",
        tag: "Foto e vocali",
        tone: "urgente",
        title: "Spia accesa o rumore strano",
        text: "Allega foto o vocale alla richiesta e ti riassume in due righe. La diagnosi resta tua.",
        outcome: "Scheda con allegati",
      },
      {
        when: "03 · Avvisa",
        tag: "Promemoria",
        tone: "neutro",
        title: "Promemoria e auto pronta",
        text: "Ricorda l'appuntamento il giorno prima e avvisa quando chiudi il lavoro, così il telefono squilla meno.",
        outcome: "Meno richiamate",
      },
    ],
    faqLede: "Le domande che ci fanno i titolari d'officina prima di collegarlo.",
    faqs: [
      {
        question: "Posso usare il numero WhatsApp che ho già?",
        answer:
          "Sì, se è un numero WhatsApp Business. Lo colleghiamo alla piattaforma ufficiale di Meta: in fase di demo ti spieghiamo i passaggi e cosa cambia sul telefono dell'officina.",
      },
      {
        question: "Il risponditore dà i prezzi ai clienti?",
        answer:
          "Solo quelli fissi che decidi tu, per esempio il tagliando base. I lavori che richiedono di vedere l'auto vengono passati a te con foto e descrizione.",
      },
      {
        question: "Posso intervenire nella conversazione?",
        answer:
          "Sì. Puoi prendere in mano la chat in qualsiasi momento e il cliente può chiedere di parlare con una persona.",
      },
      {
        question: "Funziona anche per gommisti e carrozzerie?",
        answer:
          "Sì: cambia solo cosa chiede (misura pneumatici, foto del danno, dati del sinistro). Le regole le scriviamo con te.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/officine",
      servizio: "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      guida: "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
      extra: [
        { label: "Gommisti", url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-gommisti-carrozzerie" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/settori/officine",
      "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
      "https://www.assistenza-ai.it/settori/pmi",
    ],
    anchor: "Risponditore automatico WhatsApp per officine",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "WhatsApp officina",
    leadBand: {
      heading: "Vuoi vedere come risponderebbe ai tuoi clienti?",
      lede: "Demo di 15 minuti con i servizi e gli orari della tua officina. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-01",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/segreteria-telefonica-ai",
    keyword: "segreteria telefonica AI",
    intent: "commerciale",
    title: "Segreteria telefonica AI sul tuo numero attuale",
    metaDescription:
      "Una segreteria telefonica AI che parla con i clienti invece di registrare vocali: risponde quando non puoi, capisce l'urgenza e ti scrive su WhatsApp.",
    eyebrow: "Segreteria telefonica AI",
    h1: "Segreteria telefonica AI: risponde, capisce la richiesta, ti avvisa",
    valueProp: "Parla con il cliente invece di registrare un vocale e ti manda la scheda su WhatsApp.",
    formSector: "",
    formNeed: "Centralino AI",
    simulatorKey: "pmi",
    heroExample: {
      tag: "SCHEDA",
      tone: "neutro",
      strong: "Il cliente ha parlato, non ha lasciato un vocale",
      text: ". Nome, recapito, richiesta e urgenza già in una scheda su WhatsApp.",
      time: "18:12",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "La segreteria classica",
      titleBottom: "e quella AI, a confronto.",
      lede: "Stessa chiamata, stesso cliente. Cambia solo chi risponde quando tu non puoi.",
      beforeLabel: "Segreteria classica",
      afterLabel: "Segreteria telefonica AI",
      before: [
        { time: "18:12", text: "Il cliente sente «lasci un messaggio dopo il segnale» e spesso riattacca." },
        { time: "18:13", text: "Chi lascia il vocale dimentica indirizzo o numero." },
        { time: "19:40", text: "Ascolti i messaggi. Il lavoro è già andato al prossimo." },
      ],
      beforeResult: "chiamata persa",
      after: [
        { time: "18:12", text: "L'assistente parla con il cliente e fa le domande giuste." },
        { time: "18:13", text: "Capisce se è urgente, prende nome e recapito." },
        { time: "18:13", text: "Ti arriva su WhatsApp una scheda scritta, già ordinata." },
      ],
      afterResult: "richiami chi ha priorità",
    },
    stepsTitleTop: "Come funziona",
    stepsTitleBottom: "sul numero che hai già",
    stepsLede: "Il telefono squilla prima a te. Se non rispondi, interviene l'assistente con la deviazione *61*.",
    steps: [
      { title: "Il telefono squilla a te", text: "Se rispondi, nulla cambia. Il tuo numero e il tuo telefono restano quelli di oggi." },
      { title: "Se non rispondi", text: "La chiamata passa all'assistente con la deviazione su mancata risposta (*61*). Si spegne con ##61#." },
      { title: "Ricevi la scheda", text: "Su WhatsApp: nome, recapito, richiesta e urgenza, già pronta da richiamare." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 150 },
    useCasesTitleTop: "Per chi è pensata",
    useCasesTitleBottom: "questa segreteria",
    useCasesLede: "Artigiani, officine, studi e PMI senza centralinista. Le regole le scriviamo con te.",
    useCases: [
      {
        when: "01 · Cantiere",
        tag: "Urgenza",
        tone: "urgente",
        title: "Idraulici, elettricisti, tecnici",
        text: "Mentre sei in intervento raccoglie indirizzo e recapito e ti segnala subito le urgenze.",
        outcome: "WhatsApp prioritario",
      },
      {
        when: "02 · Officina",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Officine e carrozzerie",
        text: "Prende la richiesta e, se colleghiamo il calendario, propone gli orari liberi.",
        outcome: "Scheda in agenda",
      },
      {
        when: "03 · Studio",
        tag: "Info",
        tone: "neutro",
        title: "Studi e PMI",
        text: "Risponde a orari, zone e domande frequenti con i testi che decidi tu.",
        outcome: "Riepilogo ordinato",
      },
    ],
    faqLede: "Le domande che ci fanno prima di sostituire la segreteria classica.",
    faqs: [
      {
        question: "Che differenza c'è tra segreteria telefonica AI e segreteria classica?",
        answer:
          "La segreteria classica registra un messaggio. Quella AI parla con il cliente, fa domande, capisce se è urgente e ti invia una scheda scritta su WhatsApp con nome, recapito e richiesta.",
      },
      {
        question: "Funziona sul mio cellulare?",
        answer:
          "Sì, sul cellulare o sul fisso che usi già, con la deviazione su mancata risposta *61*. Puoi disattivarla quando vuoi con ##61#.",
      },
      {
        question: "Il cliente capisce che sta parlando con un'AI?",
        answer:
          "Sì: l'assistente si presenta sempre come assistente virtuale, come richiesto dall'Art. 50 dell'AI Act UE in vigore dal 2 agosto 2026.",
      },
      {
        question: "Quanto costa una segreteria telefonica AI?",
        answer:
          "Per un servizio chiavi in mano con assistenza la fascia indicativa è 90–250 € al mese, in base a volume di chiamate e integrazioni.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/pmi",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/segreteria-ai-vs-call-center-pmi",
      extra: [
        { label: "Chiamate in cantiere", url: "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina" },
        { label: "Deviazione *61*", url: "https://www.assistenza-ai.it/guide/deviazione-chiamate-61-segreteria-ai" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it",
      "https://www.assistenza-ai.it/faq",
      "https://www.assistenza-ai.it/guide/segreteria-ai-vs-call-center-pmi",
      "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
    ],
    anchor: "Segreteria telefonica AI",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Segreteria telefonica AI",
    leadBand: {
      heading: "Sentila rispondere con il nome della tua attività.",
      lede: "Demo di 15 minuti sul tuo numero. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-04",
    answer: "Una segreteria telefonica AI risponde alle chiamate al posto tuo quando non puoi farlo: parla con il cliente in italiano invece di registrare un vocale, capisce l'urgenza e ti invia una scheda su WhatsApp. Funziona sul tuo numero attuale tramite la deviazione su mancata risposta, senza cambiare numero né installare apparecchi.",
    updatedAt: "2026-12-10",
    comparison: {"caption": "Segreteria classica, segreteria AI e segretaria umana a confronto", "headers": ["Aspetto", "Segreteria classica", "Segreteria AI", "Segretaria umana"], "rows": [["Cosa fa alla chiamata", "Registra un messaggio", "Dialoga con il cliente e raccoglie i dati", "Risponde e dialoga con il cliente"], ["Orari coperti", "Sempre attiva, ma nessuno risponde", "Anche sera e fine settimana", "Gli orari di lavoro concordati"], ["Cosa ricevi", "Vocali da riascoltare", "Scheda su WhatsApp o email", "Dipende da come lavora la persona"], ["Urgenze", "Non le distingue", "Le segnala come urgenti", "Le gestisce a voce"], ["Costo", "Varia", "Varia", "Varia"]]},
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-fabbri-serramentisti",
    keyword: "segreteria AI per fabbri",
    intent: "commerciale",
    title: "Segreteria AI per fabbri e serramentisti",
    metaDescription:
      "Porta bloccata, serranda ferma, preventivo infissi: la segreteria AI risponde quando sei in intervento, separa le urgenze e ti manda la scheda su WhatsApp.",
    eyebrow: "Segreteria AI · Fabbri e serramentisti",
    h1: "Segreteria AI per fabbri e serramentisti",
    valueProp: "Separa urgenze e preventivi mentre sei in intervento e ti scrive su WhatsApp.",
    formSector: "Artigiano",
    formNeed: "Centralino AI",
    simulatorKey: "imprese-edili-ristrutturazioni",
    heroExample: {
      tag: "URGENTE",
      tone: "urgente",
      strong: "Persone chiuse fuori",
      text: ", serratura bloccata. Indirizzo e recapito già in scheda. Richiamare subito.",
      time: "08:14",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Porta bloccata, 08:14.",
      titleBottom: "Due finali diversi.",
      lede: "Chi è chiuso fuori chiama il primo fabbro su Google. Se squilla a vuoto, chiama il secondo.",
      before: [
        { time: "08:14", text: "Sei già in intervento o alla guida. Il telefono squilla a vuoto." },
        { time: "08:16", text: "Il cliente non lascia messaggi: prova il fabbro successivo." },
        { time: "09:00", text: "Vedi la chiamata persa. Il lavoro è già di un altro." },
      ],
      beforeResult: "intervento perso",
      after: [
        { time: "08:14", text: "L'assistente risponde e capisce che è un'urgenza." },
        { time: "08:15", text: "Prende indirizzo e recapito, senza promettere orari di arrivo." },
        { time: "08:15", text: "Ti arriva su WhatsApp la scheda, già segnalata come prioritaria." },
      ],
      afterResult: "decidi tu se uscire",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "senza cambiare numero",
    stepsLede: "Call di 15 minuti, configurazione e test con te, attivazione in pochi giorni lavorativi.",
    steps: [
      { title: "Ci racconti le regole", text: "Cosa è urgente (persone chiuse fuori, serrande di negozi), zone coperte, eventuale costo dell'uscita." },
      { title: "Attiviamo la deviazione", text: "Sul tuo numero, solo quando non rispondi (*61*). L'assistente si presenta come assistente virtuale." },
      { title: "Ricevi le schede", text: "Su WhatsApp, con le urgenze in cima e i preventivi già ordinati." },
    ],
    roiExample: { lostPerWeek: 2, ticket: 180 },
    useCasesTitleTop: "Pronto intervento e preventivi,",
    useCasesTitleBottom: "gestiti in modo diverso",
    useCasesLede: "Le regole le decidi tu: urgenze subito, preventivi per infissi raccolti con calma.",
    useCases: [
      {
        when: "01 · Urgenza",
        tag: "Priorità",
        tone: "urgente",
        title: "Porta o serranda bloccata",
        text: "Persone chiuse fuori, chiavi spezzate, serrande di negozi: ti arrivano subito con indirizzo e recapito.",
        outcome: "WhatsApp prioritario",
      },
      {
        when: "02 · Preventivo",
        tag: "Sopralluogo",
        tone: "appuntamento",
        title: "Infissi, porte, tapparelle",
        text: "Prende misure indicative, tipo di intervento e disponibilità. Se vuoi, chiede foto su WhatsApp.",
        outcome: "Richiesta ordinata",
      },
      {
        when: "03 · Limiti",
        tag: "Sicurezza",
        tone: "neutro",
        title: "Cosa non fa",
        text: "Non spiega come aprire una porta, non conferma zone che non copri e, in caso di pericolo, indica il 112.",
        outcome: "Regole tue, sempre",
      },
    ],
    faqLede: "Le domande che ci fanno fabbri e serramentisti prima di attivarla.",
    faqs: [
      {
        question: "La segreteria AI capisce quando è un'urgenza?",
        answer:
          "Sì, in base alle regole che definiamo con te: per esempio persone chiuse fuori o serrande di negozi bloccate. Queste chiamate ti arrivano subito su WhatsApp come prioritarie.",
      },
      {
        question: "Può comunicare il costo dell'uscita?",
        answer:
          "Solo se lo decidi tu e solo con le cifre che ci indichi. Non promette orari di arrivo e non fa preventivi al telefono.",
      },
      {
        question: "Funziona di notte e nei festivi?",
        answer:
          "Sì, risponde 24 ore su 24. Puoi decidere che fuori orario raccolga solo le urgenze e rimandi il resto al giorno dopo.",
      },
      {
        question: "Devo cambiare numero?",
        answer:
          "No, resta il tuo numero: l'assistente risponde solo quando non rispondi tu, grazie alla deviazione *61*.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/imprese-edili-ristrutturazioni",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
      extra: [
        { label: "Elettricisti", url: "https://www.assistenza-ai.it/settori/elettricisti" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/settori/imprese-edili-ristrutturazioni",
      "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
    ],
    anchor: "Segreteria AI per fabbri e serramentisti",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Fabbri e serramentisti",
    leadBand: {
      heading: "Il prossimo cliente chiuso fuori sta già cercando un fabbro.",
      lede: "Demo di 15 minuti con le tue zone e le tue urgenze. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-04",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-commercialisti",
    keyword: "segreteria telefonica AI per commercialisti",
    intent: "commerciale",
    title: "Segreteria telefonica AI per studi commercialisti",
    metaDescription:
      "Scadenze F24, 730 e dichiarazioni: la segreteria AI dello studio risponde ai clienti, smista le richieste ai collaboratori e non dà consulenze fiscali.",
    eyebrow: "Segreteria AI · Studi commercialisti",
    h1: "Segreteria telefonica AI per lo studio commercialista",
    valueProp: "Smista le richieste ai collaboratori, fissa appuntamenti e non dà consulenze fiscali.",
    formSector: "Studio Professionale",
    formNeed: "Centralino AI",
    simulatorKey: "studi-professionali",
    heroExample: {
      tag: "SMISTAMENTO",
      tone: "appuntamento",
      strong: "Cliente per il 730",
      text: ". Chiede quali documenti portare. Inviare la richiesta scritta alla collaboratrice.",
      time: "11:20",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Il 16 del mese.",
      titleBottom: "Le linee sono occupate.",
      lede: "Intorno ai versamenti F24 e nella stagione dei 730 le chiamate si concentrano nelle stesse ore.",
      beforeLabel: "Senza segreteria AI",
      afterLabel: "Con la segreteria AI",
      before: [
        { time: "11:20", text: "Le linee sono occupate. I collaboratori vengono interrotti di continuo." },
        { time: "11:22", text: "Un nuovo cliente trova occupato e chiama un altro studio." },
        { time: "18:00", text: "Restano vocali da riascoltare e richieste già andate altrove." },
      ],
      beforeResult: "chiamate perse nei picchi",
      after: [
        { time: "11:20", text: "L'assistente risponde, anche se le linee dello studio sono occupate." },
        { time: "11:21", text: "Identifica il motivo e smista la richiesta al collaboratore giusto." },
        { time: "11:21", text: "Le domande fiscali restano allo studio: l'AI non dà consulenze." },
      ],
      afterResult: "richieste già smistate",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "sul numero dello studio",
    stepsLede: "Call di 15 minuti, regole di smistamento, test e attivazione in pochi giorni lavorativi.",
    steps: [
      { title: "Definiamo lo smistamento", text: "Quale collaboratore per paghe, contabilità, dichiarazioni e nuovi clienti, e quali dati può raccogliere." },
      { title: "Attiviamo la deviazione", text: "Su mancata risposta o su occupato, sul numero di sempre dello studio." },
      { title: "Test e avvio", text: "Proviamo insieme le regole, poi attivazione in pochi giorni lavorativi." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 200 },
    useCasesTitleTop: "Cosa fa la segreteria AI",
    useCasesTitleBottom: "nello studio",
    useCasesLede: "Smista, fissa appuntamenti e risponde alle domande ripetitive. Non fa il commercialista.",
    useCases: [
      {
        when: "01 · Smista",
        tag: "Pratica",
        tone: "neutro",
        title: "La persona giusta",
        text: "Capisce se è un cliente esistente o un nuovo contatto e invia la richiesta scritta al collaboratore giusto.",
        outcome: "Email o WhatsApp interno",
      },
      {
        when: "02 · Agenda",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Appuntamenti e richiami",
        text: "Con il calendario collegato, propone gli orari liberi per un primo incontro o per la consegna documenti.",
        outcome: "Slot già proposto",
      },
      {
        when: "03 · Limiti",
        tag: "Conformità",
        tone: "urgente",
        title: "Niente consulenze fiscali",
        text: "Non dà pareri, non calcola imposte e non comunica dati di pratiche al telefono. Quello resta allo studio.",
        outcome: "GDPR e AI Act",
      },
    ],
    faqLede: "Le domande che ci fanno i titolari di studio prima di attivarla.",
    faqs: [
      {
        question: "La segreteria AI dà informazioni fiscali ai clienti?",
        answer:
          "No. Risponde su orari, documenti da portare e appuntamenti con i testi forniti dallo studio. Domande fiscali e dati delle pratiche vengono passati a un collaboratore.",
      },
      {
        question: "Può smistare le chiamate ai diversi collaboratori?",
        answer:
          "Sì: capisce il motivo della chiamata e invia la richiesta scritta alla persona giusta, oppure trasferisce la chiamata secondo le regole che definiamo insieme.",
      },
      {
        question: "È conforme al GDPR?",
        answer:
          "Sì. Definiamo con lo studio quali dati raccogliere e come vengono trattati, e l'assistente dichiara di essere un sistema AI come richiesto dall'Art. 50 dell'AI Act.",
      },
      {
        question: "Possiamo tenere il numero dello studio?",
        answer:
          "Sì. Si attiva con una deviazione su mancata risposta o su occupato: i clienti chiamano il numero di sempre.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/studi-professionali",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/segreteria-ai-vs-call-center-pmi",
      extra: [
        { label: "Sviluppo AI", url: "https://www.assistenza-ai.it/servizi/sviluppo-ai-pmi" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/settori/studi-professionali",
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/servizi/sviluppo-ai-pmi",
    ],
    anchor: "Segreteria telefonica AI per studi commercialisti",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Commercialisti",
    leadBand: {
      heading: "Provate come risponderebbe ai vostri clienti nei giorni di scadenza.",
      lede: "Demo di 15 minuti con le regole di smistamento dello studio. Se non fa per voi, ve lo diciamo noi.",
    },
    publishedAt: "2026-12-04",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/chatbot-whatsapp-studio-dentistico",
    keyword: "chatbot per studio dentistico",
    intent: "commerciale",
    title: "Chatbot WhatsApp per studio dentistico",
    metaDescription:
      "Chatbot AI su WhatsApp per lo studio dentistico: prenotazioni, promemoria e richiami di igiene. Nessuna diagnosi, urgenze passate subito allo staff.",
    eyebrow: "WhatsApp AI · Studi dentistici",
    h1: "Chatbot WhatsApp per lo studio dentistico",
    valueProp: "Risponde su WhatsApp, propone gli orari liberi e passa allo staff dolore e urgenze.",
    formSector: "Studio Medico / Dentistico",
    formNeed: "WhatsApp AI",
    simulatorKey: "studi-medici-dentistici",
    heroExample: {
      tag: "PRENOTAZIONE",
      tone: "appuntamento",
      strong: "Richiesta di igiene",
      text: ". Nome e recapito già raccolti. Proporre due orari liberi e confermare il promemoria.",
      time: "21:14",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Un messaggio alle 21:14.",
      titleBottom: "Due modi di rispondere.",
      lede: "Molti pazienti preferiscono scrivere la sera invece di chiamare al mattino.",
      beforeLabel: "Senza chatbot",
      afterLabel: "Con il chatbot WhatsApp",
      before: [
        { time: "21:14", text: "Arriva un messaggio. Lo studio è chiuso e nessuno risponde." },
        { time: "08:40", text: "L'ASO legge la chat mentre assiste alla poltrona." },
        { time: "09:10", text: "Richiami. Il paziente ha già prenotato altrove." },
      ],
      beforeResult: "prenotazione persa",
      after: [
        { time: "21:14", text: "Il chatbot risponde, raccoglie il motivo e propone gli orari liberi." },
        { time: "21:16", text: "Il paziente conferma. Dolore e urgenze passano subito allo staff." },
        { time: "08:40", text: "In agenda c'è già l'appuntamento, senza diagnosi e senza consigli clinici." },
      ],
      afterResult: "posto già confermato",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "sul WhatsApp dello studio",
    stepsLede: "Call di 15 minuti, collegamento del numero WhatsApp Business e del calendario, test con voi.",
    steps: [
      { title: "Ci raccontate lo studio", text: "Orari, tipi di visita, modelli di promemoria e richiami di igiene che approvate voi." },
      { title: "Colleghiamo WhatsApp e agenda", text: "Numero WhatsApp Business dello studio e calendario (Google Calendar o gestionale collegabile)." },
      { title: "Test e avvio", text: "Scriviamo e proviamo le risposte con voi, poi attivazione in pochi giorni lavorativi." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 120 },
    useCasesTitleTop: "Cosa gestisce il chatbot,",
    useCasesTitleBottom: "e cosa no",
    useCasesLede: "Prenota, sposta, ricorda. Non valuta sintomi e non dà indicazioni cliniche.",
    useCases: [
      {
        when: "01 · Prenota",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Prime visite e igiene",
        text: "Raccoglie nome, recapito e motivo generico (controllo, igiene, preventivo) e propone gli orari liberi.",
        outcome: "Slot già proposto",
      },
      {
        when: "02 · Ricorda",
        tag: "Promemoria",
        tone: "neutro",
        title: "Promemoria e richiami",
        text: "Conferma il giorno prima e richiama i pazienti per l'igiene, con i modelli che approvate voi.",
        outcome: "Meno no-show",
      },
      {
        when: "03 · Limiti",
        tag: "Urgenza",
        tone: "urgente",
        title: "Niente diagnosi",
        text: "Dolore, gonfiore o traumi passano subito allo staff. Per le emergenze indica di chiamare il 112.",
        outcome: "Staff allertato",
      },
    ],
    faqLede: "Le domande che ci fanno i titolari di studio prima di collegarlo.",
    faqs: [
      {
        question: "Il chatbot può fare diagnosi o consigli?",
        answer:
          "No. Non valuta sintomi e non dà indicazioni cliniche: dolore e urgenze vengono passati subito allo staff dello studio.",
      },
      {
        question: "Si collega alla nostra agenda?",
        answer:
          "Sì, con Google Calendar o con gestionali che offrono un collegamento; in demo verifichiamo cosa usate oggi e cosa è possibile.",
      },
      {
        question: "Può mandare i richiami per l'igiene?",
        answer:
          "Sì, con modelli di messaggio approvati da voi e inviati alla scadenza che decidete.",
      },
      {
        question: "È conforme a GDPR e AI Act?",
        answer:
          "Raccoglie solo i dati necessari alla prenotazione, senza informazioni cliniche, e si presenta come assistente virtuale come previsto dall'Art. 50 dell'AI Act.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      servizio: "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      guida: "https://www.assistenza-ai.it/guide/segreteria-ai-vs-call-center-pmi",
      extra: [
        { label: "Centralino AI", url: "https://www.assistenza-ai.it/servizi/centralino-ai" },
        { label: "Fisioterapisti", url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-fisioterapisti" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      "https://www.assistenza-ai.it/servizi/centralino-ai",
    ],
    anchor: "Chatbot WhatsApp per studio dentistico",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Studio dentistico",
    leadBand: {
      heading: "Vediamo insieme quanti messaggi restano senza risposta la sera.",
      lede: "Demo di 15 minuti con l'agenda e il WhatsApp dello studio. Se non fa per voi, ve lo diciamo noi.",
    },
    publishedAt: "2026-12-07",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-fisioterapisti",
    keyword: "segreteria AI per fisioterapisti",
    intent: "commerciale",
    title: "Segreteria per fisioterapisti: risponde anche in seduta",
    metaDescription:
      "Segreteria per fisioterapisti: risponde ai pazienti anche in seduta, raccoglie richieste di prima visita e sposta appuntamenti, senza consigli clinici.",
    eyebrow: "Segreteria AI · Fisioterapisti",
    h1: "Segreteria AI per fisioterapisti: rispondi anche mentre sei in seduta",
    valueProp: "Risponde in seduta, raccoglie le prime visite e non dà indicazioni cliniche.",
    formSector: "Studio Medico / Dentistico",
    formNeed: "Centralino AI",
    simulatorKey: "studi-medici-dentistici",
    heroExample: {
      tag: "PRIMA VISITA",
      tone: "appuntamento",
      strong: "Richiesta di prima visita",
      text: ". Mal di schiena, ha la prescrizione. Proporre due fasce orarie e inviare la scheda.",
      time: "16:20",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Una seduta di 50 minuti.",
      titleBottom: "Il telefono squilla lo stesso.",
      lede: "Interrompere per rispondere non si può, e chi chiama per una prima visita dopo due tentativi va dal collega.",
      before: [
        { time: "16:20", text: "Sei in seduta. Il telefono squilla e va in segreteria." },
        { time: "16:22", text: "Il paziente non lascia un vocale e prova un altro studio." },
        { time: "19:30", text: "Ascolti i messaggi. Il posto in agenda è già di un altro." },
      ],
      beforeResult: "prima visita persa",
      after: [
        { time: "16:20", text: "L'assistente risponde e raccoglie nome, recapito e motivo generico." },
        { time: "16:21", text: "Se l'agenda è collegata, propone un orario e libera eventuali disdette." },
        { time: "16:21", text: "Ti arriva su WhatsApp la scheda, da leggere tra un paziente e l'altro." },
      ],
      afterResult: "richiesta già in agenda",
    },
    stepsTitleTop: "Come funziona",
    stepsTitleBottom: "sul numero dello studio",
    stepsLede: "Il telefono squilla prima a te o alla reception. Se nessuno risponde, interviene l'assistente con *61*.",
    steps: [
      { title: "Definiamo le regole", text: "Orari, prestazioni, cosa chiedere in prima visita e quali domande devono arrivare a te." },
      { title: "Attiviamo la deviazione", text: "Su mancata risposta (*61*) sul numero che usi già. L'assistente si presenta come assistente virtuale." },
      { title: "Ricevi le schede", text: "Su WhatsApp, già scritte, da leggere tra una seduta e l'altra." },
    ],
    roiExample: { lostPerWeek: 2, ticket: 80 },
    useCasesTitleTop: "Cosa fa la segreteria AI",
    useCasesTitleBottom: "in studio",
    useCasesLede: "Raccoglie, sposta e risponde alle domande pratiche. Non dà indicazioni cliniche.",
    useCases: [
      {
        when: "01 · Prime visite",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Nome, recapito, disponibilità",
        text: "Motivo generico (mal di schiena, post-operatorio, sportivo), se ha una prescrizione, orari possibili.",
        outcome: "Scheda in agenda",
      },
      {
        when: "02 · Agenda",
        tag: "Spostamenti",
        tone: "neutro",
        title: "Spostamenti e disdette",
        text: "Con l'agenda collegata libera il posto e propone un nuovo orario al paziente.",
        outcome: "Posto liberato",
      },
      {
        when: "03 · Limiti",
        tag: "Clinico",
        tone: "urgente",
        title: "Niente consigli o esercizi",
        text: "Non valuta sintomi. Per dolore acuto o traumi indica di rivolgersi al medico o al 112.",
        outcome: "La clinica resta tua",
      },
    ],
    faqLede: "Le domande che ci fanno i fisioterapisti prima di attivarla.",
    faqs: [
      {
        question: "La segreteria AI dà consigli ai pazienti?",
        answer:
          "No. Non valuta sintomi e non consiglia esercizi: raccoglie la richiesta e la passa a te. Per le emergenze indica di chiamare il 112.",
      },
      {
        question: "Può spostare gli appuntamenti?",
        answer:
          "Sì, se colleghiamo la tua agenda (per esempio Google Calendar): libera il posto e propone un nuovo orario al paziente.",
      },
      {
        question: "Devo cambiare numero dello studio?",
        answer:
          "No. Si attiva con la deviazione su mancata risposta *61* sul numero che usi già.",
      },
      {
        question: "Quanto costa?",
        answer:
          "Per un servizio chiavi in mano la fascia indicativa è 90–250 € al mese, in base a volume di chiamate e integrazioni.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/deviazione-chiamate-61-segreteria-ai",
      extra: [
        { label: "Chatbot dentistico", url: "https://www.assistenza-ai.it/soluzioni/chatbot-whatsapp-studio-dentistico" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      "https://www.assistenza-ai.it/servizi/centralino-ai",
    ],
    anchor: "Segreteria AI per fisioterapisti",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Fisioterapisti",
    leadBand: {
      heading: "Ascolta come risponderebbe ai tuoi pazienti.",
      lede: "Demo di 15 minuti con gli orari e le prestazioni dello studio. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-07",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/promemoria-appuntamenti-whatsapp",
    keyword: "promemoria appuntamenti WhatsApp",
    intent: "commerciale",
    title: "Promemoria appuntamenti WhatsApp automatici",
    metaDescription:
      "Promemoria automatici su WhatsApp collegati al tuo Google Calendar: il cliente conferma o sposta con un messaggio e i buchi in agenda si riducono.",
    eyebrow: "WhatsApp AI · Promemoria appuntamenti",
    h1: "Promemoria appuntamenti su WhatsApp, in automatico",
    valueProp: "Ricorda l'appuntamento 24–48 ore prima dal tuo Google Calendar; il cliente conferma o sposta.",
    formSector: "",
    formNeed: "WhatsApp AI",
    simulatorKey: "studi-medici-dentistici",
    heroExample: {
      tag: "PROMEMORIA",
      tone: "appuntamento",
      strong: "Appuntamento giovedì alle 15:30",
      text: ". Rispondi «confermo» o «devo spostare». Il cliente ha risposto: confermo.",
      time: "15:30",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "Giovedì, 15:30.",
      titleBottom: "Il cliente non si presenta.",
      lede: "Non per cattiveria: il cliente se ne dimentica. Un SMS si perde tra le notifiche, una chiamata di conferma costa tempo.",
      beforeLabel: "Senza promemoria",
      afterLabel: "Con i promemoria WhatsApp",
      before: [
        { time: "Lunedì", text: "L'appuntamento è fissato in agenda." },
        { time: "Mercoledì", text: "Nessun promemoria: l'SMS si perde tra le notifiche." },
        { time: "Giovedì", text: "Il posto resta vuoto. Lo scopri quando il cliente non arriva." },
      ],
      beforeResult: "buco in agenda",
      after: [
        { time: "Martedì", text: "48 ore prima parte il promemoria WhatsApp con data, ora e indirizzo." },
        { time: "Martedì", text: "Il cliente risponde «devo spostare»: l'assistente propone gli orari liberi." },
        { time: "Giovedì", text: "Il posto è stato riassegnato. Tu vedi l'esito in agenda." },
      ],
      afterResult: "agenda più piena",
    },
    stepsTitleTop: "Come funziona",
    stepsTitleBottom: "dal tuo calendario",
    stepsLede: "L'appuntamento è nel tuo calendario; il messaggio parte 24–48 ore prima e l'assistente gestisce la risposta.",
    steps: [
      { title: "Leggiamo il calendario", text: "Google Calendar o il gestionale, se ha un collegamento." },
      { title: "Parte il promemoria", text: "Messaggio WhatsApp con data, ora, indirizzo e cosa portare, con modelli approvati da Meta." },
      { title: "Gestiamo la risposta", text: "«Confermo», «devo spostare» o una domanda: nuovo orario libero o disdetta segnalata a te." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 80 },
    useCasesTitleTop: "Chi lo usa,",
    useCasesTitleBottom: "settore per settore",
    useCasesLede: "Studi, officine e tecnici: ovunque ci siano appuntamenti che si possono dimenticare.",
    useCases: [
      {
        when: "01 · Studi",
        tag: "Promemoria",
        tone: "appuntamento",
        title: "Studi medici, dentistici, fisioterapisti",
        text: "Conferma il giorno prima e riduce le poltrone vuote, con i modelli che approvate voi.",
        outcome: "Meno no-show",
      },
      {
        when: "02 · Officine",
        tag: "Conferma",
        tone: "neutro",
        title: "Tagliandi e revisioni",
        text: "Ricorda l'appuntamento e, se il cliente sposta, propone un nuovo orario libero.",
        outcome: "Slot riassegnato",
      },
      {
        when: "03 · Tecnici",
        tag: "Programmato",
        tone: "neutro",
        title: "Manutenzioni caldaie e clima",
        text: "Avvisa per le manutenzioni programmate e raccoglie la conferma su WhatsApp.",
        outcome: "Conferme in agenda",
      },
    ],
    faqLede: "Le domande che ci fanno prima di attivare i promemoria.",
    faqs: [
      {
        question: "Si collega a Google Calendar?",
        answer:
          "Sì: legge gli appuntamenti dal calendario e invia il promemoria all'orario che decidi, per esempio 24 o 48 ore prima.",
      },
      {
        question: "Il cliente può rispondere per spostare l'appuntamento?",
        answer:
          "Sì. L'assistente AI capisce la risposta, propone gli orari liberi e aggiorna l'agenda, oppure ti segnala la richiesta.",
      },
      {
        question: "Serve WhatsApp Business?",
        answer:
          "Sì, il numero viene collegato alla piattaforma ufficiale WhatsApp Business di Meta. I modelli di messaggio li prepariamo e li facciamo approvare noi.",
      },
      {
        question: "È in regola con la privacy?",
        answer:
          "Sì, se il cliente ha acconsentito a essere contattato su WhatsApp. Ti aiutiamo a impostare il consenso nel modo corretto.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      servizio: "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      guida: "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina",
      extra: [
        { label: "Caldaie e clima", url: "https://www.assistenza-ai.it/settori/caldaie-climatizzazione" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      "https://www.assistenza-ai.it/settori/caldaie-climatizzazione",
    ],
    anchor: "Promemoria appuntamenti WhatsApp",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Promemoria WhatsApp",
    leadBand: {
      heading: "Quanti appuntamenti saltano ogni mese nella tua agenda?",
      lede: "Demo di 15 minuti con il tuo calendario. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-09",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/segreteria-ai-veterinari",
    keyword: "segreteria AI per veterinari",
    intent: "commerciale",
    title: "Segreteria AI per ambulatori veterinari",
    metaDescription:
      "La segreteria AI dell'ambulatorio veterinario risponde quando siete in visita: prenota vaccini e controlli, passa le urgenze, niente consigli clinici.",
    eyebrow: "Segreteria AI · Ambulatori veterinari",
    h1: "Segreteria AI per ambulatori veterinari",
    valueProp: "Risponde durante le visite, prenota vaccini e controlli e segnala subito le urgenze.",
    formSector: "Veterinario",
    formNeed: "Centralino AI",
    simulatorKey: "studi-medici-dentistici",
    heroExample: {
      tag: "PRENOTAZIONE",
      tone: "appuntamento",
      strong: "Richiamo vaccino, cane 6 anni",
      text: ". Proporre due orari liberi in settimana. Recapito del proprietario già in scheda.",
      time: "10:35",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "In visita, 10:35.",
      titleBottom: "Il telefono squilla.",
      lede: "Durante una visita o un intervento nessuno può rispondere. Il proprietario preoccupato richiama due volte, poi chiama un'altra clinica.",
      before: [
        { time: "10:35", text: "Siete in visita. Il telefono squilla a vuoto." },
        { time: "10:38", text: "Il proprietario richiama, poi prova un'altra clinica." },
        { time: "13:00", text: "Vedete le chiamate perse. La prenotazione è andata altrove." },
      ],
      beforeResult: "prenotazione persa",
      after: [
        { time: "10:35", text: "L'assistente risponde e raccoglie proprietario, animale e motivo." },
        { time: "10:36", text: "Se rientra nelle vostre regole di urgenza, la segnala come prioritaria." },
        { time: "10:36", text: "Vi arriva la scheda su WhatsApp, leggibile in pochi secondi." },
      ],
      afterResult: "richiesta già raccolta",
    },
    stepsTitleTop: "Come si attiva",
    stepsTitleBottom: "sul numero dell'ambulatorio",
    stepsLede: "Call di 15 minuti, regole di urgenza con il direttore sanitario, test e attivazione in pochi giorni lavorativi.",
    steps: [
      { title: "Definiamo le urgenze", text: "Quali situazioni sono urgenti, quale numero di reperibilità comunicare fuori orario." },
      { title: "Attiviamo la deviazione", text: "Su mancata risposta (*61*). L'assistente si presenta come assistente virtuale." },
      { title: "Ricevete le schede", text: "Su WhatsApp o email: proprietario, animale, motivo, urgenza." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 70 },
    useCasesTitleTop: "Cosa fa la segreteria AI",
    useCasesTitleBottom: "in ambulatorio",
    useCasesLede: "Prenota, segnala le urgenze e risponde alle domande frequenti. Non dà consigli clinici.",
    useCases: [
      {
        when: "01 · Prenota",
        tag: "Appuntamento",
        tone: "appuntamento",
        title: "Controlli, vaccini, richiami",
        text: "Raccoglie nome del proprietario, recapito, specie ed età dell'animale e motivo della visita.",
        outcome: "Scheda in agenda",
      },
      {
        when: "02 · Urgenze",
        tag: "Priorità",
        tone: "urgente",
        title: "Situazioni urgenti",
        text: "Se rientra nelle vostre regole, la chiamata arriva subito come prioritaria o viene trasferita.",
        outcome: "WhatsApp prioritario",
      },
      {
        when: "03 · Limiti",
        tag: "Clinico",
        tone: "neutro",
        title: "Niente consigli o farmaci",
        text: "Non valuta sintomi né dosaggi. Fuori orario comunica la reperibilità che indicate voi.",
        outcome: "Regole vostre",
      },
    ],
    faqLede: "Le domande che ci fanno gli ambulatori veterinari prima di attivarla.",
    faqs: [
      {
        question: "La segreteria AI dà consigli sugli animali?",
        answer:
          "No. Non valuta sintomi e non consiglia farmaci: raccoglie la richiesta e segnala le urgenze secondo le regole dell'ambulatorio.",
      },
      {
        question: "Come gestisce le emergenze fuori orario?",
        answer:
          "Comunica il numero di reperibilità o la struttura che indicate voi e, se volete, vi invia subito la scheda della chiamata.",
      },
      {
        question: "Può prenotare vaccini e richiami?",
        answer:
          "Sì, con l'agenda collegata propone gli orari liberi e raccoglie i dati di proprietario e animale.",
      },
      {
        question: "Dobbiamo cambiare numero?",
        answer:
          "No. L'assistente risponde solo quando nessuno risponde, grazie alla deviazione su mancata risposta *61*.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
      servizio: "https://www.assistenza-ai.it/servizi/centralino-ai",
      guida: "https://www.assistenza-ai.it/guide/deviazione-chiamate-61-segreteria-ai",
      extra: [
        { label: "Promemoria", url: "https://www.assistenza-ai.it/soluzioni/promemoria-appuntamenti-whatsapp" },
      ],
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/settori/studi-medici-dentistici",
    ],
    anchor: "Segreteria AI per ambulatori veterinari",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Veterinari",
    leadBand: {
      heading: "Sentite come risponderebbe ai vostri clienti.",
      lede: "Demo di 15 minuti con le regole di urgenza dell'ambulatorio. Se non fa per voi, ve lo diciamo noi.",
    },
    publishedAt: "2026-12-09",
  },
  {
    url: "https://www.assistenza-ai.it/soluzioni/software-gestionale-su-misura-pmi",
    keyword: "software gestionale su misura per PMI",
    intent: "commerciale",
    title: "Software gestionale su misura per PMI",
    metaDescription:
      "Un gestionale su misura per PMI e artigiani copre solo i flussi che usi davvero e si collega a preventivi, WhatsApp e gli strumenti già in uso.",
    eyebrow: "Sviluppo AI · Gestionale su misura",
    h1: "Software gestionale su misura per PMI e artigiani: solo i flussi che usi davvero",
    valueProp: "Richieste, preventivi, stato lavori e promemoria, collegati agli strumenti che usi già.",
    formSector: "PMI",
    formNeed: "Automazione PMI",
    simulatorKey: "pmi",
    heroExample: {
      tag: "SCHEDA",
      tone: "neutro",
      strong: "Richiesta da WhatsApp",
      text: ". Sopralluogo fatto, preventivo in bozza da approvare. Stato del lavoro aggiornato.",
      time: "09:48",
    },
    proof: STANDARD_PROOF,
    beforeAfter: {
      titleTop: "La richiesta arriva.",
      titleBottom: "Poi si perde tra chat e fogli.",
      lede: "Molte PMI hanno già un programma per fatture, ma il buco è tra il primo contatto e il lavoro finito.",
      beforeLabel: "Oggi, a mano",
      afterLabel: "Con un gestionale su misura",
      before: [
        { time: "Lunedì", text: "La richiesta arriva da telefono o WhatsApp e finisce in una chat." },
        { time: "Mercoledì", text: "Il preventivo va rifatto a mano copiando dati da un foglio." },
        { time: "Venerdì", text: "Nessuno sa a che punto è il lavoro: si cerca tra messaggi e memoria." },
      ],
      beforeResult: "tempo perso e richieste dimenticate",
      after: [
        { time: "Lunedì", text: "La richiesta diventa una scheda: chi ha chiesto cosa, a che punto è." },
        { time: "Mercoledì", text: "La bozza di preventivo parte dal listino, pronta da approvare." },
        { time: "Venerdì", text: "Lo stato del lavoro è aggiornato e i promemoria partono da soli." },
      ],
      afterResult: "una scheda unica e un seguito",
    },
    stepsTitleTop: "Cosa significa",
    stepsTitleBottom: "«su misura»",
    stepsLede: "Solo i passaggi che fai ogni settimana, non un monolite da configurare per mesi.",
    steps: [
      { title: "Mappiamo i flussi", text: "Richiesta, sopralluogo, preventivo, intervento: vediamo dove perdi tempo." },
      { title: "Costruiamo il pezzo che manca", text: "Schede chiare, bozze di preventivo e promemoria dove servono." },
      { title: "Colleghiamo gli strumenti", text: "Integrazioni graduali con CRM, gestionale, email o WhatsApp, senza migrare tutto." },
    ],
    roiExample: { lostPerWeek: 3, ticket: 150 },
    useCasesTitleTop: "I flussi che costruiamo,",
    useCasesTitleBottom: "uno alla volta",
    useCasesLede: "Non sostituiamo un gestionale già avviato se ti basta: aggiungiamo il pezzo che manca.",
    useCases: [
      {
        when: "01 · Richieste",
        tag: "Scheda",
        tone: "neutro",
        title: "Richieste da chat, form o chiamata",
        text: "Una scheda unica con chi ha chiesto cosa, a che punto è e cosa manca.",
        outcome: "Niente dati ripetuti",
      },
      {
        when: "02 · Preventivi",
        tag: "Bozza",
        tone: "appuntamento",
        title: "Bozze di preventivo",
        text: "Preparate dal listino e lasciate alla tua approvazione prima dell'invio.",
        outcome: "Ok finale tuo",
      },
      {
        when: "03 · Seguito",
        tag: "Stato lavori",
        tone: "neutro",
        title: "Stato lavori e promemoria",
        text: "Avanzamento visibile e promemoria automatici per clienti e collaboratori.",
        outcome: "Meno solleciti a mano",
      },
    ],
    faqLede: "Le domande che ci fanno PMI e artigiani prima di partire.",
    faqs: [
      {
        question: "Fate un gestionale completo al posto di quelli di mercato?",
        answer:
          "No, non sostituiamo un gestionale già avviato se ti basta. Costruiamo il pezzo che manca: flussi su misura (richieste, preventivi, stato lavori, promemoria) e collegamenti con gli strumenti che usi già.",
      },
      {
        question: "Si collega a WhatsApp, email o al gestionale attuale?",
        answer:
          "Sì, dove ha senso: messaggi in arrivo, bozze di preventivo, lettura di documenti e invio di riepiloghi. Il dettaglio si definisce in demo, senza migrare tutto in un colpo.",
      },
      {
        question: "Quanto ci vuole e quanto costa?",
        answer:
          "Tempi e costo dipendono dai flussi da coprire. La stima arriva in consulenza, dopo aver visto quali passaggi ha senso costruire.",
      },
      {
        question: "È adatto anche a un artigiano, non solo a una PMI?",
        answer:
          "Sì, se hai passaggi ripetuti (richiesta → sopralluogo → preventivo → intervento) e oggi li gestisci a mano tra telefono, chat e fogli.",
      },
    ],
    related: {
      settore: "https://www.assistenza-ai.it/settori/pmi",
      servizio: "https://www.assistenza-ai.it/servizi/sviluppo-ai-pmi",
      guida: "https://www.assistenza-ai.it/guide/preventivi-automatici-ai-pmi-artigiani",
    },
    linkedFrom: [
      "https://www.assistenza-ai.it/servizi/sviluppo-ai-pmi",
      "https://www.assistenza-ai.it/settori/pmi",
      "https://www.assistenza-ai.it/guide/preventivi-automatici-ai-pmi-artigiani",
      "https://www.assistenza-ai.it/soluzioni",
    ],
    anchor: "Software gestionale su misura per PMI",
    breadcrumbParent: { name: "Soluzioni", path: "/soluzioni" },
    breadcrumbName: "Gestionale su misura",
    leadBand: {
      heading: "Hai flussi ripetuti ancora gestiti a mano?",
      lede: "Demo di 15 minuti per vedere quali pezzi ha senso costruire. Se non fa per te, te lo diciamo noi.",
    },
    publishedAt: "2026-12-09",
  },
  {
    "url": "https://www.assistenza-ai.it/soluzioni/messaggio-automatico-chiamata-persa-whatsapp",
    "keyword": "messaggio automatico chiamata persa",
    "intent": "commerciale",
    "title": "Chiamata persa, risposta su WhatsApp: nessun cliente perso",
    "metaDescription": "Quando non puoi rispondere, il cliente riceve un messaggio WhatsApp e la sua richiesta viene raccolta. Così nessuna chiamata persa resta senza risposta.",
    "eyebrow": "WhatsApp AI · Chiamata persa",
    "h1": "Messaggio automatico su WhatsApp dopo una chiamata persa: il cliente riceve subito una risposta",
    "valueProp": "Se non puoi rispondere, il cliente riceve un messaggio WhatsApp e può scrivere cosa gli serve.",
    "formSector": "Artigiano",
    "formNeed": "WhatsApp AI",
    "simulatorKey": "idraulici",
    "heroExample": {
      "tag": "CHIAMATA PERSA",
      "tone": "neutro",
      "strong": "Non siamo riusciti a rispondere alla tua chiamata.",
      "text": " Scrivici qui cosa ti serve: tipo di problema, zona ed eventuali foto. Ti richiamiamo appena possibile.",
      "time": "11:42"
    },
    "proof": STANDARD_PROOF,
    "beforeAfter": {
      "titleTop": "Martedì, 11:42.",
      "titleBottom": "Il telefono squilla e nessuno risponde.",
      "lede": "Il cliente prova un altro numero; un SMS generico non raccoglie nulla.",
      "beforeLabel": "Senza messaggio",
      "afterLabel": "Con il messaggio WhatsApp",
      "before": [
        {
          "time": "11:42",
          "text": "Il cliente chiama. Sei occupato e la chiamata resta senza risposta."
        },
        {
          "time": "11:43",
          "text": "Il cliente cerca un altro professionista."
        },
        {
          "time": "Sera",
          "text": "Vedi una chiamata persa da un numero sconosciuto: non sai cosa voleva."
        }
      ],
      "beforeResult": "cliente perso",
      "after": [
        {
          "time": "11:42",
          "text": "Il cliente chiama. Sei occupato e la chiamata resta senza risposta."
        },
        {
          "time": "11:43",
          "text": "Riceve un messaggio WhatsApp dalla tua attività che gli chiede cosa serve."
        },
        {
          "time": "11:45",
          "text": "Scrive problema, zona e manda una foto. Tu richiami sapendo di cosa si tratta."
        }
      ],
      "afterResult": "richiesta raccolta"
    },
    "stepsTitleTop": "Come funziona",
    "stepsTitleBottom": "il messaggio automatico",
    "stepsLede": "Chiamata senza risposta, messaggio WhatsApp, richiesta scritta dal cliente, riepilogo per te.",
    "steps": [
      {
        "title": "La chiamata resta senza risposta",
        "text": "Sei in cantiere, in officina o al telefono: la chiamata non arriva a te."
      },
      {
        "title": "Parte il messaggio WhatsApp",
        "text": "Il cliente riceve un messaggio dalla tua attività che conferma di aver visto la chiamata e gli chiede cosa serve."
      },
      {
        "title": "Ricevi la richiesta scritta",
        "text": "Il cliente scrive problema, zona e manda foto; tu richiami con la richiesta già chiara."
      }
    ],
    "roiExample": {
      "lostPerWeek": 3,
      "ticket": 150
    },
    "useCasesTitleTop": "Quando serve,",
    "useCasesTitleBottom": "caso per caso",
    "useCasesLede": "Chi lavora fuori sede o ha picchi di chiamate: artigiani, officine e studi.",
    "useCases": [
      {
        "when": "01 · Artigiani",
        "tag": "Fuori sede",
        "tone": "urgente",
        "title": "Idraulici ed elettricisti",
        "text": "Il cliente scrive il guasto e la zona invece di chiamare il numero successivo.",
        "outcome": "Richiesta scritta"
      },
      {
        "when": "02 · Officine",
        "tag": "Picco",
        "tone": "neutro",
        "title": "Gommisti e officine",
        "text": "Nei giorni di picco il messaggio raccoglie targa e tipo di intervento.",
        "outcome": "Meno richiamate a vuoto"
      },
      {
        "when": "03 · Studi",
        "tag": "Fuori orario",
        "tone": "appuntamento",
        "title": "Studi e professionisti",
        "text": "Fuori orario il cliente lascia la richiesta su WhatsApp e la trova pronta chi richiama.",
        "outcome": "Richiesta pronta"
      }
    ],
    "faqLede": "Le domande che ci fanno prima di attivare il messaggio dopo una chiamata persa.",
    "faqs": [
      {
        "question": "Cosa riceve il cliente dopo una chiamata persa?",
        "answer": "Un messaggio WhatsApp dalla tua attività che conferma di aver visto la chiamata e chiede cosa serve: tipo di problema, zona, foto se utili. Tu trovi la richiesta già scritta."
      },
      {
        "question": "È diverso da un SMS «ti richiamo dopo»?",
        "answer": "Sì. L'SMS è un testo fisso; qui la conversazione continua su WhatsApp e raccoglie i dettagli, così richiami sapendo cosa serve."
      },
      {
        "question": "Funziona con il numero fisso?",
        "answer": "Dipende da come è gestito il numero. In demo verifichiamo il tuo caso con il tuo numero attuale."
      },
      {
        "question": "Si può combinare con il centralino AI?",
        "answer": "Sì. Il Centralino AI risponde alla chiamata; il messaggio WhatsApp serve quando la chiamata resta comunque senza risposta o fuori orario."
      },
      {
        "question": "Come si imposta un SMS automatico dopo una chiamata persa su iPhone o Android?",
        "answer": "Dipende dal telefono e dalle app disponibili: molti telefoni non lo prevedono di serie e richiedono app o servizi esterni. Verifica le funzioni del tuo dispositivo prima di configurarlo."
      }
    ],
    "related": {
      "settore": "https://www.assistenza-ai.it/settori/idraulici",
      "servizio": "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      "guida": "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina"
    },
    "linkedFrom": [
      "https://www.assistenza-ai.it/servizi/automazione-whatsapp-ai",
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/guide/come-non-perdere-chiamate-cantiere-officina"
    ],
    "anchor": "Messaggio automatico su WhatsApp dopo una chiamata persa",
    "breadcrumbParent": {
      "name": "Soluzioni",
      "path": "/soluzioni"
    },
    "breadcrumbName": "Messaggio dopo chiamata persa",
    "leadBand": {
      "heading": "Quante chiamate restano senza risposta nella tua settimana?",
      "lede": "Demo di 15 minuti con il tuo numero. Se non fa per te, te lo diciamo noi."
    },
    "topic": {
      "heading": "SMS automatico dopo una chiamata persa: cosa cambia con WhatsApp",
      "answer": "Un SMS automatico dopo una chiamata persa dice al cliente «ti richiamo», ma non raccoglie il motivo. Su WhatsApp la conversazione può continuare: il cliente scrive cosa gli serve, dove e quanto è urgente. Per chi lavora in cantiere o in officina il vantaggio è richiamare sapendo già di cosa si tratta, senza dover indovinare dal numero.",
      "items": [
        {
          "label": "SMS automatico",
          "text": "testo fisso, il cliente riceve una conferma; il motivo resta sconosciuto."
        },
        {
          "label": "Messaggio WhatsApp dopo la chiamata persa",
          "text": "il cliente può rispondere con il problema, la zona e le foto; tu ricevi la richiesta già scritta."
        },
        {
          "label": "Centralino AI",
          "text": "risponde direttamente alla chiamata e raccoglie i dati mentre il cliente è in linea; vedi [Centralino AI](/servizi/centralino-ai)."
        }
      ],
      "after": "Quando NON ti serve: rispondi sempre, oppure i tuoi clienti non usano WhatsApp."
    },
    "publishedAt": "2026-12-10",
    "answer": "Una chiamata persa non deve diventare un cliente perso. Se non puoi rispondere, il cliente riceve un messaggio WhatsApp dalla tua attività e può scrivere cosa gli serve. Tu richiami con la richiesta già chiara. Funziona quando la chiamata resta senza risposta o fuori orario, senza cambiare numero.",
    "updatedAt": "2026-12-10",
    "comparison": {
      "caption": "SMS automatico, messaggio WhatsApp dopo la chiamata persa e centralino AI a confronto",
      "headers": [
        "Aspetto",
        "SMS automatico",
        "Messaggio WhatsApp dopo la chiamata persa",
        "Centralino AI"
      ],
      "rows": [
        [
          "Cosa riceve il cliente",
          "Un testo fisso che dice «ti richiamo»",
          "Un messaggio dalla tua attività che chiede cosa serve",
          "Una risposta alla chiamata mentre è in linea"
        ],
        [
          "Il motivo è raccolto?",
          "No",
          "Sì, se il cliente risponde con problema, zona e foto",
          "Sì, durante la chiamata"
        ],
        [
          "Continua la conversazione?",
          "No",
          "Sì, su WhatsApp",
          "No, è una chiamata"
        ]
      ]
    }
  },
  {
    "url": "https://www.assistenza-ai.it/soluzioni/centralino-virtuale-o-centralino-ai",
    "keyword": "centralino virtuale o centralino AI",
    "intent": "informativo-commerciale",
    "title": "Centralino virtuale o centralino AI: differenze e costi",
    "metaDescription": "Centralino virtuale (VoIP) o centralino AI? Differenze pratiche su numero, risposta automatica, urgenze e costi per un'attività piccola.",
    "eyebrow": "Centralino AI · Confronto",
    "h1": "Centralino virtuale o centralino AI: cosa cambia per un'attività piccola",
    "valueProp": "Il centralino virtuale smista le chiamate; il centralino AI risponde e raccoglie la richiesta.",
    "formSector": "PMI",
    "formNeed": "Centralino AI",
    "simulatorKey": "pmi",
    "heroExample": {
      "tag": "URGENTE",
      "tone": "urgente",
      "strong": "Chiamata fuori orario: perdita d'acqua in cucina.",
      "text": " Nome, numero e comune già raccolti. Il centralino AI ti ha mandato il riepilogo su WhatsApp.",
      "time": "21:40"
    },
    "proof": STANDARD_PROOF,
    "beforeAfter": {
      "titleTop": "Un centralino che smista,",
      "titleBottom": "ma nessuno risponde.",
      "lede": "Il centralino virtuale instrada la chiamata; se non c'è nessuno, la chiamata resta comunque senza risposta.",
      "beforeLabel": "Solo centralino virtuale",
      "afterLabel": "Con il centralino AI",
      "before": [
        {
          "time": "18:30",
          "text": "Il cliente chiama; il menu vocale lo smista verso un interno."
        },
        {
          "time": "18:31",
          "text": "Nessuno è disponibile: la chiamata squilla a vuoto."
        },
        {
          "time": "Sera",
          "text": "Trovi una chiamata persa e non sai di cosa si trattasse."
        }
      ],
      "beforeResult": "nessuna risposta",
      "after": [
        {
          "time": "18:30",
          "text": "Il cliente chiama; se nessuno risponde interviene il centralino AI."
        },
        {
          "time": "18:31",
          "text": "L'assistente capisce la richiesta e filtra l'urgenza."
        },
        {
          "time": "18:33",
          "text": "Ricevi il riepilogo su WhatsApp e richiami con la richiesta già chiara."
        }
      ],
      "afterResult": "richiesta raccolta"
    },
    "stepsTitleTop": "Come funziona",
    "stepsTitleBottom": "il centralino AI",
    "stepsLede": "Si attiva sul numero che hai già, con la deviazione su mancata risposta.",
    "steps": [
      {
        "title": "Il tuo numero resta lo stesso",
        "text": "Attivi la deviazione su mancata risposta: i clienti chiamano come sempre."
      },
      {
        "title": "L'assistente risponde",
        "text": "Quando non puoi farlo, capisce la richiesta in italiano e filtra le urgenze."
      },
      {
        "title": "Ricevi il riepilogo",
        "text": "Nome, numero, motivo e urgenza su WhatsApp o email, pronti da richiamare."
      }
    ],
    "roiExample": {
      "lostPerWeek": 3,
      "ticket": 150
    },
    "useCasesTitleTop": "Quando basta uno,",
    "useCasesTitleBottom": "quando serve l'altro",
    "useCasesLede": "Tre situazioni tipiche di un'attività piccola.",
    "useCases": [
      {
        "when": "01 · Persone al telefono",
        "tag": "VoIP",
        "tone": "neutro",
        "title": "Basta il centralino virtuale",
        "text": "Hai sempre qualcuno che risponde e vuoi solo smistare le chiamate tra interni o reparti.",
        "outcome": "Chiamate instradate"
      },
      {
        "when": "02 · Nessuno disponibile",
        "tag": "AI",
        "tone": "urgente",
        "title": "Serve il centralino AI",
        "text": "Sei in cantiere, in seduta o fuori orario: l'assistente risponde e ti manda il riepilogo.",
        "outcome": "Richiesta raccolta"
      },
      {
        "when": "03 · Entrambi",
        "tag": "Insieme",
        "tone": "appuntamento",
        "title": "Il virtuale smista, l'AI risponde",
        "text": "Il centralino virtuale instrada le chiamate; quando nessuno è disponibile risponde l'AI.",
        "outcome": "Nessuna chiamata a vuoto"
      }
    ],
    "faqLede": "Le domande che ci fanno quando confrontano le due soluzioni.",
    "faqs": [
      {
        "question": "Cos'è un centralino virtuale?",
        "answer": "Un centralino in cloud che smista le chiamate (menu vocale, interni, code). Non risponde per te: le chiamate vanno comunque a una persona."
      },
      {
        "question": "Cos'è un centralino AI?",
        "answer": "Un assistente che risponde, capisce la richiesta, filtra le urgenze e invia un riepilogo. Si attiva sul numero esistente."
      },
      {
        "question": "Posso usarli insieme?",
        "answer": "Sì: il centralino virtuale smista, l'AI risponde quando nessuno è disponibile."
      },
      {
        "question": "Quanto costa il centralino AI?",
        "answer": "Fascia indicativa 90–250 €/mese per il chiavi in mano. Il costo dei centralini virtuali dipende dall'operatore e dal piano."
      }
    ],
    "related": {
      "settore": "https://www.assistenza-ai.it/settori/pmi",
      "servizio": "https://www.assistenza-ai.it/servizi/centralino-ai",
      "guida": "https://www.assistenza-ai.it/guide/segreteria-ai-vs-call-center-pmi"
    },
    "linkedFrom": [
      "https://www.assistenza-ai.it/servizi/centralino-ai",
      "https://www.assistenza-ai.it/soluzioni/segreteria-telefonica-ai",
      "https://www.assistenza-ai.it/soluzioni/quanto-costa-segretaria-ai"
    ],
    "anchor": "Centralino virtuale o centralino AI: le differenze",
    "breadcrumbParent": {
      "name": "Soluzioni",
      "path": "/soluzioni"
    },
    "breadcrumbName": "Virtuale o AI",
    "leadBand": {
      "heading": "Non sai quale dei due ti serve?",
      "lede": "Demo di 15 minuti sul tuo caso. Se non fa per te, te lo diciamo noi."
    },
    "publishedAt": "2026-12-11",
    "answer": "Un centralino virtuale è un centralino in cloud che smista le chiamate (menu vocale, interni, code) ma non risponde per te: le chiamate arrivano comunque a una persona. Un centralino AI risponde, capisce la richiesta, filtra le urgenze e invia un riepilogo, sul numero che hai già. Si possono usare insieme: il virtuale smista, l'AI risponde quando nessuno è disponibile.",
    "updatedAt": "2026-12-11",
    "comparison": {
      "caption": "Centralino virtuale e centralino AI a confronto",
      "headers": [
        "Aspetto",
        "Centralino virtuale",
        "Centralino AI"
      ],
      "rows": [
        [
          "Smista le chiamate",
          "Sì: menu vocale, interni, code",
          "Non è il suo compito: risponde e raccoglie la richiesta"
        ],
        [
          "Risponde alla chiamata",
          "No: la chiamata arriva a una persona",
          "Sì, in italiano, quando non puoi farlo"
        ],
        [
          "Filtra le urgenze",
          "No",
          "Sì, e te le segnala"
        ],
        [
          "Numero invariato",
          "Dipende dal servizio e dall'operatore",
          "Sì, con la deviazione su mancata risposta"
        ],
        [
          "Chi risponde",
          "Una persona",
          "L'assistente AI"
        ],
        [
          "Costo",
          "Dipende dall'operatore e dal piano",
          "Fascia indicativa 90–250 €/mese, chiavi in mano"
        ]
      ]
    },
    "topic": {
      "heading": "Quando basta il centralino virtuale e quando serve l'AI",
      "answer": "Se hai sempre qualcuno che risponde, il centralino virtuale basta per smistare le chiamate. Se nessuno è disponibile quando il cliente chiama, perché lavori in cantiere, sei in seduta o è fuori orario, serve un assistente che risponda: il centralino AI. Le due soluzioni non si escludono, e molte attività le usano insieme.",
      "items": [
        {
          "label": "Basta il virtuale",
          "text": "hai persone che rispondono negli orari di lavoro e vuoi solo instradare le chiamate."
        },
        {
          "label": "Serve l'AI",
          "text": "chi risponde non c'è sempre: l'assistente raccoglie la richiesta e ti segnala le urgenze."
        },
        {
          "label": "Entrambi",
          "text": "il virtuale smista, l'AI risponde quando nessuno è disponibile; vedi [Centralino AI](/servizi/centralino-ai)."
        }
      ],
      "after": "Quando NON ti serve il centralino AI: rispondi sempre tu o qualcuno in ufficio, anche fuori orario."
    }
  }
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
  "deviazione-chiamate-61-segreteria-ai",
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
    const relatedUrls = [p.related.settore, p.related.servizio, p.related.guida, ...(p.related.extra ?? []).map((e) => e.url)];
    for (const u of [...p.linkedFrom, ...relatedUrls])
      if (!u.startsWith(`${ORIGIN}/`) && u !== ORIGIN) errors.push(`${id}: URL non assoluto: ${u}`);
    const slug = slugOf(p);
    if (!slug || slug.includes("/")) errors.push(`${id}: slug non valido`);
    if (seen.has(slug)) errors.push(`${id}: slug duplicato`);
    if (RESERVED_SLUGS.includes(slug)) errors.push(`${id}: slug in conflitto con una route esistente`);
    seen.add(slug);
    if (p.answer) { const n = p.answer.trim().split(/\s+/).length; if (n < 40 || n > 60) errors.push(`${id}: answer ${n} parole (40–60)`); }
    if (p.title.length > 60) errors.push(`${id}: title ${p.title.length} > 60`);
    if (p.title.includes("| Assistenza AI")) errors.push(`${id}: title con suffisso (va senza)`);
    if (p.metaDescription.length > 155) errors.push(`${id}: metaDescription ${p.metaDescription.length} > 155`);
    if (p.h1.length > 95) errors.push(`${id}: h1 ${p.h1.length} > 95`);
    const h1 = p.h1.toLowerCase();
    const kwOk = p.keyword
      .split(/\s+/)
      .filter((w) => w.length > 3)
      .every((w) => h1.includes(stem(w)));
    if (!kwOk) errors.push(`${id}: h1 non contiene la keyword "${p.keyword}"`);
    if (p.valueProp.length > 95) errors.push(`${id}: valueProp ${p.valueProp.length} > 95`);
    if (p.formSector && !(LEAD_SECTORS as readonly string[]).includes(p.formSector)) errors.push(`${id}: formSector non in SECTORS`);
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
