"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getAttributionFields, trackEvent } from "@/lib/analytics";
import { LEAD_NEEDS, LEAD_SECTORS, QUOTES_EMAIL } from "@/lib/site";

const SECTORS = LEAD_SECTORS;
const NEEDS = LEAD_NEEDS;

interface LeadFormProps {
  defaultSector?: string;
  defaultNeed?: string;
  title?: string;
  subtitle?: string;
  /** "compact": 3 campi + consenso, per l'hero delle landing long-tail */
  variant?: "full" | "compact";
  /** prefisso degli id dei campi, per avere due form nella stessa pagina */
  idPrefix?: string;
  /** parametri extra inviati con lead_submit (es. page_type, keyword) */
  tracking?: Record<string, string>;
}

export function LeadForm({
  defaultSector = "",
  defaultNeed = "Centralino AI",
  title = "Richiedi una demo gratuita (15 min)",
  subtitle = "Raccontaci la tua attività: ti rispondiamo entro 1 giorno lavorativo con una proposta concreta.",
  variant = "full",
  idPrefix = "lead",
  tracking,
}: LeadFormProps) {
  const isCompact = variant === "compact";
  const fid = (name: string) => `${idPrefix}-${name}`;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState(defaultSector);
  const [need, setNeed] = useState(defaultNeed);
  const [message, setMessage] = useState("");
  const [gdprConsent, setGdprConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const custom = e as CustomEvent<{ note?: string }>;
      if (custom.detail?.note) setMessage(custom.detail.note);
    };
    window.addEventListener("assistenza_ai_prefill_note", onPrefill);
    return () => window.removeEventListener("assistenza_ai_prefill_note", onPrefill);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!gdprConsent) {
      setStatus("error");
      setErrorMsg("Conferma il consenso al trattamento dei dati per inviare la richiesta.");
      return;
    }
    if (isCompact && !phone.trim()) {
      setStatus("error");
      setErrorMsg("Inserisci un numero di telefono o WhatsApp per essere richiamato.");
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setStatus("error");
      setErrorMsg("Inserisci almeno un numero di telefono/WhatsApp oppure un'email.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");
    trackEvent("lead_submit", { verticale: sector, esigenza: need, form_variant: variant, ...tracking });

    const attribution = getAttributionFields();

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          sector,
          need,
          message: message.trim(),
          gdprConsent,
          website: websiteHoneypot,
          ...attribution,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Si è verificato un errore. Riprova tra poco.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setGdprConsent(false);
    } catch {
      setStatus("error");
      setErrorMsg(`Errore di connessione. Puoi scriverci anche a ${QUOTES_EMAIL}.`);
    }
  }

  const inputClass =
    "mt-1.5 h-11 w-full rounded-md border border-line bg-raised px-3.5 text-[16px] md:text-[16px] md:text-[15px] text-ink placeholder:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rame";

  if (isCompact) {
    const cInput =
      "mt-1.5 h-12 w-full rounded-md border border-line bg-surface px-3.5 text-[16px] text-ink placeholder:text-ink-soft/70 focus:border-ink/40 focus:bg-raised focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rame";
    return (
      <form onSubmit={handleSubmit} className="flex flex-col rounded-xl bg-raised p-4 shadow-[var(--shadow-md)] sm:p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft">
          <span className="text-rame">Demo gratuita · 15 min</span>
          <span className="hidden sm:inline">Senza impegno</span>
        </div>
        <h2 className="mt-2 text-[19px] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[22px]">
          {title}
        </h2>
        {status === "success" ? (
          <div role="status" className="mt-4 rounded-lg border border-whatsapp/25 bg-whatsapp-bg p-4 text-[14px] text-ink">
            <p className="font-semibold text-whatsapp">Richiesta ricevuta.</p>
            <p className="mt-1 text-ink-soft">Ti richiamiamo entro 1 giorno lavorativo per fissare la demo sul tuo numero.</p>
          </div>
        ) : (
          <div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor={fid("website")}>Website</label>
              <input id={fid("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={websiteHoneypot} onChange={(e) => setWebsiteHoneypot(e.target.value)} />
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor={fid("name")} className="block text-[14px] font-medium text-ink">Nome e azienda</label>
                <input id={fid("name")} name="name" type="text" required minLength={2} autoComplete="organization" placeholder="Es. Termoidraulica Bianchi" value={name} onChange={(e) => setName(e.target.value)} className={cInput} />
              </div>
              <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor={fid("phone")} className="block whitespace-nowrap text-[14px] font-medium text-ink">Telefono / WhatsApp</label>
                  <input id={fid("phone")} name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="333 1234567" value={phone} onChange={(e) => setPhone(e.target.value)} className={cInput} />
                </div>
                <div className="min-w-0">
                  <label htmlFor={fid("sector")} className="block text-[14px] font-medium text-ink">Settore</label>
                  <select id={fid("sector")} name="sector" value={sector} onChange={(e) => setSector(e.target.value)} className={`${cInput} pr-9`}>
                    <option value="" disabled>Settore…</option>
                    {SECTORS.map((s) => (<option key={s} value={s}>{s}</option>))}
                  </select>
                </div>
              </div>
              <label className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-soft">
                <input type="checkbox" required checked={gdprConsent} onChange={(e) => setGdprConsent(e.target.checked)} className="mt-[3px] h-4 w-4 shrink-0 accent-rame" />
                <span>
                  Acconsento al trattamento dei dati per essere ricontattato{" "}
                  <span className="whitespace-nowrap">(<a href="/privacy-policy" className="-my-2 inline-block py-2 font-medium text-ink underline decoration-ink/30 underline-offset-2">Privacy Policy</a>).</span>
                </span>
              </label>
            </div>
            {status === "error" && (<p role="alert" className="mt-3 text-[14px] font-medium text-rame">{errorMsg}</p>)}
            <button type="submit" data-cta="hero-submit" disabled={status === "submitting"} className="mt-4 inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-md bg-rame px-5 text-[16px] font-semibold text-on-rame transition-colors hover:bg-rame-hover disabled:opacity-60">
              {status === "submitting" ? "Invio in corso..." : (<>Prova la demo gratuita <span aria-hidden="true">→</span></>)}
            </button>
          </div>
        )}
        <p className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px] text-ink-soft">
          <span>Ti richiamiamo entro 1 giorno lavorativo.</span>
          <a href="#simulatore" onClick={() => trackEvent("cta_click", { position: "hero-listen", ...tracking })} className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-ink/30 underline-offset-2 sm:-my-2 sm:min-h-0 sm:py-2">o ascolta un esempio ↓</a>
        </p>
        <ol className="mt-5 hidden grid-cols-3 gap-3 border-t border-line pt-4 lg:grid">
          <li><span className="font-mono text-[11px] text-rame">01</span><p className="mt-1 text-[13px] leading-snug text-ink-soft">Ti richiamiamo e capiamo come lavori</p></li>
          <li><span className="font-mono text-[11px] text-rame">02</span><p className="mt-1 text-[13px] leading-snug text-ink-soft">Demo di 15 min sul tuo numero</p></li>
          <li><span className="font-mono text-[11px] text-rame">03</span><p className="mt-1 text-[13px] leading-snug text-ink-soft">Attivi solo se ti convince</p></li>
        </ol>
      </form>
    );
  }

  return (
    <div
      id="contatti-form"
      className="rounded-xl bg-raised p-6 shadow-[var(--shadow-sm)] sm:p-8"
    >
      <h2 className="text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{subtitle}</p>

      {status === "success" ? (
        <div
          role="status"
          className="mt-6 rounded-lg border border-whatsapp/25 bg-whatsapp-bg p-4 text-[14px] text-ink"
        >
          <p className="font-semibold text-whatsapp">Richiesta ricevuta.</p>
          <p className="mt-1 text-ink-soft">
            Ti ricontatteremo entro 1 giorno lavorativo con una simulazione concreta sul tuo settore.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor={fid("website")}>Website</label>
            <input
              id={fid("website")}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteHoneypot}
              onChange={(e) => setWebsiteHoneypot(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor={fid("name")} className="block text-[14px] font-medium text-ink">
              Nome e Azienda *
            </label>
            <input
              id={fid("name")}
              name="name"
              type="text"
              required
              minLength={2}
              placeholder="Es. Marco Rossi — Termoidraulica Rossi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={fid("phone")} className="block text-[14px] font-medium text-ink">
                Telefono / WhatsApp *
              </label>
              <input
                id={fid("phone")}
                name="phone"
                type="tel"
                placeholder="Es. 333 1234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={fid("email")} className="block text-[14px] font-medium text-ink">
                Email aziendale
              </label>
              <input
                id={fid("email")}
                name="email"
                type="email"
                placeholder="nome@azienda.it"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={fid("sector")} className="block text-[14px] font-medium text-ink">
                Settore *
              </label>
              <select
                id={fid("sector")}
                name="sector"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className={inputClass}
              >
                <option value="" disabled>Settore…</option>
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={fid("need")} className="block text-[14px] font-medium text-ink">
                Esigenza principale *
              </label>
              <select
                id={fid("need")}
                name="need"
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                className={inputClass}
              >
                {NEEDS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={fid("message")} className="block text-[14px] font-medium text-ink">
              Note (opzionale)
            </label>
            <textarea
              id={fid("message")}
              name="message"
              rows={3}
              placeholder="Quante chiamate ricevi al giorno o cosa vorresti automatizzare?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-line bg-raised px-3.5 py-2.5 text-[16px] md:text-[15px] text-ink placeholder:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rame"
            />
          </div>

          <label className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-soft">
            <input
              type="checkbox"
              required
              checked={gdprConsent}
              onChange={(e) => setGdprConsent(e.target.checked)}
              className="mt-[3px] h-4 w-4 shrink-0 accent-rame"
            />
            <span>
              Acconsento al trattamento dei dati per essere ricontattato (
              <a href="/privacy-policy" className="relative text-rame underline underline-offset-2 hover:text-rame-hover after:absolute after:-inset-x-1 after:-inset-y-2.5">
                Privacy Policy
              </a>
              ). Zero spam, nessuna cessione a terzi.
            </span>
          </label>

          {status === "error" && (
            <p role="alert" className="text-[14px] font-medium text-rame">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-rame px-5 text-[15px] font-semibold text-on-rame transition-colors hover:bg-rame-hover disabled:opacity-60"
          >
            {status === "submitting" ? "Invio in corso..." : "Richiedi demo gratuita (15 min)"}
          </button>

          <p className="text-center text-[13px] text-ink-soft">
            Risposta diretta da un tecnico in italiano entro 1 giorno lavorativo. Oppure scrivi a{" "}
            <a href={`mailto:${QUOTES_EMAIL}`} className="whitespace-nowrap font-medium text-rame hover:text-rame-hover">
              {QUOTES_EMAIL}
            </a>.
          </p>
        </form>
      )}
    </div>
  );
}
