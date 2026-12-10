import Link from "next/link";
import { CURATED_LINKS } from "@/lib/curatedLinks";

/** «Guide e soluzioni correlate»: 3 link scelti a mano per path (vedi lib/curatedLinks). */
export function CuratedLinks({ path, exclude = [], className = "" }: { path: string; exclude?: string[]; className?: string }) {
  const links = (CURATED_LINKS[path] ?? []).filter((l) => !exclude.includes(l.href));
  if (!links.length) return null;
  return (
    <nav aria-label="Guide e soluzioni correlate" className={`rounded-lg border border-line bg-raised ${className}`}>
      <p className="px-4 pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">Guide e soluzioni correlate</p>
      <ul className="divide-y divide-line">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 text-[15px] font-medium text-ink hover:text-rame">
              <span>{l.label}</span>
              <span aria-hidden="true" className="shrink-0 text-rame">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
