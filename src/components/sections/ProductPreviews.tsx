import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export default function ProductPreviews() {
  return (
    <section id="products" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent-dark">
                Product Previews
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
                The collection, approaching.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Five pieces in development — two wallets, two card holders, one
                keychain. Specs first. Launch when ready.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-accent-dark"
            >
              View All Products
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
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
                    <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-ink backdrop-blur-sm">
                      Coming Soon
                    </span>
                  </div>
                  <div className="mt-5">
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      {product.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-ink transition-colors group-hover:text-accent-dark">
                      {product.name}
                    </h3>
                    <dl className="mt-3 space-y-1 text-sm text-muted">
                      <div className="flex gap-2">
                        <dt className="sr-only">Material</dt>
                        <dd>{product.material}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-ink/40">Dimensions</dt>
                        <dd>{product.dimensions}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-ink/40">Capacity</dt>
                        <dd>{product.capacity}</dd>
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
  );
}
