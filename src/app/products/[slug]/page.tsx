import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { getProduct, products } from "@/data/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="bg-background pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <Reveal>
            <div className="space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                <Image
                  src={product.gallery[0]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-ink">
                  Coming Soon
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {product.gallery.slice(1).map((src) => (
                  <div key={src} className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                    <Image
                      src={src}
                      alt={`${product.name} detail`}
                      fill
                      sizes="25vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                {product.category}
              </p>
              <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 font-serif text-xl text-ink/70">{product.tagline}</p>
              <p className="mt-6 text-base leading-relaxed text-muted">
                {product.description}
              </p>

              <dl className="mt-10 divide-y divide-black/10 border-y border-black/10">
                {[
                  ["Material", product.material],
                  ["Dimensions", product.dimensions],
                  ["Capacity", product.capacity],
                  ["Finish", product.finish],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[120px_1fr] gap-4 py-4 text-sm sm:grid-cols-[140px_1fr]"
                  >
                    <dt className="uppercase tracking-[0.14em] text-ink/40">
                      {label}
                    </dt>
                    <dd className="text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8 text-sm leading-relaxed text-muted">
                This piece is in final development. Join the launch list to be
                notified when Bull Hide opens.
              </p>
              <Link
                href="/#launch"
                className="mt-6 inline-flex items-center gap-2 border border-ink bg-ink px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-accent-dark hover:border-accent-dark"
              >
                Be the First to Know
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-black/8 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                More from the collection
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {others.map((item, i) => (
                <Reveal key={item.slug} delay={i * 60}>
                  <Link href={`/products/${item.slug}`} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-4 font-serif text-xl text-ink group-hover:text-accent-dark">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-muted">{item.category}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
