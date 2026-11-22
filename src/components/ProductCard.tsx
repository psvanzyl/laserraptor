import Link from "next/link";
import type { Cluster } from "@/content/site";

export default function ProductCard({
  product,
  index,
  compact = false,
}: {
  product: Cluster;
  index: number;
  compact?: boolean;
}) {
  const live = product.status === "LIVE";
  const toneMap = { magenta: "text-magenta", cyan: "text-cyan", amber: "text-amber-300" } as const;
  const dotMap = { magenta: "bg-magenta", cyan: "bg-cyan", amber: "bg-amber-300" } as const;
  const accent = toneMap[product.tone] ?? "text-cyan";
  const dot = dotMap[product.tone] ?? "bg-cyan";

  if (compact) {
    return (
      <article className="bevel panel tilt group relative flex h-full flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
            {product.kicker}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em]">
            <span className={`h-1.5 w-1.5 rounded-full ${dot} shadow-[0_0_8px_currentColor] ${accent}`} />
            <span className={live ? "text-ink" : "text-muted"}>{product.status}</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="font-display text-2xl leading-none tracking-[0.02em] text-ink">
            {product.name.toUpperCase()}
          </h3>
          <p className="mt-2 text-sm text-body line-clamp-2">{product.summary}</p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.projects.map((proj) => (
              <a
                key={proj.name}
                href={proj.href}
                target="_blank"
                rel="noreferrer"
                title={proj.note}
                className="inline-flex items-center gap-1 border border-line-soft px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-magenta hover:text-magenta"
              >
                {proj.name} <span className="text-muted">↗</span>
              </a>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              {product.domain}
            </span>
            {product.href ? (
              <a
                href={product.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-magenta"
              >
                Open {product.hrefLabel} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-magenta to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </article>
    );
  }

  return (
    <article className="bevel panel tilt group relative flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {product.kicker}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className={`h-1.5 w-1.5 rounded-full ${dot} shadow-[0_0_8px_currentColor] ${accent}`} />
          <span className={live ? "text-ink" : "text-muted"}>{product.status}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 className="font-display text-[32px] leading-none tracking-[0.02em] text-ink sm:text-[40px]">
          {product.name.toUpperCase()}
        </h3>
        <p className="mt-4 max-w-[46ch] text-[15px] text-body">{product.summary}</p>

        <ul className="mt-6 space-y-2.5">
          {product.points.map((point) => (
            <li key={point} className="flex items-start gap-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.08em] text-muted">
              <span className="mt-[2px] text-magenta" aria-hidden="true">
                ▸
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line-soft pt-4">
          <p className="label mb-3">Projects in this cluster</p>
          <ul className="space-y-1.5">
            {product.projects.map((proj) => (
              <li key={proj.name}>
                <a
                  href={proj.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:text-magenta"
                >
                  <span className="text-muted group-hover:text-magenta">▸</span>
                  {proj.name}
                  {proj.note ? (
                    <span className="text-muted normal-case tracking-normal">— {proj.note}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {product.domain}
          </span>
          {product.href ? (
            <a
              href={product.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-magenta"
            >
              Open {product.hrefLabel} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-cyan"
            >
              Ask about the first run <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-magenta to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </article>
  );
}
