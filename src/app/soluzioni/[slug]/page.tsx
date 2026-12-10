import { CuratedLinks } from "@/components/CuratedLinks";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallSimulator } from "@/components/CallSimulator";
import { JsonLd } from "@/components/JsonLd";
import { LeadBand } from "@/components/LeadBand";
import { LeadForm } from "@/components/LeadForm";
import { StickyCta } from "@/components/longtail/StickyCta";
import {
  getLongTailBySlug,
  LONG_TAIL_PAGES,
  roiMonthly,
  pathOf,
  slugOf,
  toPath,
  type LongTailPage,
  type TagTone,
} from "@/lib/longTail";
import { getBreadcrumbJsonLd, getFaqJsonLd, getServiceJsonLd, getWebPageJsonLd, LINK_LABELS } from "@/lib/site";

export const dynamicParams = false;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return LONG_TAIL_PAGES.map((p) => ({ slug: slugOf(p) }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLongTailBySlug(slug);
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.metaDescription,
    alternates: { canonical: page.url },
    robots: { index: !page.retired, follow: true },
    openGraph: {
      type: "website",
      locale: "it_IT",
      url: page.url,
      siteName: "Assistenza AI",
      title: page.title,
      description: page.metaDescription,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.metaDescription, images: ["/og-image.png"] },
  };
}

const toneClass: Record<TagTone, string> = {
  urgente: "text-rame",
  appuntamento: "text-appuntamento",
  neutro: "text-ink-soft",
};

const container = "mx-auto max-w-[72rem] px-4 sm:px-6";
const h2Class = "max-w-[20ch] text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[2.25rem]";

function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <span key={idx}>{part}</span>;
    return (
      <Link key={idx} href={m[2]} className="font-medium text-rame underline decoration-rame/40 underline-offset-2 hover:text-rame-hover">
        {m[1]}
      </Link>
    );
  });
}

function SectionHead({ top, bottom, lede }: { top: string; bottom: string; lede: string }) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-end lg:gap-10">
      <h2 className={h2Class}>
        {top}
        <br />
        <span className="text-ink-soft">{bottom}</span>
      </h2>
      <p className="text-[16px] leading-[1.55] text-ink-soft">{lede}</p>
    </div>
  );
}

function Hero({ page, tracking }: { page: LongTailPage; tracking: Record<string, string> }) {
  const ex = page.heroExample;
  return (
    <section data-s="hero" className="border-b border-line">
      <div className={`${container} grid grid-cols-1 gap-5 pb-8 pt-4 lg:grid-cols-12 lg:items-start lg:gap-10 lg:pb-14 lg:pt-8`}>
        <div className="min-w-0 lg:col-span-7 lg:flex lg:flex-col">
          <nav aria-label="Breadcrumb" className="hidden text-[13px] text-ink-soft sm:block">
            <Link href="/" className="-my-2 inline-block py-2 hover:text-ink">Home</Link> /{" "}
            <Link href={page.breadcrumbParent.path} className="-my-2 inline-block py-2 hover:text-ink">
              {page.breadcrumbParent.name}
            </Link>{" "}
            / <span className="text-ink">{page.breadcrumbName}</span>
          </nav>
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-rame sm:mt-5">{page.eyebrow}</p>
          <h1 className="mt-2 text-balance text-[1.5rem] font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:max-w-[22ch] sm:text-[2.75rem] sm:tracking-[-0.03em] lg:text-[3rem] lg:leading-[1.04]">
            {page.h1}
          </h1>
          <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.5] text-ink-soft sm:mt-4 sm:text-[18px]">{page.valueProp}</p>
          {page.answer && (
            <p data-answer="geo" className="mt-3 max-w-[60ch] text-[15px] leading-[1.55] text-ink">
              {page.answer}
              {page.updatedAt && <span className="mt-1 block text-[13px] text-ink-soft">Aggiornato il {page.updatedAt.split("-").reverse().join("/")}</span>}
            </p>
          )}

          <dl className="mt-6 hidden grid-cols-3 divide-x divide-line rounded-md border border-line bg-raised sm:grid">
            {page.proof.map((p) => (
              <div key={p.label} className="px-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{p.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold text-ink">
                  {p.nowrap ? (<><span className="whitespace-nowrap">{p.nowrap}</span> {p.value}</>) : p.value}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="mt-6 hidden lg:block">
            <div className="rounded-lg border border-line bg-raised p-5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                <span>WhatsApp · dal centralino</span>
                <span>Esempio</span>
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span className={`mt-0.5 inline-flex h-6 shrink-0 items-center rounded-sm px-2 font-mono text-[11px] font-medium ${ex.tone === "urgente" ? "bg-rame-subtle text-rame" : ex.tone === "appuntamento" ? "bg-appuntamento-bg text-appuntamento" : "bg-surface text-ink-soft"}`}>
                  {ex.tag}
                </span>
                <p className="text-[15px] leading-[1.5] text-ink">
                  <b className="font-semibold">{ex.strong}</b>
                  {ex.text} <span className="whitespace-nowrap text-ink-soft">{ex.time}</span>
                </p>
              </div>
            </div>
          </figure>
        </div>

        <div id="demo" className="min-w-0 scroll-mt-20 lg:col-span-5">
          <LeadForm
            variant="compact"
            idPrefix="hero"
            title="Provalo sul tuo numero"
            defaultSector={page.formSector}
            defaultNeed={page.formNeed}
            tracking={tracking}
          />
        </div>

        <dl className="grid grid-cols-3 divide-x divide-line rounded-md border border-line bg-raised sm:hidden">
          {page.proof.map((p) => (
            <div key={p.label} className="px-3 py-2.5">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-soft">{p.label}</dt>
              <dd className="mt-0.5 whitespace-nowrap text-[14px] font-semibold text-ink">{p.short}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function BeforeAfter({ page }: { page: LongTailPage }) {
  const b = page.beforeAfter;
  const row = "grid grid-cols-[3.25rem_1fr] gap-3";
  return (
    <section data-s="before-after" className="py-5 sm:py-20">
      <div className={container}>
        <SectionHead top={b.titleTop} bottom={b.titleBottom} lede={b.lede} />
        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-lg border border-line bg-raised sm:mt-8 md:grid-cols-2 md:divide-x md:divide-line">
          <div className="p-5 sm:p-8">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft">{b.beforeLabel ?? "Senza centralino"}</p>
            <ol className="mt-4 space-y-3 text-[15px] leading-[1.5]">
              {b.before.map((r, i) => (
                <li key={i} className={row}><span className="font-mono text-[13px] text-ink-soft">{r.time}</span><span>{r.text}</span></li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-4 text-[15px] font-semibold">Risultato: <span className="text-rame">{b.beforeResult}</span></p>
          </div>
          <div className="border-t border-line bg-whatsapp-bg/60 p-5 sm:p-8 md:border-t-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-whatsapp">{b.afterLabel ?? "Con il centralino virtuale"}</p>
            <ol className="mt-4 space-y-3 text-[15px] leading-[1.5]">
              {b.after.map((r, i) => (
                <li key={i} className={row}>
                  <span className="font-mono text-[13px] text-ink-soft">{r.time}</span>
                  <span>{r.text}{r.urgent ? (<><b className="font-semibold text-rame">{r.urgent}</b>.</>) : null}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-whatsapp/15 pt-4 text-[15px] font-semibold">Risultato: <span className="text-whatsapp">{b.afterResult}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks({ page }: { page: LongTailPage }) {
  const roi = roiMonthly(page.roiExample).toLocaleString("it-IT");
  return (
    <section data-s="how" className="bg-band py-5 sm:py-20">
      <div className={container}>
        <SectionHead top={page.stepsTitleTop} bottom={page.stepsTitleBottom} lede={page.stepsLede} />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 lg:grid-cols-12">
          <ol className="grid grid-cols-1 divide-y divide-line rounded-lg border border-line bg-raised sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
            {page.steps.map((s, i) => (
              <li key={s.title} className="p-5 sm:p-6">
                <span className="font-mono text-[12px] text-rame">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[17px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.5] text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/#calcolatore-roi" data-slot="roi" className="group flex flex-col rounded-lg bg-ink p-5 text-white sm:p-6 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/60">Calcolatore chiamate perse</p>
            <p className="mt-3 text-[15px] leading-[1.5] text-white/80">
              Esempio: {page.roiExample.lostPerWeek} {page.roiExample.lostPerWeek === 1 ? "chiamata persa" : "chiamate perse"} a settimana × {page.roiExample.ticket} € a intervento
            </p>
            <p className="mt-1 text-[28px] font-semibold tracking-[-0.02em]">
              <span className="whitespace-nowrap">≈ {roi} €</span> <span className="text-[15px] font-medium text-white/60">al mese</span>
            </p>
            <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 border-t border-white/10 pt-3 text-[15px] font-semibold text-white group-hover:text-rame-subtle">
              Fai il conto con i tuoi numeri <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function UseCases({ page }: { page: LongTailPage }) {
  return (
    <section data-s="use-cases" id="simulatore" className="scroll-mt-16 py-5 sm:py-20">
      <div className={container}>
        <SectionHead top={page.useCasesTitleTop} bottom={page.useCasesTitleBottom} lede={page.useCasesLede} />
        <ul className="mt-6 divide-y divide-line rounded-lg border border-line bg-raised md:hidden">
          {page.useCases.map((u) => (
            <li key={u.title} className="px-4 py-3">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="text-ink-soft">{u.when}</span>
                <span className={toneClass[u.tone]}>{u.tag}</span>
              </div>
              <h3 className="mt-1 text-[16px] font-semibold text-ink">{u.title}</h3>
              <p className="mt-0.5 text-[14px] leading-[1.45] text-ink-soft">{u.text}</p>
              <p className="mt-1 text-[13px] font-medium text-ink">→ {u.outcome}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 hidden grid-cols-3 gap-4 md:grid">
          {page.useCases.map((u) => (
            <article key={u.title} className="flex flex-col rounded-lg border border-line bg-raised p-5 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="text-ink-soft">{u.when}</span>
                <span className={toneClass[u.tone]}>{u.tag}</span>
              </div>
              <h3 className="mt-3 text-[17px] font-semibold text-ink">{u.title}</h3>
              <p className="mt-1.5 flex-1 text-[15px] leading-[1.5] text-ink-soft">{u.text}</p>
              <p className="mt-4 border-t border-line pt-3 text-[14px] font-medium text-ink">→ {u.outcome}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 hidden md:block">
          <CallSimulator defaultSector={page.simulatorKey} compact />
        </div>
        {/* mobile: simulatore a richiesta, per contenere l'altezza pagina */}
        <details className="group mt-6 rounded-lg border border-line bg-raised md:hidden">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2.5">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M5 3.5v11l9-5.5-9-5.5z" fill="currentColor" /></svg>
              Ascolta una chiamata di esempio
            </span>
            <span aria-hidden="true" className="text-[20px] leading-none text-rame transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="border-t border-line p-2">
            <CallSimulator defaultSector={page.simulatorKey} compact />
          </div>
        </details>
      </div>
    </section>
  );
}

function Topic({ page }: { page: LongTailPage }) {
  const x = page.topic;
  if (!x) return null;
  return (
    <section data-s="topic" className="border-t border-line py-8 sm:py-14">
      <div className={container}>
        <h2 className="text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[2.25rem]">{x.heading}</h2>
        <p className="mt-3 max-w-[68ch] text-[16px] leading-[1.55] text-ink-soft">{renderInline(x.answer)}</p>
        <ul className="mt-4 space-y-2 text-[15px] leading-[1.55] text-ink-soft">
          {x.items.map((it) => (
            <li key={it.label}>
              <span className="font-semibold text-ink">{it.label}:</span> {renderInline(it.text)}
            </li>
          ))}
        </ul>
        {x.after && <p className="mt-4 text-[15px] leading-[1.55] text-ink-soft">{x.after}</p>}
      </div>
    </section>
  );
}

function Comparison({ page }: { page: LongTailPage }) {
  const c = page.comparison;
  if (!c) return null;
  return (
    <section data-s="comparison" className="border-t border-line py-8 sm:py-14">
      <div className={container}>
        <div className="overflow-x-auto rounded-lg border border-line bg-raised">
          <table className="w-full min-w-[34rem] border-collapse text-left text-[14px]">
            <caption className="px-4 py-3 text-left text-[15px] font-semibold text-ink">{c.caption}</caption>
            <thead className="border-y border-line bg-surface">
              <tr>
                {c.headers.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-semibold text-ink">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {c.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row" className="px-4 py-3 font-medium text-ink">{r[0]}</th>
                  {r.slice(1).map((cell, i) => (
                    <td key={i} className="px-4 py-3 text-ink-soft">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Faq({ page }: { page: LongTailPage }) {
  const rel = [
    { label: "Settore", href: toPath(page.related.settore) },
    { label: "Servizio", href: toPath(page.related.servizio) },
    { label: "Guida", href: toPath(page.related.guida) },
    ...(page.related.extra ?? []).map((e) => ({ label: e.label, href: toPath(e.url) })),
  ];
  return (
    <section data-s="faq" className="border-t border-line py-5 sm:py-20">
      <div className={`${container} grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10`}>
        <div className="min-w-0 lg:col-span-4">
          <h2 className="text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[2.25rem]">Domande frequenti</h2>
          <p className="mt-3 text-[16px] leading-[1.55] text-ink-soft">{page.faqLede}</p>
          <nav data-slot="related" aria-label="Approfondimenti" className="mt-6 divide-y divide-line rounded-lg border border-line bg-raised">
            {rel.map((r) => (
              <Link key={r.href} href={r.href} className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 text-[15px] font-medium text-ink hover:bg-surface">
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{r.label}</span>
                  {LINK_LABELS[r.href] ?? r.href}
                </span>
                <span aria-hidden="true" className="text-ink-soft">→</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="min-w-0 divide-y divide-line rounded-lg border border-line bg-raised lg:col-span-8">
          {page.faqs.map((f) => (
            <details key={f.question} className="group px-5 sm:px-6">
              <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-4 py-4 text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span>{f.question}</span>
                <span aria-hidden="true" className="mt-0.5 text-[20px] leading-none text-rame transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-[15px] leading-[1.55] text-ink-soft">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function LongTailLandingPage({ params }: Props) {
  const { slug } = await params;
  const page = getLongTailBySlug(slug);
  if (!page) notFound();
  const path = pathOf(page);
  const tracking = { page_type: "long_tail", keyword: page.keyword };

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.breadcrumbParent.name, path: page.breadcrumbParent.path },
          { name: page.h1, path },
        ])}
      />
      <JsonLd data={getFaqJsonLd(page.faqs)} />
      {page.updatedAt && <JsonLd data={getWebPageJsonLd({ name: page.title, url: path, dateModified: page.updatedAt })} />}
      <JsonLd data={getServiceJsonLd({ name: page.anchor, description: page.metaDescription, url: path })} />

      <Hero page={page} tracking={tracking} />
      <BeforeAfter page={page} />
      <HowItWorks page={page} />
      <UseCases page={page} />
      <Topic page={page} />
      <Comparison page={page} />
      <Faq page={page} />
      <div className={`${container} pb-8`}>
        <CuratedLinks path={path} />
      </div>
      <LeadBand
        layout="flush"
        defaultSector={page.formSector}
        defaultNeed={page.formNeed}
        heading={page.leadBand.heading}
        headingAccent=""
        lede={page.leadBand.lede}
        tracking={{ ...tracking, position: "leadband" }}
      />
      <StickyCta keyword={page.keyword} />
    </>
  );
}
