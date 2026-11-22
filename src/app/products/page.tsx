import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { CLUSTER_META, CLUSTERS } from "@/content/site";
import type { Cluster, ClusterId } from "@/content/site";

export const metadata: Metadata = {
  title: "The line",
  description:
    "Every LaserRaptor cluster: Wego, Gavel and Dex. Real data, one schema, one standard.",
  alternates: { canonical: "/products" },
};

const ORDER: ClusterId[] = ["wego", "gavel", "dex"];

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 grid-floor opacity-[0.16]" aria-hidden="true" />
        <div className="house relative py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow">The line</p>
            <h1 className="mt-5 text-[clamp(2.4rem,5.6vw,4.6rem)]">
              The <span className="chrome">whole workshop.</span>
            </h1>
            <p className="mt-6 max-w-[56ch] text-body">
              Three clusters, one standard. Wego, Gavel and Dex each group a family of projects
              under one engine: official data, one schema, and a front end that does not waste
              your time.
            </p>
          </Reveal>
        </div>
      </section>

      {ORDER.map((id) => {
        const items = CLUSTERS.filter((c) => c.slug === id);
        if (!items.length) return null;
        const meta = CLUSTER_META[id];
        const cluster = items[0];
        return (
          <section
            key={id}
            className={`border-b border-line py-16 sm:py-20 ${id === "gavel" ? "bg-void/40" : ""}`}
            id={id}
          >
            <div className="house">
              <Reveal className="max-w-2xl border-b border-line-soft pb-6">
                <p className="label">{meta.title.toUpperCase()}</p>
                <h2 className="mt-3 text-[clamp(1.8rem,3.8vw,2.9rem)]">{meta.title}</h2>
                <p className="mt-3 text-sm text-muted">{meta.blurb}</p>
              </Reveal>

              <div className="mt-10 grid gap-5 md:grid-cols-1">
                <Reveal delay={60}>
                  <ProductCard product={cluster} index={CLUSTERS.indexOf(cluster)} />
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className="py-20">
        <div className="house">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">More in the bay</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)]">
              DepotCharge and other hatches are behind the tarp.
            </h2>
            <p className="mt-4 max-w-lg text-sm text-muted">
              Depot charging monitors and more are in active development. Mail the lab if one of
              those would save your week.
            </p>
          </Reveal>
          <div className="mt-8">
            <Link href="/contact" className="btn">
              Open contact <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
