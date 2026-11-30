import Link from "next/link";
import { getLongTailLinkedFrom, pathOf } from "@/lib/longTail";

/** Link contestuali verso le landing long-tail che dichiarano questa pagina in `linkedFrom`. */
export function RelatedLongTail({ path, className = "" }: { path: string; className?: string }) {
  const pages = getLongTailLinkedFrom(path);
  if (!pages.length) return null;
  return (
    <nav aria-label="Pagine dedicate" className={`rounded-lg border border-line bg-raised ${className}`}>
      <p className="px-4 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">Pagina dedicata</p>
      <ul className="divide-y divide-line">
        {pages.map((p) => (
          <li key={p.url}>
            <Link
              href={pathOf(p)}
              className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 text-[15px] font-medium text-ink hover:text-rame"
            >
              <span>
                {p.anchor}: <span className="font-normal text-ink-soft">{p.valueProp}</span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-rame">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
