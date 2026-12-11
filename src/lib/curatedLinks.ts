/** Link interni scelti a mano (anchor descrittive e diverse tra loro). Path interni, mai redirect. */
export interface CuratedLink {
  href: string;
  label: string;
}

const G61 = "/guide/deviazione-chiamate-61-segreteria-ai";
const GCANT = "/guide/come-non-perdere-chiamate-cantiere-officina";
const GPREV = "/guide/preventivi-automatici-ai-pmi-artigiani";
const GCALL = "/guide/segreteria-ai-vs-call-center-pmi";
const GMESS = "/guide/messaggio-segreteria-telefonica-professionale";
const WMESS = "/soluzioni/messaggio-automatico-chiamata-persa-whatsapp";
const GSCEG = "/guide/come-scegliere-segreteria-ai";
const GFUORI = "/guide/messaggio-fuori-orario-whatsapp-business";
const CVAI = "/soluzioni/centralino-virtuale-o-centralino-ai";
const S = "/soluzioni/";

export const CURATED_LINKS: Record<string, CuratedLink[]> = {
  "/guide/come-non-perdere-chiamate-cantiere-officina": [
    { href: GFUORI, label: "Messaggio fuori orario su WhatsApp Business: esempi pronti" },
    { href: GMESS, label: "12 esempi di messaggio di segreteria telefonica professionale da copiare" },
    { href: WMESS, label: "Messaggio automatico su WhatsApp dopo una chiamata persa" },
    { href: G61, label: "Codici *61* e ##61#: attivare e disattivare la deviazione" },
  ],
  "/guide/deviazione-chiamate-61-segreteria-ai": [
    { href: GMESS, label: "Cosa far dire alla segreteria: esempi di messaggio professionale" },
    { href: `${S}segreteria-telefonica-ai`, label: "Segreteria telefonica AI sul tuo numero" },
    { href: GCANT, label: "Quattro soluzioni per non perdere le chiamate dei clienti" },
  ],
  "/servizi/centralino-ai": [
    { href: CVAI, label: "Centralino virtuale o centralino AI: le differenze" },
    { href: G61, label: "Guida ai codici: attivare *61* e disattivare la deviazione con ##61#" },
    { href: GCANT, label: "Quattro modi per non perdere le chiamate dei clienti, a confronto" },
    { href: `${S}quanto-costa-segretaria-ai`, label: "Quanto costa una segretaria AI al mese" },
  ],
  "/faq": [
    { href: G61, label: "Come disattivare la deviazione chiamate (##61#) e riattivarla" },
    { href: `${S}segreteria-telefonica-ai`, label: "Cos'è una segreteria telefonica AI e cosa cambia" },
    { href: `${S}quanto-costa-segretaria-ai`, label: "Quanto costa una segretaria AI" },
  ],
  "/servizi/sviluppo-ai-pmi": [
    { href: `${S}segreteria-ai-commercialisti`, label: "Segreteria AI per studi di commercialisti" },
    { href: `${S}software-gestionale-su-misura-pmi`, label: "Software gestionale su misura per PMI" },
    { href: GPREV, label: "Preventivi automatici con l'AI: il flusso reale" },
  ],
  "/settori/idraulici": [
    { href: GCANT, label: "Come non perdere chiamate quando sei in cantiere" },
    { href: G61, label: "Deviazione su mancata risposta: codici *61* e ##61#" },
    { href: `${S}segreteria-telefonica-ai`, label: "Segreteria telefonica AI sul tuo numero" },
  ],
  "/settori/elettricisti": [
    { href: GCANT, label: "Guida alle chiamate perse durante gli interventi" },
    { href: G61, label: "Attivare la deviazione chiamate da iPhone e Android" },
    { href: GPREV, label: "Bozze di preventivo dalle richieste WhatsApp" },
  ],
  "/settori/officine": [
    { href: GCANT, label: "Chiamate perse in officina: soluzioni a confronto" },
    { href: `${S}segreteria-ai-gommisti-carrozzerie`, label: "Segreteria AI per gommisti e carrozzerie" },
    { href: G61, label: "Come funziona la deviazione *61* sul tuo numero" },
  ],
  "/settori/studi-medici-dentistici": [
    { href: `${S}segreteria-ai-fisioterapisti`, label: "Segreteria per fisioterapisti che risponde anche in seduta" },
    { href: `${S}chatbot-whatsapp-studio-dentistico`, label: "Chatbot WhatsApp per lo studio dentistico" },
    { href: `${S}promemoria-appuntamenti-whatsapp`, label: "Promemoria appuntamenti WhatsApp contro i no-show" },
    { href: GMESS, label: "Messaggio di segreteria per uno studio medico: esempi pronti" },
  ],
  "/guide/segreteria-ai-vs-call-center-pmi": [
    { href: GSCEG, label: "Come scegliere una segreteria AI: le 8 domande da fare" },
    { href: CVAI, label: "Centralino virtuale o centralino AI: le differenze" },
  ],
  "/servizi/automazione-whatsapp-ai": [
    { href: GFUORI, label: "Messaggio fuori orario su WhatsApp Business: esempi e impostazione" },
    { href: WMESS, label: "Messaggio automatico su WhatsApp dopo una chiamata persa" },
  ],
  [`${S}segreteria-ai-gommisti-carrozzerie`]: [
    { href: GCANT, label: "Guida: gestire le chiamate quando sei sotto un ponte" },
    { href: G61, label: "Deviazione chiamate: cosa digitare e come disattivarla" },
    { href: `${S}quanto-costa-segretaria-ai`, label: "Quanto costa una segretaria AI" },
  ],
  [`${S}quanto-costa-segretaria-ai`]: [
    { href: GSCEG, label: "Prima di firmare: 8 domande da fare al fornitore" },
    { href: CVAI, label: "Centralino virtuale o centralino AI: differenze di costo e funzioni" },
    { href: GCALL, label: "Segreteria AI o call center esterno: il confronto" },
    { href: `${S}segreteria-telefonica-ai`, label: "Segreteria telefonica AI: come funziona" },
    { href: G61, label: "Costo della deviazione: cosa verificare con l'operatore" },
  ],
  [`${S}risponditore-automatico-whatsapp-officina`]: [
    { href: GFUORI, label: "Messaggio fuori orario su WhatsApp Business: esempi da copiare" },
    { href: `${S}promemoria-appuntamenti-whatsapp`, label: "Promemoria appuntamenti su WhatsApp" },
    { href: `${S}segreteria-ai-gommisti-carrozzerie`, label: "Segreteria AI per gommisti e carrozzerie" },
    { href: GCANT, label: "Chiamate perse in officina: guida pratica" },
  ],
  [`${S}segreteria-telefonica-ai`]: [
    { href: CVAI, label: "Centralino virtuale o centralino AI: cosa cambia" },
    { href: GSCEG, label: "Come scegliere una segreteria AI: 8 domande da fare" },
    { href: G61, label: "Come attivare e disattivare la deviazione chiamate" },
    { href: `${S}quanto-costa-segretaria-ai`, label: "Quanto costa una segretaria AI" },
    { href: GCALL, label: "Confronto con un call center esterno" },
    { href: GMESS, label: "Testi pronti: 12 esempi di messaggio di segreteria telefonica professionale" },
  ],
  [`${S}segreteria-ai-fabbri-serramentisti`]: [
    { href: GCANT, label: "Guida alle chiamate perse in cantiere" },
    { href: GPREV, label: "Preventivi automatici per artigiani" },
    { href: G61, label: "Deviazione *61*: i codici da usare" },
  ],
  [`${S}segreteria-ai-commercialisti`]: [
    { href: GCALL, label: "Segreteria AI vs call center per studi e PMI" },
    { href: G61, label: "Attivare la deviazione sul numero dello studio" },
    { href: `${S}software-gestionale-su-misura-pmi`, label: "Software gestionale su misura per PMI" },
  ],
  [`${S}chatbot-whatsapp-studio-dentistico`]: [
    { href: `${S}segreteria-ai-fisioterapisti`, label: "Segreteria AI per fisioterapisti" },
    { href: `${S}promemoria-appuntamenti-whatsapp`, label: "Promemoria appuntamenti WhatsApp" },
    { href: `${S}segreteria-telefonica-ai`, label: "Segreteria telefonica AI sul numero dello studio" },
  ],
  [`${S}segreteria-ai-fisioterapisti`]: [
    { href: `${S}chatbot-whatsapp-studio-dentistico`, label: "Chatbot WhatsApp per lo studio dentistico" },
    { href: `${S}promemoria-appuntamenti-whatsapp`, label: "Promemoria appuntamenti contro i no-show" },
    { href: G61, label: "Deviazione chiamate in seduta: come attivarla" },
  ],
  [`${S}promemoria-appuntamenti-whatsapp`]: [
    { href: `${S}chatbot-whatsapp-studio-dentistico`, label: "Chatbot WhatsApp per lo studio dentistico" },
    { href: `${S}segreteria-ai-fisioterapisti`, label: "Segreteria per fisioterapisti" },
    { href: `${S}segreteria-ai-veterinari`, label: "Segreteria AI per ambulatori veterinari" },
  ],
  [`${S}segreteria-ai-veterinari`]: [
    { href: `${S}segreteria-ai-fisioterapisti`, label: "Segreteria AI per fisioterapisti" },
    { href: `${S}promemoria-appuntamenti-whatsapp`, label: "Promemoria appuntamenti WhatsApp" },
    { href: G61, label: "Deviazione chiamate: attivarla e disattivarla" },
  ],
  [`${S}software-gestionale-su-misura-pmi`]: [
    { href: GPREV, label: "Preventivi automatici con l'AI per PMI" },
    { href: `${S}segreteria-ai-commercialisti`, label: "Segreteria AI per commercialisti" },
    { href: "/servizi/sviluppo-ai-pmi", label: "Sviluppo AI su misura: come lavoriamo" },
  ],
};
