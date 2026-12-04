import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { CLUSTER_META, CLUSTERS } from "@/content/site";
import type { ClusterId } from "@/content/site";

export const metadata: Metadata = {
  title: "The line",
  description:
    "Every LaserRaptor cluster: Wego, Gavel and Dex. Real data, one schema, one standard.",
  alternates: { canonical: "/products" },
};

const ORDER: ClusterId[] = ["wego", "gavel", "dex"];

export default function ProductsPage() {
  const wego = CLUSTERS.find((c) => c.slug === "wego")!;
  const small = CLUSTERS.filter((c) => c.slug !== "wego");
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
              Four clusters, one standard. Play, Wego, Gavel and Dex each group a family of projects
              under one engine: free and open-source software, official data, and a front end that
              does not waste your time.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-20" id="wego">
        <div className="house">
          <Reveal className="max-w-2xl border-b border-line-soft pb-6">
            <p className="label">{CLUSTER_META.wego.title.toUpperCase()}</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.8vw,2.9rem)]">{CLUSTER_META.wego.title}</h2>
            <p className="mt-3 text-sm text-muted">{CLUSTER_META.wego.blurb}</p>
          </Reveal>
          <div className="mt-10">
            <Reveal delay={60}>
              <ProductCard product={wego} index={0} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-20 bg-void/40">
        <div className="house">
          <Reveal className="max-w-2xl border-b border-line-soft pb-6">
            <p className="label">PLAY · GAVEL · DEX</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.8vw,2.9rem)]">The other three clusters.</h2>
            <p className="mt-3 text-sm text-muted">
              Free open-source AI, auction data and card/player indexes. Same engine, same standard.
            </p>
          </Reveal>
          <div className="mt-10 cluster-grid grid gap-5 md:grid-cols-2">
            {small.map((cluster, i) => (
              <Reveal key={cluster.slug} delay={i * 90}>
                <ProductCard product={cluster} index={i + 1} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
