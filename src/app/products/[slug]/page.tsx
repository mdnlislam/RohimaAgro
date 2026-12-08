import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct, waLink, callLink } from "@/config/site";
import { ProductCard, SectionTitle } from "@/components/ui";
import OrderForm from "@/components/OrderForm";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.short,
    openGraph: { images: [{ url: p.image.src, width: p.image.width, height: p.image.height }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const [main, ...rest] = p.gallery;
  const others = products.filter((x) => x.slug !== p.slug);

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-8 text-sm text-earth">
        <Link href="/" className="hover:text-leaf">হোম</Link> / <Link href="/products" className="hover:text-leaf">পণ্য</Link> / <span className="text-leaf-dark">{p.title}</span>
      </div>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-10 md:grid-cols-2">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand shadow-lg">
            <Image src={main.src} alt={main.alt} fill preload fetchPriority="high" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          {rest.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4">
              {rest.map((g) => (
                <div key={g.src} className="relative aspect-square overflow-hidden rounded-2xl bg-sand">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 16vw, 33vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-4xl font-bold text-leaf-dark">{p.title}</h1>
          <div className="mt-3 text-2xl font-bold text-leaf">
            {p.price} <span className="text-base font-normal text-earth">/ {p.unit}</span>
          </div>
          {p.description.map((d) => (
            <p key={d} className="mt-4 leading-relaxed text-earth">{d}</p>
          ))}

          <ul className="mt-6 grid grid-cols-2 gap-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 rounded-xl bg-sand/70 px-3 py-2 text-sm font-medium text-leaf-dark">
                <span className="text-leaf">✔</span> {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 overflow-hidden rounded-2xl border border-earth/10 bg-white">
            {p.packs.map((pk) => (
              <div key={pk.label} className="flex justify-between border-b border-earth/10 px-5 py-3 last:border-0">
                <span className="text-earth">{pk.label}</span>
                <span className="font-semibold text-leaf-dark">{pk.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(`আসসালামু আলাইকুম, আমি "${p.title}" অর্ডার করতে চাই।`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-leaf px-6 py-3 font-semibold text-white shadow-lg shadow-leaf/20 hover:bg-leaf-dark"
            >
              💬 হোয়াটসঅ্যাপে অর্ডার
            </a>
            <a href={callLink} className="rounded-full border-2 border-leaf px-6 py-3 font-semibold text-leaf hover:bg-leaf hover:text-white">
              📞 কল করুন
            </a>
          </div>
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <SectionTitle eyebrow="অর্ডার ফর্ম" title={`${p.title} অর্ডার করুন`} desc="ফর্মটি পূরণ করুন — অর্ডারটি সরাসরি আমাদের হোয়াটসঅ্যাপে চলে আসবে।" />
          <div className="mt-10">
            <OrderForm defaultProduct={p.title} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="আরও পণ্য" title="এগুলোও দেখতে পারেন" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <ProductCard key={o.slug} p={o} />
          ))}
        </div>
      </section>
    </>
  );
}
