import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Preview the Bull Hide collection — wallets, card holders, and a keychain. Specs, materials, and craft details. Coming soon.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-ink pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
              Our Products
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
              A focused collection in the making.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
              Five pieces. No catalogue filler. Each design is specified,
              tested, and refined before it earns a place in the Bull Hide line.
              Preview the details — launch follows when quality is ready.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.slug} delay={i * 70}>
                <article className="group">
                  <Link href={`/products/${product.slug}`} className="block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-ink">
                        Coming Soon
                      </span>
                    </div>
                    <div className="mt-5">
                      <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                        {product.category}
                      </p>
                      <h2 className="mt-2 font-serif text-2xl text-ink transition-colors group-hover:text-accent-dark">
                        {product.name}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {product.tagline}
                      </p>
                      <dl className="mt-4 space-y-1.5 text-sm text-muted">
                        <div>
                          <dt className="inline text-ink/40">Material · </dt>
                          <dd className="inline">{product.material}</dd>
                        </div>
                        <div>
                          <dt className="inline text-ink/40">Dimensions · </dt>
                          <dd className="inline">{product.dimensions}</dd>
                        </div>
                        <div>
                          <dt className="inline text-ink/40">Capacity · </dt>
                          <dd className="inline">{product.capacity}</dd>
                        </div>
                      </dl>
                      <span className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink">
                        Learn More
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
