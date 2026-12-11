import { SITE_NAME, SITE_URL, toIsoRome, type FaqItem } from "./site";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface GuideSection {
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideItem {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  keyword: string;
  publishedAt: string;
  /** Data dell'ultima modifica reale del contenuto (GG/MM/AAAA visibile + dateModified). */
  updatedAt?: string;
  readingTime: string;
  inBreve: string;
  sections: GuideSection[];
  faqs: FaqItem[];
  relatedPaths: string[];
  /** Preselezione del form lead. */
  defaultSector?: string;
  defaultNeed?: string;
}

export const GUIDES: GuideItem[] = [
  {
    "slug": "centralino-ai-idraulici-artigiani",
    "metaTitle": "Centralino AI per idraulici e artigiani: come funziona",
    "metaDescription": "Come funziona un centralino AI per idraulici e artigiani con *61*, cosa incide sul preventivo su misura, AI Act Art. 50 e quando conviene davvero.",
    "h1": "Centralino AI per idraulici e artigiani: come funziona, preventivo su misura e quando conviene",
    "keyword": "centralino AI idraulici, segretaria AI artigiani, centralino automatico idraulico, preventivo centralino AI",
    "publishedAt": "2026-11-27",
    "readingTime": "6 min",
    "inBreve": "Un centralino AI per idraulici e artigiani è un assistente vocale in italiano che risponde al tuo numero fisso o cellulare solo quando non puoi farlo (tramite deviazione *61*). Raccoglie tipo di guasto, indirizzo, marca dell'impianto e urgenza, poi ti invia un riepilogo su WhatsApp. Il servizio chiavi in mano si definisce con un preventivo su misura, in base a chiamate, integrazioni e flussi da coprire, e conviene quando recupera anche solo pochi interventi persi.",
    "sections": [
      {
        "heading": "1. Come funziona nella pratica (senza cambiare numero)",
        "blocks": [
          {
            "type": "p",
            "text": "Molti artigiani pensano che attivare un centralino automatico significhi cambiare numero sui furgoni, su Google Maps e sui biglietti da visita. Non è così."
          },
          {
            "type": "p",
            "text": "Il funzionamento standard su linea mobile italiana (TIM, Vodafone, WindTre, Iliad, Fastweb) o linea fissa VoIP si basa sulla deviazione condizionata su mancata risposta (*61*) o su occupato (*67*). La procedura completa è nella guida [Deviazione chiamate *61*](/guide/deviazione-chiamate-61-segreteria-ai):"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Il cliente chiama il tuo numero di sempre.",
              "Il telefono squilla normalmente da te per 15–20 secondi (circa 4–5 squilli).",
              "Se sei sotto un lavandino, su una scala o già in chiamata, la telefonata passa automaticamente al Centralino AI.",
              "L'assistente risponde in italiano naturale, dichiara subito di essere un assistente automatico (come richiesto dall'Art. 50 dell'AI Act europeo, in vigore dal 2 agosto 2026) e fa 3 domande mirate: qual è il problema, in che comune/via si trova il cliente e se c'è un'urgenza immediata.",
              "Appena la chiamata termina, ricevi su WhatsApp o email una scheda ordinata: nome, numero, indirizzo, sintesi del guasto e tag URGENTE oppure PREVENTIVO."
            ]
          },
          {
            "type": "p",
            "text": "Puoi testare dal vivo il dialogo e la scheda WhatsApp nel [Simulatore Centralino AI](/#simulatore)."
          }
        ]
      },
      {
        "heading": "2. Fai-da-te, SaaS o chiavi in mano: cosa cambia e da cosa dipende il preventivo",
        "blocks": [
          {
            "type": "p",
            "text": "Non tutti i centralini AI costano uguale. Ecco le tre strade reali sul mercato italiano e cosa includono davvero:"
          },
          {
            "type": "table",
            "headers": [
              "Soluzione",
              "Come si paga",
              "Impegno iniziale",
              "Cosa devi fare tu",
              "Adatta a"
            ],
            "rows": [
              [
                "Fai-da-te (API vocali + automazioni)",
                "Consumo di minuti e API, a carico tuo",
                "Tempo tecnico a tuo carico",
                "Configuri prompt, telefonia SIP, GDPR e manutenzione",
                "Solo chi ha competenze tecniche interne"
              ],
              [
                "Piattaforma SaaS self-service",
                "Abbonamento alla piattaforma",
                "Configurazione a tuo carico",
                "Scrivi gli script, aggiorni orari e risolvi problemi da solo",
                "Micro-attività che hanno tempo di gestire il pannello"
              ],
              [
                "Servizio chiavi in mano con assistenza (es. Assistenza AI)",
                "Preventivo su misura, in base a volumi e integrazioni",
                "Setup personalizzato incluso nel preventivo",
                "Niente: call iniziale di 15 min, poi gestiamo e aggiorniamo noi",
                "Idraulici, elettricisti, officine e PMI che vogliono zero pensieri"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Attenzione ai costi nascosti delle soluzioni \"a consumo puro\": alcune piattaforme fatturano separatamente numero VoIP italiano, minuti di trascrizione, sintesi vocale e invio WhatsApp Business. Chiedi sempre il costo totale stimato sui tuoi minuti medi mensili."
          },
          {
            "type": "p",
            "text": "Per un quadro più ampio, non solo per idraulici, abbiamo spiegato da cosa dipende il preventivo su misura e quando il servizio si ripaga in [quanto costa una segretaria AI](/soluzioni/quanto-costa-segretaria-ai)."
          }
        ]
      },
      {
        "heading": "3. Quando conviene (e quando NON conviene)",
        "blocks": [
          {
            "type": "p",
            "text": "Un centralino AI conviene quando il valore dei lavori recuperati supera il costo del servizio, definito con un preventivo su misura. Esempio per un termoidraulico:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Un intervento caldaia, una riparazione perdita o una sostituzione di caldaia vale molto più di una chiamata persa a vuoto.",
              "Chiamate perse in cantiere o pausa pranzo: anche solo 2 al giorno = circa 40 chiamate perse al mese.",
              "Se anche solo il 10% di chi non riceve risposta chiama il numero successivo su Google (in realtà per le emergenze idrauliche la percentuale supera il 60%), stai perdendo almeno 4–10 lavori al mese.",
              "Bastano pochi interventi recuperati per capire se il servizio si ripaga: lo calcoliamo insieme in una demo gratuita."
            ]
          },
          {
            "type": "p",
            "text": "Puoi inserire i tuoi numeri reali nel [Calcolatore Chiamate Perse & ROI](/#calcolatore-roi)."
          },
          {
            "type": "p",
            "text": "Quando NON ti conviene:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Ricevi meno di 3–4 chiamate al giorno e riesci sempre a rispondere tu o un socio.",
              "Hai già una segretaria in ufficio che copre tutte le linee, compresa pausa pranzo e fuori orario.",
              "Lavori esclusivamente su appalti fissi con 2–3 committenti e non cerchi nuovi clienti da Google o passaparola."
            ]
          }
        ]
      },
      {
        "heading": "4. Cosa chiedono davvero i clienti italiani al telefono (esempio idraulico)",
        "blocks": [
          {
            "type": "p",
            "text": "Il segreto perché il cliente non riattacchi non è la \"voce fantascientifica\", ma velocità e concretezza:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Caldaia in blocco: l'AI chiede marca (es. Vaillant, Baxi, Immergas), eventuale codice errore sul display (es. F28) e comune.",
              "Perdita d'acqua: chiede se l'acqua è già stata chiusa dal rubinetto centrale e l'indirizzo esatto, marcando la scheda URGENTE.",
              "Fuori zona: se il cliente chiama da un comune che non copri, l'AI glielo dice subito con cortesia, evitandoti una richiamata inutile a fine giornata."
            ]
          },
          {
            "type": "p",
            "text": "Approfondisci le pagine dedicate per settore: [Centralino AI per Idraulici](/settori/idraulici), [Centralino AI per Elettricisti](/settori/elettricisti) e [Centralino AI per Autofficine](/settori/officine), oppure scopri il servizio completo su [Centralino AI 24/7](/servizi/centralino-ai)."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Quanto costa un centralino AI per un idraulico o un artigiano?",
        "answer": "Ogni soluzione è progettata e quotata su misura (preventivo su misura): il costo dipende da canali, numero di chiamate e integrazioni (WhatsApp, Google Calendar). Dopo una demo gratuita di 15 minuti ricevi una proposta chiara. Le piattaforme self-service richiedono invece configurazione e manutenzione autonome."
      },
      {
        "question": "Devo cambiare numero di telefono o operatore per attivare il centralino AI?",
        "answer": "No. Si usa la deviazione condizionata (*61* su mancata risposta o *67* su occupato) sul tuo numero TIM, Vodafone, WindTre, Iliad o VoIP attuale. Il cliente continua a chiamare il numero che conosce già."
      },
      {
        "question": "È legale usare un centralino AI in Italia con l'AI Act e il GDPR?",
        "answer": "Sì, a patto di rispettare due regole: l'Articolo 50 dell'AI Act europeo (in vigore dal 2 agosto 2026), che richiede di informare chiaramente il chiamante che sta parlando con un'AI all'inizio della chiamata, e il GDPR per la raccolta minima e protetta dei dati."
      },
      {
        "question": "Se il cliente chiede un prezzo esatto al telefono, l'AI lo inventa?",
        "answer": "No. L'assistente comunica solo le informazioni che hai approvato tu (ad esempio il diritto di chiamata o i comuni coperti). Per preventivi tecnici raccoglie i dettagli e ti passa la scheda per richiamare il cliente."
      }
    ],
    "relatedPaths": [
      "/settori/idraulici",
      "/settori/elettricisti",
      "/settori/officine",
      "/servizi/centralino-ai",
      "/guide/deviazione-chiamate-61-segreteria-ai",
      "/#simulatore",
      "/#calcolatore-roi"
    ]
  },
  {
    "slug": "come-non-perdere-chiamate-cantiere-officina",
    "metaTitle": "Non perdere chiamate dei clienti: 4 soluzioni a confronto",
    "metaDescription": "Non perdere chiamate dei clienti in cantiere o officina: segreteria, SMS automatico, call center e centralino AI a confronto, a confronto.",
    "h1": "Come non perdere chiamate in cantiere o in officina: guida pratica per artigiani",
    "keyword": "non perdere chiamate in cantiere, gestire chiamate officina, chiamate perse artigiani, deviazione chiamata 61",
    "publishedAt": "2026-11-27",
    "updatedAt": "2026-12-10",
    "readingTime": "6 min",
    "inBreve": "Per non perdere chiamate mentre lavori in cantiere o in officina ci sono 4 soluzioni: segreteria classica, SMS automatico dopo la chiamata persa, segreteria umana in outsourcing o centralino AI con deviazione *61*. La segreteria classica perde più contatti perché molti riattaccano senza lasciare un messaggio. Per artigiani e officine funziona meglio la risposta immediata con riepilogo su WhatsApp.",
    "sections": [
      {
        "heading": "Come non perdere le chiamate dei clienti: da dove partire",
        "blocks": [
          {
            "type": "p",
            "text": "Per non perdere le chiamate dei clienti, inizia contandole per una settimana: quante restano senza risposta e quante erano lavori veri. Poi scegli tra segreteria classica, SMS automatico, una persona che risponde per te o un centralino AI sul tuo numero. Se lavori fuori sede o hai picchi stagionali, una risposta immediata evita che il cliente chiami il concorrente successivo."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Segna ogni chiamata persa per 7 giorni.",
              "Richiama chi ha lasciato il numero e annota se era un lavoro.",
              "Scegli la soluzione in base a quante chiamate perdi e a quanto vale un lavoro (il [calcolatore ROI](/#calcolatore-roi) è in home)."
            ]
          }
        ]
      },
      {
        "heading": "1. Il costo nascosto delle chiamate perse mentre lavori",
        "blocks": [
          {
            "type": "p",
            "text": "Quando un cliente cerca un idraulico, un elettricista o un'officina su Google Maps, apre i primi 3 risultati in ordine di vicinanza e recensioni. Se il primo numero squilla a vuoto:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Per un guasto urgente (caldaia spenta, salvavita che scatta, auto ferma), il cliente non aspetta 2 ore: richiama il secondo numero della lista dopo 30 secondi.",
              "Per una richiesta di tagliando, revisione o preventivo, una parte dei clienti lascia perdere o scrive a un concorrente che risponde prima.",
              "A fine giornata ti ritrovi 8–12 chiamate senza risposta con solo un numero sconosciuto: non sai chi era un'urgenza, chi voleva solo sapere l'orario e chi era telemarketing."
            ]
          },
          {
            "type": "p",
            "text": "Calcola in 30 secondi quanto vale questo buco per la tua attività con il [Calcolatore Chiamate Perse](/#calcolatore-roi)."
          }
        ]
      },
      {
        "heading": "2. Confronto tra le 4 soluzioni reali per artigiani e officine",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Soluzione",
              "Il cliente ottiene risposta subito?",
              "Raccoglie i dati del lavoro (targa/guasto/zona)?",
              "Filtra lo spam?",
              "Come si paga"
            ],
            "rows": [
              [
                "Segreteria telefonica classica",
                "No (messaggio registrato)",
                "Quasi mai (la maggior parte riattacca)",
                "No",
                "Già nel tuo contratto telefonico"
              ],
              [
                "SMS automatico \"ti richiamo dopo\"",
                "Parziale (solo testo)",
                "No, devi comunque richiamare alla cieca",
                "No",
                "Dipende dall'operatore o dall'app"
              ],
              [
                "Segretaria part-time / Call center esterno",
                "Solo in fascia oraria",
                "Sì, ma spesso poco tecnica",
                "Sì",
                "A pacchetto o a chiamata, secondo il fornitore"
              ],
              [
                "Centralino AI + WhatsApp (*61*)",
                "Sì, 24/7 in 2 squilli dopo il mancato ascolto",
                "Sì (targa, indirizzo, codice errore, urgenza)",
                "Sì",
                "Preventivo su misura"
              ]
            ]
          }
        ]
      },
      {
        "heading": "3. Il trucco tecnico che quasi nessuno usa bene: i codici *61* e *67*",
        "blocks": [
          {
            "type": "p",
            "text": "Non serve un centralino fisico in ufficio. Su quasi tutti gli operatori mobili italiani puoi attivare in 10 secondi due deviazioni intelligenti:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Deviazione su mancata risposta (*61*NUMERO**20#): il tuo telefono squilla per 20 secondi (circa 4–5 squilli). Se sei libero, rispondi tu come sempre. Se non puoi, la chiamata passa automaticamente al backup.",
              "Deviazione su occupato (*67*NUMERO#): se sei già al telefono con un fornitore o un cliente, la seconda chiamata non trova occupato ma viene presa in carico subito.",
              "Disattivazione istantanea (##61# e ##67#): in qualsiasi momento puoi spegnerla dal tastierino del telefono."
            ]
          },
          {
            "type": "p",
            "text": "(Nota: la sintassi esatta del tempo di squillo può variare leggermente tra TIM, Vodafone, WindTre e Iliad; con il servizio chiavi in mano la verifichiamo insieme a te in fase di attivazione.) La guida completa ai codici, anche su iPhone e Android, è in [Deviazione chiamate *61*](/guide/deviazione-chiamate-61-segreteria-ai)."
          }
        ]
      },
      {
        "heading": "4. Due flussi pratici pronti da copiare",
        "blocks": [
          {
            "type": "p",
            "text": "Flusso A — Officina meccanica / carrozzeria (tagliandi e revisioni):"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Sei sotto il ponte e non rispondi dopo 4 squilli.",
              "Il [Centralino AI per Autofficine](/settori/officine) risponde, chiede targa o modello auto, tipo di intervento (tagliando, revisione, spia accesa, gomme) e fascia preferita.",
              "Ti arriva su WhatsApp la scheda pronta. In pausa pranzo confermi lo slot con un clic, oppure il sistema invia già una conferma via [Automazione WhatsApp AI](/servizi/automazione-whatsapp-ai)."
            ]
          },
          {
            "type": "p",
            "text": "Flusso B — Elettricista o idraulico in cantiere:"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Hai le mani sporche o sei su un quadro elettrico.",
              "Il [Centralino AI per Elettricisti](/settori/elettricisti) o [Idraulici](/settori/idraulici) filtra lo spam telefonico, esclude chi è fuori provincia e raccoglie indirizzo + gravità del guasto.",
              "Appena scendi dalla scala vedi su WhatsApp solo le chiamate vere, già ordinate per priorità."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Perché la segreteria telefonica tradizionale non funziona più per gli artigiani?",
        "answer": "La grande maggioranza di chi chiama un artigiano o un'officina non lascia messaggi in segreteria perché teme di non essere richiamato in tempo. Passa subito al contatto successivo trovato su Google."
      },
      {
        "question": "Cos'è il codice *61* e funziona con il mio cellulare?",
        "answer": "*61* è il codice GSM standard per deviare una chiamata solo quando non rispondi entro un certo numero di secondi (es. 15–20 secondi). Funziona sui principali operatori italiani (TIM, Vodafone, WindTre, Iliad) e ti permette di mantenere il tuo numero attuale."
      },
      {
        "question": "Come distinguo le chiamate urgenti dal telemarketing senza rispondere in cantiere?",
        "answer": "Un Centralino AI filtra automaticamente le chiamate commerciali e ti notifica su WhatsApp solo le richieste reali di clienti, indicando già se si tratta di un guasto urgente o di un preventivo programmabile."
      },
      {
        "question": "Posso rispondere io quando sono libero e usare l'AI solo quando sono occupato?",
        "answer": "Sì. Con la deviazione condizionata l'assistente entra in azione solo se non rispondi entro 4–5 squilli, se sei già in chiamata o negli orari serali e festivi che scegli tu."
      },
      {
        "question": "Come faccio a sapere quante chiamate dei clienti perdo?",
        "answer": "Controlla il registro chiamate del telefono per 7 giorni e segna quelle senza risposta; confrontale con i lavori effettivamente presi."
      },
      {
        "question": "Qual è la soluzione più semplice per non perdere chiamate?",
        "answer": "Dipende da quante ne perdi. Con poche chiamate basta la segreteria; con molte, o con urgenze, conviene una risposta immediata come un centralino AI con deviazione su mancata risposta."
      },
      {
        "question": "Devo cambiare numero per usare un centralino AI?",
        "answer": "No. Si attiva con la deviazione su mancata risposta sul numero che hai già; i codici per attivarla e disattivarla sono nella guida alla deviazione chiamate di questo sito."
      }
    ],
    "relatedPaths": [
      "/settori/idraulici",
      "/settori/officine",
      "/settori/elettricisti",
      "/servizi/centralino-ai",
      "/servizi/automazione-whatsapp-ai",
      "/guide/deviazione-chiamate-61-segreteria-ai",
      "/#calcolatore-roi"
    ]
  },
  {
    "slug": "preventivi-automatici-ai-pmi-artigiani",
    "metaTitle": "Preventivi automatici con AI per PMI e artigiani: flusso",
    "metaDescription": "Preventivi automatici con AI per PMI e artigiani: dalla richiesta su WhatsApp o email alla bozza PDF da approvare, con errori da evitare e tempi reali.",
    "h1": "Preventivi automatici con AI per PMI e artigiani: flusso reale e tempi di ritorno",
    "keyword": "preventivi automatici AI, automazione preventivi PMI, generare preventivi con AI artigiani, ridurre tempi preventivi",
    "publishedAt": "2026-11-27",
    "readingTime": "6 min",
    "inBreve": "Un sistema di preventivi automatici con AI per PMI e artigiani non \"inventa\" prezzi al posto tuo: raccoglie i dati del cliente da telefonate, email o messaggi WhatsApp, li incrocia con il tuo listino e i tuoi preventivi storici, e genera in pochi secondi una bozza pronta da approvare (PDF o gestionale). Il titolare mantiene sempre l'ok finale, riducendo da 30–45 minuti a 3–5 minuti il tempo per ogni preventivo e aumentando il tasso di chiusura.",
    "sections": [
      {
        "heading": "1. Il vero collo di bottiglia nelle PMI e nelle aziende artigiane italiane",
        "blocks": [
          {
            "type": "p",
            "text": "In molte PMI (impiantistica, serramenti, edilizia, manutenzioni B2B, officine, forniture) il problema non è trovare richieste, ma rispondere in tempo con un preventivo preciso:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Le richieste arrivano sparse tra chiamate, vocali WhatsApp, foto di targhette/impianti ed email.",
              "Il titolare o il tecnico prepara i preventivi la sera dopo cena o il sabato mattina, spesso 4–7 giorni dopo la richiesta.",
              "Nel frattempo il cliente ha già firmato con chi gli ha mandato il preventivo il giorno stesso."
            ]
          },
          {
            "type": "p",
            "text": "Secondo i dati 2026 dell'Osservatorio Artificial Intelligence del Politecnico di Milano, il 71% delle grandi imprese italiane usa già l'AI contro solo l'8% delle PMI — ma proprio sui processi ripetitivi d'ufficio (preventivi, lettura fatture passive, DDT) le PMI ottengono il ritorno più rapido."
          }
        ]
      },
      {
        "heading": "2. Il flusso reale in 5 passaggi (con controllo umano obbligatorio)",
        "blocks": [
          {
            "type": "p",
            "text": "Ecco come funziona un'automazione preventivi costruita bene su misura (senza rischi di errori di prezzo):"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Acquisizione strutturata: il cliente invia richiesta via [Centralino AI](/servizi/centralino-ai), [WhatsApp AI](/servizi/automazione-whatsapp-ai) o email. Se mancano dati essenziali (es. metri quadri, modello caldaia, comune, foto del quadro), l'assistente li chiede subito al cliente.",
              "Estrazione dati: l'AI legge testo, note vocali e allegati (es. computi brevi, foto targhetta) e compila una scheda pulita.",
              "Incrocio con il tuo listino reale: il sistema consulta esclusivamente il tuo listino materiali/manodopera (Excel, Google Sheets o gestionale) e le tue regole di margine e diritto di chiamata.",
              "Generazione della bozza: crea automaticamente la bozza di preventivo nel tuo formato (Google Docs, PDF aziendale o bozza su gestionale/Fatture in Cloud).",
              "Revisione e invio in 1 clic: ricevi una notifica, controlli le voci in 2–3 minuti, correggi eventuali sconti o note tecniche e invii."
            ]
          },
          {
            "type": "p",
            "text": "Regola d'oro anti-errori: nei lavori tecnici non si lascia mai l'AI inviare prezzi vincolanti senza revisione umana. L'AI fa il 90% del lavoro noioso (raccolta, calcolo voci, impaginazione); tu metti l'occhio tecnico e la firma."
          }
        ]
      },
      {
        "heading": "3. Prima e dopo: confronto tempi e tempi di ritorno (ROI)",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Voce",
              "Processo manuale tradizionale",
              "Con flusso AI (bozza + ok umano)"
            ],
            "rows": [
              [
                "Raccolta dati mancanti dal cliente",
                "2–3 telefonate o chat frammentate",
                "Automatica via WhatsApp / telefono"
              ],
              [
                "Tempo medio per preparare 1 preventivo",
                "30–45 minuti (spesso la sera)",
                "3–5 minuti di revisione"
              ],
              [
                "Tempo di invio al cliente",
                "2–7 giorni lavorativi",
                "Entro poche ore dalla richiesta"
              ],
              [
                "Tempo risparmiato (su 25 preventivi/mese)",
                "—",
                "12–16 ore/mese di lavoro d'ufficio"
              ],
              [
                "Impatto sul tasso di accettazione",
                "Più basso per ritardi di risposta",
                "Più alto grazie alla rapidità e chiarezza"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Tempi di ritorno indicativi: per una PMI o un'azienda artigiana che prepara almeno 15–25 preventivi al mese, tra ore tecniche liberate e 1–2 commesse vinte in più grazie alla risposta rapida, l'investimento in un flusso su misura si ripaga tipicamente in 2–4 mesi."
          },
          {
            "type": "p",
            "text": "Scopri come costruiamo questi flussi collegati ai programmi che usi già nella pagina [Sviluppo AI per PMI](/servizi/sviluppo-ai-pmi) e nella pagina dedicata alle [PMI Italiane](/settori/pmi)."
          }
        ]
      },
      {
        "heading": "4. Quando ha senso automatizzare i preventivi (e quando no)",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Ha senso se: hai un listino o una logica ricorrente (es. installazione caldaie/climatizzatori, serramenti, manutenzione programmata, tagliandi, impianti elettrici standard, forniture B2B) e perdi ore ogni settimana a copiare dati tra WhatsApp, Excel e PDF.",
              "Non ha senso se: ogni progetto è un'opera unica che richiede sopralluogo ingegneristico complesso e computo metrico interamente su misura (in quel caso l'AI serve meglio per qualificare il cliente prima del sopralluogo, non per calcolare il preventivo)."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "L'AI invia il preventivo al cliente da sola rischiando di sbagliare prezzo?",
        "answer": "No. Nei flussi ben progettati l'AI prepara la bozza usando solo il tuo listino e le tue regole, poi la invia a te per l'approvazione finale prima dell'invio al cliente."
      },
      {
        "question": "Devo cambiare il mio gestionale o i miei listini Excel?",
        "answer": "No. L'automazione si collega ai file che usi già (Excel, Google Sheets, PDF, gestionali compatibili) senza stravolgere il modo di lavorare dell'ufficio."
      },
      {
        "question": "Funziona anche se i clienti mandano vocali WhatsApp o foto?",
        "answer": "Sì. Il flusso può trascrivere automaticamente i messaggi vocali WhatsApp ed estrarre dati da foto di targhette o documenti allegati, organizzandoli nella scheda cliente."
      },
      {
        "question": "In quanto tempo si vede il ritorno dell'investimento?",
        "answer": "Per chi gestisce 15–25 preventivi al mese, il risparmio medio è di 12–16 ore al mese di lavoro amministrativo, oltre ai preventivi vinti rispondendo prima dei concorrenti: il ritorno tipico è tra 2 e 4 mesi."
      }
    ],
    "relatedPaths": [
      "/servizi/sviluppo-ai-pmi",
      "/servizi/automazione-whatsapp-ai",
      "/settori/pmi",
      "/settori/idraulici",
      "/settori/elettricisti",
      "/#calcolatore-roi"
    ]
  },
  {
    "slug": "segreteria-ai-vs-call-center-pmi",
    "metaTitle": "Segreteria AI vs call center esterno per PMI: confronto",
    "metaDescription": "Segreteria AI 24/7 e call center esterno per PMI a confronto: copertura serale, preventivo su misura, qualità tecnica e conversione lead.",
    "h1": "Segreteria AI vs call center esterno per PMI italiane: confronto costi e conversioni",
    "keyword": "segreteria AI vs call center, segretaria virtuale AI o call center, costi segretaria a distanza PMI, centralino AI PMI",
    "publishedAt": "2026-11-27",
    "readingTime": "6 min",
    "inBreve": "Una segreteria AI, quotata su misura, copre 24/7 anche sera e weekend, risponde senza attese anche a più chiamate simultanee e invia trascrizioni strutturate su WhatsApp o CRM. Un call center esterno o segretariato telefonico umano ha spesso limiti orari 9–18 lun–ven ed extra a chiamata, ma resta preferibile quando servono empatia complessa, trattative delicate o gestione di reclami critici che richiedono discrezionalità umana.",
    "sections": [
      {
        "heading": "1. Il confronto diretto punto per punto (dati mercato italiano 2026)",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Criterio",
              "Segreteria AI (chiavi in mano)",
              "Call center / Segretariato umano esterno",
              "Segretaria interna part-time"
            ],
            "rows": [
              [
                "Come si paga",
                "Preventivo su misura, in base a volumi e integrazioni",
                "Di solito a pacchetti di chiamate, con eventuali extra",
                "Costo del personale, comprese ferie e malattie"
              ],
              [
                "Orario di copertura",
                "24 ore su 24, 7 giorni su 7 (anche festivi)",
                "Tipicamente lun–ven 9:00–18:00 (24/7 costa molto di più)",
                "20 ore/settimana (escluse ferie/malattie)"
              ],
              [
                "Chiamate simultanee",
                "Illimitate (zero linea occupata)",
                "Dipende dalla coda operatori",
                "1 chiamata alla volta"
              ],
              [
                "Conoscenza tecnica del tuo business",
                "Addestrata sui tuoi servizi, zone, listini base e FAQ",
                "Script generico condiviso tra decine di aziende",
                "Alta (dopo mesi di formazione)"
              ],
              [
                "Qualità della scheda ricevuta",
                "Trascrizione + riepilogo strutturato su WhatsApp/CRM in 10 sec",
                "Email breve (spesso errori su cognomi, targhe o codici)",
                "Alta, gestisce anche back-office"
              ],
              [
                "Trasparenza normativa",
                "Obbligo avviso AI (AI Act Art. 50) + GDPR",
                "GDPR / nomina responsabile esterno",
                "Dipendente interno"
              ]
            ]
          }
        ]
      },
      {
        "heading": "2. Dove vince la Segreteria AI (e perché converte di più sulle urgenze)",
        "blocks": [
          {
            "type": "p",
            "text": "La segreteria AI supera nettamente il call center esterno in tre scenari tipici delle PMI e dei professionisti italiani:"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Picchi e fuori orario: un cliente che chiama alle 19:30 o il sabato mattina trova risposta immediata invece di un disco registrato. Se è un'urgenza o una prenotazione (tagliando, visita, sopralluogo), il lead viene bloccato subito invece di passare al concorrente.",
              "Precisione sui dati tecnici: i call center multi-cliente spesso sbagliano sigle, codici errore caldaia, targhe auto o nomi di vie. Una segreteria AI configurata sul tuo settore fa il controllo dei dati (es. ripete indirizzo o targa) e li scrive puliti su WhatsApp o direttamente nel gestionale.",
              "Zero tempi morti e zero \"attenda in linea\": risponde al primo squillo dopo la deviazione *61*, anche se chiamano 4 clienti contemporaneamente il lunedì mattina."
            ]
          },
          {
            "type": "p",
            "text": "Puoi ascoltare e provare la resa reale sul [Simulatore Centralino AI](/#simulatore)."
          }
        ]
      },
      {
        "heading": "3. Dove vince ancora il call center umano (o una segretaria interna)",
        "blocks": [
          {
            "type": "p",
            "text": "Essere onesti evita investimenti sbagliati. Scegli una persona fisica (interna o esterna dedicata) se:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Gestisci reclami molto tesi o situazioni sanitarie/legali ad alta emotività dove il chiamante pretende un confronto umano immediato.",
              "La telefonata serve a negoziare contratti o chiudere vendite consulenziali complesse direttamente al telefono.",
              "Hai bisogno di qualcuno che oltre al telefono gestisca accoglienza fisica in studio, pagamenti POS e archivio cartaceo."
            ]
          }
        ]
      },
      {
        "heading": "4. La soluzione ibrida che usano le PMI più organizzate",
        "blocks": [
          {
            "type": "p",
            "text": "Molti [studi professionali](/settori/studi-professionali), [officine](/settori/officine) e [PMI](/settori/pmi) non scelgono \"o uno o l'altro\": usano il Centralino AI come rete di sicurezza intelligente."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Durante l'orario di lavoro normale, la chiamata squilla prima in ufficio o sul cellulare del titolare.",
              "Se nessuno risponde entro 4–5 squilli (linea occupata, pausa pranzo, picco del lunedì, sera o weekend), subentra automaticamente la Segreteria AI.",
              "Il risultato: zero chiamate perse, zero costi fissi da call center 24/7 e il team umano si concentra solo sulle richiamate già qualificate."
            ]
          },
          {
            "type": "p",
            "text": "Calcola quanto stai perdendo oggi tra chiamate non risposte e fuori orario con il [Calcolatore ROI](/#calcolatore-roi), oppure guarda i dettagli tecnici su [Centralino AI 24/7](/servizi/centralino-ai) e nelle [FAQ](/faq)."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Come si confronta una segreteria AI con un call center esterno?",
        "answer": "Una segreteria AI copre anche notte e festivi e gestisce più chiamate insieme, mentre un segretariato umano esterno è spesso limitato agli orari d'ufficio. La segreteria AI è quotata su misura: il confronto economico si fa sul tuo volume reale di chiamate, in una demo gratuita di 15 minuti."
      },
      {
        "question": "I clienti italiani accettano di parlare con una segreteria AI invece di un operatore?",
        "answer": "Sì, quando l'assistente è rapido, trasparente (si presenta subito come AI secondo l'Art. 50 dell'AI Act) e utile: chi chiama un artigiano, un'officina o uno studio preferisce lasciare in 40 secondi indirizzo e problema con conferma immediata piuttosto che trovare occupato o la segreteria classica."
      },
      {
        "question": "Posso usare la segreteria AI insieme alla mia segretaria in ufficio?",
        "answer": "Sì, è uno degli usi più efficaci. L'AI interviene solo quando la segretaria è già al telefono, in pausa pranzo, in ferie o dopo l'orario di chiusura, eliminando le chiamate perse nei picchi."
      },
      {
        "question": "Il call center esterno è meglio per gestire clienti arrabbiati o trattative complesse?",
        "answer": "Sì. Per reclami complessi o negoziazioni delicate una persona fisica resta superiore. In quei casi la segreteria AI è configurata per riconoscere il tono o l'argomento, non insistere e segnalare subito la chiamata come prioritaria al titolare."
      }
    ],
    "relatedPaths": [
      "/servizi/centralino-ai",
      "/settori/studi-professionali",
      "/settori/pmi",
      "/settori/idraulici",
      "/settori/officine",
      "/#simulatore"
    ]

  },
  {
    "slug": "deviazione-chiamate-61-segreteria-ai",
    "metaTitle": "##61#: come disattivare la deviazione chiamate (*61*)",
    "metaDescription": "Come disattivare la deviazione ##61#, verificare *#61# e attivare *61* da iPhone e Android. Codici, secondi di squillo e quando serve una segreteria AI.",
    "h1": "Deviazione chiamate su mancata risposta (*61*): guida pratica",
    "keyword": "deviazione chiamate su mancata risposta",
    "publishedAt": "2026-12-07",
    "updatedAt": "2026-12-10",
    "readingTime": "5 min",
    "inBreve": "La deviazione su mancata risposta inoltra a un altro numero le chiamate a cui non rispondi entro alcuni secondi. Si attiva digitando **61*numero# e il tasto di chiamata, si verifica con *#61# e si disattiva con ##61#. È il modo più semplice per far rispondere una segreteria AI senza cambiare numero.",
    "sections": [
      {
        "heading": "I codici da conoscere",
        "blocks": [
          {
            "type": "p",
            "text": "Sono codici standard delle reti mobili e funzionano su quasi tutti gli operatori italiani. Si digitano nella tastiera del telefono e si premono come una chiamata."
          },
          {
            "type": "table",
            "headers": ["Cosa vuoi fare", "Codice"],
            "rows": [
              ["Attivare la deviazione su mancata risposta", "**61*NUMERO#"],
              ["Attivarla dopo un tempo preciso (5–30 secondi)", "**61*NUMERO**20# (esempio: 20 secondi)"],
              ["Verificare se è attiva", "*#61#"],
              ["Disattivarla", "##61#"],
              ["Deviare quando sei occupato", "**67*NUMERO#"],
              ["Deviare quando sei irraggiungibile", "**62*NUMERO#"],
              ["Disattivare tutte le deviazioni", "##002#"]
            ]
          },
          {
            "type": "p",
            "text": "Alcuni operatori (per esempio Fastweb mobile) indicano la forma con una sola stella: *61*NUMERO#. Entrambe le forme sono previste dallo standard delle reti mobili."
          },
          {
            "type": "p",
            "text": "Sulle linee fisse e su alcuni centralini i codici possono essere diversi: verifica con il tuo operatore. Chiedi anche se le chiamate deviate sono incluse nel tuo piano."
          }
        ]
      },
      {
        "heading": "Da iPhone e Android",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              "iPhone: in Impostazioni → Telefono → Inoltro chiamate trovi solo l'inoltro di tutte le chiamate. Per la deviazione su mancata risposta usa il codice **61*.",
              "Android: app Telefono → Impostazioni → Chiamate (o Servizi supplementari) → Inoltro chiamate → \"Se non rispondi\". Il percorso cambia in base al produttore."
            ]
          }
        ]
      },
      {
        "heading": "Quanti secondi impostare",
        "blocks": [
          {
            "type": "p",
            "text": "Con 15–20 secondi il telefono squilla 3–4 volte prima della deviazione: hai il tempo di rispondere se puoi, e il cliente non riattacca prima. Se lavori spesso con i guanti o sul furgone, meglio 20–25 secondi."
          }
        ]
      },
      {
        "heading": "A cosa deviare: segreteria dell'operatore o segreteria AI",
        "blocks": [
          {
            "type": "p",
            "text": "La segreteria dell'operatore registra un messaggio che molti non lasciano. Una [segreteria telefonica AI](https://www.assistenza-ai.it/soluzioni/segreteria-telefonica-ai) invece parla con il cliente, chiede cosa gli serve e ti manda una scheda scritta su WhatsApp. Il codice è lo stesso: cambia solo il numero a cui devi."
          },
          {
            "type": "p",
            "text": "È così che funziona il nostro [Centralino AI](https://www.assistenza-ai.it/servizi/centralino-ai): attivi **61* verso il numero dell'assistente e il tuo numero resta quello che i clienti conoscono. Ascolta un esempio nel [simulatore](https://www.assistenza-ai.it/#simulatore)."
          }
        ]
      },
      {
        "heading": "Errori comuni",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Attivare la deviazione incondizionata (**21*) invece di quella su mancata risposta: il telefono non squilla più.",
              "Dimenticare la deviazione attiva su un numero vecchio: verifica con *#61#.",
              "Impostare pochi secondi: il cliente finisce in segreteria anche quando potevi rispondere."
            ]
          }
        ]
      },
      {
        "heading": "Quando NON ti serve",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Rispondi sempre, o hai qualcuno in ufficio che lo fa per te.",
              "Usi un centralino aziendale VoIP: le regole di inoltro si impostano dal pannello del centralino, non con i codici."
            ]
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Come si attiva la deviazione su mancata risposta?",
        "answer": "Digita **61* seguito dal numero di destinazione e da #, poi premi il tasto di chiamata. Per scegliere dopo quanti secondi deviare usa **61*NUMERO**20# (da 5 a 30 secondi)."
      },
      {
        "question": "Come disattivo la deviazione *61*?",
        "answer": "Digita ##61# e premi il tasto di chiamata. Per controllare lo stato usa *#61#; per disattivare tutte le deviazioni ##002#."
      },
      {
        "question": "La deviazione delle chiamate costa?",
        "answer": "Dipende dal piano del tuo operatore: alcune offerte la includono, altre addebitano la chiamata deviata. Verifica con il tuo operatore."
      },
      {
        "question": "Posso usare la deviazione per una segreteria AI?",
        "answer": "Sì: basta deviare le chiamate non risposte al numero dell'assistente AI. Il tuo numero non cambia e puoi disattivarla quando vuoi con ##61#."
      },
      {
        "question": "Deviazione chiamate «Voce: inoltro non effettuato»: cosa significa?",
        "answer": "Su Android, nelle impostazioni di deviazione chiamate, la voce «Voce: inoltro non effettuato» indica che per le chiamate vocali non è impostata una deviazione: non è un errore. Se invece volevi attivarla, verifica lo stato con *#61# e riattivala con **61*NUMERO#. Su iPhone e su altri telefoni la dicitura può essere diversa. «Voce» indica il tipo di servizio (le chiamate vocali, distinte da dati o fax). Se sotto compare un numero, la deviazione è attiva verso quel numero; se compare «dopo N secondi», è indicato il tempo di squillo prima della deviazione. I codici completi sono nella tabella «I codici da conoscere»."
      },
      {
        "question": "«Voce: inoltro non effettuato» vuol dire che c'è un guasto?",
        "answer": "No. Vuol dire che per le chiamate vocali non è impostato alcun inoltro. Se volevi attivarlo, usa **61*NUMERO# per la mancata risposta."
      },
      {
        "question": "Perché vedo messaggi diversi da un telefono all'altro?",
        "answer": "Ogni produttore traduce e mostra gli stati a modo suo; il significato resta lo stesso."
      }
    ],
    "relatedPaths": [
      "/servizi/centralino-ai",
      "/soluzioni/segreteria-telefonica-ai",
      "/guide/centralino-ai-idraulici-artigiani",
      "/guide/come-non-perdere-chiamate-cantiere-officina",
      "/faq",
      "/#simulatore"
    ]
  },
  {
    "slug": "messaggio-segreteria-telefonica-professionale",
    "metaTitle": "Messaggio segreteria telefonica professionale: 12 esempi",
    "metaDescription": "12 messaggi di segreteria telefonica professionale pronti da copiare per artigiani, officine e studi, più quando conviene passare a una segreteria AI.",
    "h1": "Messaggio di segreteria telefonica professionale: 12 esempi pronti da copiare",
    "keyword": "messaggio segreteria telefonica professionale",
    "publishedAt": "2026-12-10",
    "readingTime": "6 min",
    "inBreve": "Un messaggio di segreteria telefonica professionale dice chi sei, quando sei raggiungibile e cosa lasciare: nome, motivo e numero, e quando richiamerai. Qui trovi 12 esempi pronti da copiare per artigiani, officine e studi, più le regole per tenerli brevi e quando conviene far rispondere una segreteria AI.",
    "sections": [
      {
        "heading": "Regole in 5 punti",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Durata: tieni il messaggio breve, sotto i 20 secondi.",
              "Orari: di' quando sei raggiungibile, se il messaggio vale anche fuori orario o per le ferie.",
              "Richiamo: spiega cosa lasciare (nome, motivo e numero) e quando richiamerai.",
              "Nessun dato personale: non chiedere dati sensibili; bastano quelli per richiamare.",
              "Tono: presentati con il nome dell'attività e un tono professionale e chiaro."
            ]
          }
        ]
      },
      {
        "heading": "12 esempi pronti da copiare",
        "blocks": [
          {
            "type": "p",
            "text": "Sostituisci [nome attività], [data] e [giorni e orari] con i tuoi dati."
          },
          {
            "type": "table",
            "headers": [
              "Per chi",
              "Messaggio"
            ],
            "rows": [
              [
                "Idraulico",
                "Buongiorno, avete chiamato [nome attività], idraulico. In questo momento sono su un intervento e non posso rispondere. Lasciate nome, numero, comune e il tipo di guasto: vi richiamo appena possibile."
              ],
              [
                "Elettricista",
                "Buongiorno, sono [nome attività], elettricista. Al momento non posso rispondere. Lasciate nome, numero e di cosa avete bisogno: un guasto, un impianto nuovo o un preventivo. Vi richiamo appena possibile."
              ],
              [
                "Officina",
                "Buongiorno, avete chiamato l'officina [nome]. Siamo al lavoro sulle auto e non possiamo rispondere. Lasciate nome, numero, targa e il motivo della chiamata: vi richiamo appena possibile."
              ],
              [
                "Gommista",
                "Buongiorno, avete chiamato [nome attività], gommista. Siamo occupati in officina. Lasciate nome, numero, misura delle gomme se la conoscete e quando volete passare: vi richiamo appena possibile."
              ],
              [
                "Caldaista",
                "Buongiorno, avete chiamato [nome attività], assistenza caldaie. In questo momento non posso rispondere. Lasciate nome, numero, comune e marca della caldaia: vi richiamo appena possibile. Per fughe di gas chiamate il numero di pronto intervento del vostro fornitore."
              ],
              [
                "Impresa edile",
                "Buongiorno, avete chiamato [nome impresa]. Siamo in cantiere e non possiamo rispondere. Lasciate nome, numero, comune e il tipo di lavoro che vi serve: vi richiamo appena possibile."
              ],
              [
                "Studio medico",
                "Buongiorno, avete chiamato lo studio medico [nome]. In questo momento non possiamo rispondere. Lasciate nome, numero e motivo della chiamata: vi richiameremo appena possibile."
              ],
              [
                "Studio dentistico",
                "Buongiorno, avete chiamato lo studio dentistico [nome]. In questo momento siamo con un paziente. Lasciate nome, numero e se si tratta di una prima visita, un controllo o uno spostamento: vi richiameremo appena possibile."
              ],
              [
                "Commercialista",
                "Buongiorno, avete chiamato lo studio [nome]. In questo momento non possiamo rispondere. Lasciate nome, numero e l'argomento della richiesta: vi richiameremo appena possibile."
              ],
              [
                "Ufficio chiuso / ferie",
                "Buongiorno, [nome attività] è chiuso per ferie fino al [data]. Lasciate nome e numero: vi richiameremo al rientro."
              ],
              [
                "Fuori orario",
                "Buongiorno, [nome attività] è chiuso. Siamo aperti [giorni e orari]. Lasciate nome, numero e motivo della chiamata: vi richiameremo alla riapertura."
              ],
              [
                "Urgenze",
                "Buongiorno, avete chiamato [nome attività]. Al momento non posso rispondere. Se si tratta di un'urgenza, lasciate nome, numero e comune e ditelo chiaramente nel messaggio: vi richiamo con priorità."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Messaggio di segreteria telefonica per uno studio medico: esempi pronti",
        "blocks": [
          {
            "type": "p",
            "text": "Un messaggio di segreteria telefonica per uno studio medico deve dire nome dello studio, orari, cosa fare se la richiesta è urgente e quando il paziente verrà richiamato. Evita di chiedere dettagli clinici in segreteria. Se molti pazienti riattaccano senza lasciare messaggi, una segreteria AI può rispondere e raccogliere solo i dati per fissare l'appuntamento."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Orario di apertura: «Buongiorno, avete chiamato lo studio medico [nome]. In questo momento non possiamo rispondere. Lasciate nome, numero e motivo della chiamata: vi richiameremo appena possibile.»",
              "Fuori orario: «Buongiorno, lo studio medico [nome] è chiuso. Siamo aperti [giorni e orari]. Lasciate nome e numero: vi richiameremo alla riapertura. Per le urgenze rivolgetevi al servizio di continuità assistenziale o, in caso di emergenza, al 112.»",
              "Chiusura per ferie: «Buongiorno, lo studio medico [nome] è chiuso per ferie fino al [data]. Lasciate nome e numero: vi richiameremo al rientro.»"
            ]
          },
          {
            "type": "p",
            "text": "Per la segreteria degli studi medici e dentistici: [Segreteria AI per studi medici e dentistici](/settori/studi-medici-dentistici)."
          }
        ]
      },
      {
        "heading": "Quando un messaggio non basta",
        "blocks": [
          {
            "type": "p",
            "text": "Un messaggio registrato non raccoglie dati se il cliente riattacca senza parlare. Una segreteria AI risponde alla chiamata quando non puoi farlo, chiede il motivo e ti invia un riepilogo su WhatsApp o email, sul tuo numero attuale. Come funziona: [Segreteria telefonica AI](/soluzioni/segreteria-telefonica-ai)."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Cosa deve dire un buon messaggio di segreteria?",
        "answer": "Nome dell'attività, orari, cosa fare (lasciare nome, motivo e numero) e quando verrà richiamato. Brevi, sotto i 20 secondi."
      },
      {
        "question": "Meglio un messaggio registrato o una segreteria AI?",
        "answer": "Il messaggio registrato non raccoglie dati: molti clienti riattaccano. Una segreteria AI risponde e raccoglie il motivo: vedi la pagina «Segreteria telefonica AI» su assistenza-ai.it/soluzioni/segreteria-telefonica-ai."
      },
      {
        "question": "Posso usare gli esempi così come sono?",
        "answer": "Sì, adattando nome dell'attività e orari. Gli esempi non contengono dati personali."
      },
      {
        "question": "Come lo imposto sul telefono?",
        "answer": "Dipende da operatore e telefono; la deviazione su mancata risposta è spiegata nella guida alla deviazione chiamate di questo sito."
      },
      {
        "question": "Cosa deve dire la segreteria di uno studio medico?",
        "answer": "Nome dello studio, orari, come lasciare nome e numero e quando aspettarsi la richiamata. Meglio non chiedere sintomi o dettagli clinici: bastano i dati per richiamare."
      },
      {
        "question": "Cosa dire ai pazienti per le urgenze?",
        "answer": "Indicare il servizio di continuità assistenziale (guardia medica) e, per le emergenze, il 112. Non promettere un richiamo immediato se lo studio è chiuso."
      }
    ],
    "relatedPaths": [
      "/soluzioni/segreteria-telefonica-ai",
      "/guide/deviazione-chiamate-61-segreteria-ai",
      "/guide/come-non-perdere-chiamate-cantiere-officina",
      "/settori/studi-medici-dentistici"
    ],
    "defaultSector": "Artigiano",
    "defaultNeed": "Centralino AI"
  },
  {
    "slug": "come-scegliere-segreteria-ai",
    "metaTitle": "Come scegliere una segreteria AI: 8 domande da fare",
    "metaDescription": "8 domande da fare a qualsiasi fornitore di segreteria AI: numero attuale, urgenze, GDPR e AI Act, riepilogo su WhatsApp, costi e come si disdice.",
    "h1": "Come scegliere una segreteria AI: 8 domande da fare prima di firmare",
    "keyword": "come scegliere una segreteria AI",
    "publishedAt": "2026-12-11",
    "updatedAt": "2026-12-11",
    "readingTime": "5 min",
    "inBreve": "Per scegliere una segreteria AI fai queste 8 domande a qualsiasi fornitore: se resta il numero attuale, come gestisce le urgenze, dove finiscono i dati, se dichiara di essere un'AI, che riepilogo ricevi, quanto costa, come si disdice e chi fa assistenza. Sotto trovi cosa aspettarti e quando diffidare.",
    "sections": [
      {
        "heading": "Le 8 domande da fare al fornitore",
        "blocks": [
          {
            "type": "p",
            "text": "Valgono con qualsiasi fornitore, anche con noi. Per ogni domanda trovi cosa aspettarti e quando è meglio diffidare."
          },
          {
            "type": "table",
            "headers": [
              "Domanda",
              "Cosa aspettarti",
              "Quando diffidare"
            ],
            "rows": [
              [
                "1. Il mio numero resta lo stesso?",
                "Sì: si attiva con la deviazione su mancata risposta, senza cambiare numero né installare apparecchi.",
                "Ti chiede di cambiare numero o di spostarlo su un'altra linea senza spiegare perché."
              ],
              [
                "2. Come gestisce le urgenze?",
                "Riconosce le urgenze con regole che decidi tu e te le segnala subito.",
                "Tratta tutte le chiamate allo stesso modo."
              ],
              [
                "3. Dove finiscono i dati (GDPR)?",
                "Informativa chiara, solo i dati necessari, nessun uso dei dati dei tuoi clienti per addestrare modelli, e indicazione di dove sono conservati.",
                "Risposte vaghe o nessun documento scritto."
              ],
              [
                "4. Dichiara di essere un'AI?",
                "Sì: all'inizio della chiamata si presenta come assistente virtuale (AI Act, Art. 50).",
                "Finge di essere una persona."
              ],
              [
                "5. Che riepilogo ricevo?",
                "Una scheda con nome, numero, motivo e urgenza, su WhatsApp o email.",
                "Ricevi solo una registrazione o una trascrizione grezza da rileggere."
              ],
              [
                "6. Quanto costa davvero?",
                "Cosa include il servizio e quali costi extra esistono, per iscritto. Ogni soluzione chiavi in mano è quotata su misura: il preventivo deve dire cosa comprende.",
                "Costi non scritti o che cambiano senza spiegazione."
              ],
              [
                "7. Come si disdice?",
                "Preavviso e condizioni chiari, e cosa succede al tuo numero: con la deviazione basta disattivarla.",
                "Vincoli lunghi o procedure di disdetta poco chiare."
              ],
              [
                "8. Chi fa assistenza?",
                "Chi modifica orari, risposte e ferie, e in quanto tempo, in italiano.",
                "Solo documentazione o ticket, senza tempi di risposta."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Self-service o chiavi in mano",
        "blocks": [
          {
            "type": "p",
            "text": "Cambia chi configura e mantiene la segreteria nel tempo."
          },
          {
            "type": "table",
            "headers": [
              "Aspetto",
              "Self-service",
              "Chiavi in mano"
            ],
            "rows": [
              [
                "Chi configura",
                "Tu, con i tuoi tempi",
                "Il fornitore, sul tuo caso"
              ],
              [
                "Chi aggiorna orari e risposte",
                "Tu",
                "Il fornitore, su tua richiesta"
              ],
              [
                "Quando conviene",
                "Hai tempo e voglia di configurarla",
                "Vuoi averla pronta e mantenuta da altri"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Quando un'altra soluzione è meglio della nostra",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Rispondi sempre o hai qualcuno in ufficio che lo fa: non ti serve una segreteria AI.",
              "Fai trattative lunghe o gestisci rapporti delicati al telefono: una persona resta più adatta; vedi il confronto con il [call center esterno](/guide/segreteria-ai-vs-call-center-pmi).",
              "Hai solo bisogno di smistare le chiamate tra più interni: basta un centralino virtuale; vedi [centralino virtuale o centralino AI](/soluzioni/centralino-virtuale-o-centralino-ai)."
            ]
          },
          {
            "type": "p",
            "text": "Per i costi indicativi: [quanto costa una segretaria AI](/soluzioni/quanto-costa-segretaria-ai). Per capire come funziona sul tuo numero: [segreteria telefonica AI](/soluzioni/segreteria-telefonica-ai)."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Quali domande fare a un fornitore di segreteria AI?",
        "answer": "Se resta il numero attuale, come gestisce le urgenze, dove finiscono i dati (GDPR), se dichiara di essere un'AI (AI Act Art. 50), che riepilogo ricevi, quanto costa, come si disdice, chi fa assistenza."
      },
      {
        "question": "Meglio un'app self-service o un servizio chiavi in mano?",
        "answer": "Il self-service costa meno se hai tempo per configurarlo; il chiavi in mano è per chi vuole che la configurazione sia fatta e mantenuta da altri."
      },
      {
        "question": "Quanto costa una segreteria AI?",
        "answer": "Ogni soluzione è quotata su misura, in base a canali, volume di chiamate, integrazioni e flussi. Come si costruisce il preventivo è spiegato nella pagina «Quanto costa una segretaria AI» di questo sito."
      },
      {
        "question": "Posso provarla prima?",
        "answer": "Sì: il simulatore sulla home e la demo gratuita di 15 minuti."
      }
    ],
    "relatedPaths": [
      "/soluzioni/segreteria-telefonica-ai",
      "/soluzioni/quanto-costa-segretaria-ai",
      "/guide/segreteria-ai-vs-call-center-pmi",
      "/soluzioni/centralino-virtuale-o-centralino-ai",
      "/#simulatore"
    ],
    "defaultSector": "PMI",
    "defaultNeed": "Centralino AI"
  },
  {
    "slug": "messaggio-fuori-orario-whatsapp-business",
    "metaTitle": "Messaggio fuori orario WhatsApp Business: esempi pronti",
    "metaDescription": "Messaggio fuori orario WhatsApp Business: esempi da copiare, come impostarlo e quando non basta più un messaggio automatico fisso. Guida passo passo.",
    "h1": "Messaggio fuori orario su WhatsApp Business: esempi da copiare e come impostarlo",
    "keyword": "messaggio fuori orario whatsapp business",
    "publishedAt": "2026-12-11",
    "updatedAt": "2026-12-11",
    "readingTime": "5 min",
    "inBreve": "Un messaggio fuori orario su WhatsApp Business dice quando sei chiuso, quando risponderai e cosa può fare il cliente nel frattempo. Qui trovi 5 esempi da copiare per officina, idraulico, studio, negozio e urgenze, come impostarlo nell'app e quando un messaggio fisso non basta più a raccogliere le richieste.",
    "sections": [
      {
        "heading": "5 esempi da copiare",
        "blocks": [
          {
            "type": "p",
            "text": "Sostituisci [nome], [giorno], [ora] e [giorni e orari] con i tuoi dati."
          },
          {
            "type": "table",
            "headers": [
              "Per chi",
              "Messaggio"
            ],
            "rows": [
              [
                "Officina",
                "Ciao, l'officina [nome] è chiusa. Riapriamo [giorno] alle [ora]. Scrivi targa, tipo di intervento e quando puoi portare l'auto: ti rispondiamo alla riapertura."
              ],
              [
                "Idraulico",
                "Ciao, sono [nome attività]. Al momento non posso rispondere. Scrivi il comune e il problema, con una foto se puoi: ti rispondo appena possibile."
              ],
              [
                "Studio",
                "Buongiorno, lo studio [nome] è chiuso. Siamo aperti [giorni e orari]. Lasciate nome e motivo del messaggio: vi risponderemo alla riapertura."
              ],
              [
                "Negozio",
                "Ciao, grazie per averci scritto. Il negozio [nome] è chiuso e riapre [giorno] alle [ora]. Scrivici cosa cerchi: ti rispondiamo appena apriamo."
              ],
              [
                "Urgenza",
                "Ciao, siamo fuori orario. Se è un'urgenza scrivi «URGENTE», il comune e il problema: ti ricontattiamo con priorità appena possibile."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Come impostarlo, passo passo",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Apri WhatsApp Business e vai nelle impostazioni dell'attività, voce «Strumenti per l'azienda».",
              "Scegli «Messaggio di assenza» e attiva l'invio.",
              "Scrivi il testo: quando riapri, cosa può fare il cliente nel frattempo.",
              "Imposta quando inviarlo: sempre, in un periodo scelto da te o fuori dall'orario di lavoro. Per quest'ultima opzione inserisci prima gli orari nel profilo dell'attività.",
              "Scegli i destinatari e salva."
            ]
          },
          {
            "type": "p",
            "text": "Il nome e la posizione delle voci possono cambiare con la versione e la lingua dell'app: se non trovi «Messaggio di assenza», cerca la parola «assenza» tra le impostazioni. Il messaggio risponde solo alle chat, non alle chiamate."
          }
        ]
      },
      {
        "heading": "Quando un messaggio fisso non basta",
        "blocks": [
          {
            "type": "p",
            "text": "Un messaggio fisso dice al cliente che sei chiuso, ma non raccoglie le informazioni che ti servono. Se per rispondere hai bisogno di zona, urgenza e foto, o di fissare un appuntamento, serve un assistente che continui la conversazione: [automazione WhatsApp AI](/servizi/automazione-whatsapp-ai)."
          },
          {
            "type": "p",
            "text": "Per le chiamate fuori orario, invece, serve una segreteria o un centralino AI: [Centralino AI](/servizi/centralino-ai)."
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Come si imposta il messaggio di assenza su WhatsApp Business?",
        "answer": "Dalle impostazioni, in «Strumenti per l'azienda», scegli «Messaggio di assenza», attiva l'invio, scrivi il testo e imposta quando inviarlo. Il nome delle voci può cambiare con la versione dell'app."
      },
      {
        "question": "Il messaggio fuori orario funziona anche con i clienti che chiamano?",
        "answer": "No, risponde solo alle chat. Per le chiamate serve una segreteria o un centralino AI."
      },
      {
        "question": "Quando non basta un messaggio fisso?",
        "answer": "Quando servono dati (zona, urgenza, foto) o la prenotazione di un appuntamento: lì entra l'automazione WhatsApp AI."
      },
      {
        "question": "Posso avere WhatsApp Business sul numero fisso?",
        "answer": "Dipende dal numero e da come è gestito: in demo verifichiamo il tuo caso."
      }
    ],
    "relatedPaths": [
      "/servizi/automazione-whatsapp-ai",
      "/servizi/centralino-ai",
      "/soluzioni/risponditore-automatico-whatsapp-officina",
      "/guide/come-non-perdere-chiamate-cantiere-officina",
      "/#simulatore"
    ],
    "defaultSector": "PMI",
    "defaultNeed": "WhatsApp AI"
  }
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getArticleJsonLd(guide: GuideItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.metaDescription,
    inLanguage: "it-IT",
    image: [`${SITE_URL}/og-image.png`],
    datePublished: toIsoRome(guide.publishedAt),
    dateModified: toIsoRome(guide.updatedAt ?? guide.publishedAt),
    mainEntityOfPage: `${SITE_URL}/guide/${guide.slug}`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/app-icon.svg`,
      },
    },
  };
}
