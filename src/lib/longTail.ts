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
      time: "esempio",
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
    const relatedUrls = [p.related.settore, p.related.servizio, p.related.guida, ...(p.related.extra ?? []).map((e) => e.url)];
    for (const u of [...p.linkedFrom, ...relatedUrls])
      if (!u.startsWith(`${ORIGIN}/`) && u !== ORIGIN) errors.push(`${id}: URL non assoluto: ${u}`);
    const slug = slugOf(p);
    if (!slug || slug.includes("/")) errors.push(`${id}: slug non valido`);
    if (seen.has(slug)) errors.push(`${id}: slug duplicato`);
    if (RESERVED_SLUGS.includes(slug)) errors.push(`${id}: slug in conflitto con una route esistente`);
    seen.add(slug);
    if (p.title.length > 60) errors.push(`${id}: title ${p.title.length} > 60`);
    if (p.title.includes("| Assistenza AI")) errors.push(`${id}: title con suffisso (va senza)`);
    if (p.metaDescription.length > 155) errors.push(`${id}: metaDescription ${p.metaDescription.length} > 155`);
    if (p.h1.length > 90) errors.push(`${id}: h1 ${p.h1.length} > 90`);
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
