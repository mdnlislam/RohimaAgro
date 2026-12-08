import Image from "next/image";
import Link from "next/link";
import type { Photo, Product, Post } from "@/config/site";
import { waLink, callLink, site } from "@/config/site";

export function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-sm font-semibold uppercase tracking-wide text-yolk">{eyebrow}</span>
      <h2 className="mt-2 text-3xl font-bold text-leaf-dark md:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-earth">{desc}</p>}
    </div>
  );
}

export function PageHero({ title, desc, image }: { title: string; desc?: string; image: Photo }) {
  return (
    <section className="relative isolate overflow-hidden bg-leaf-dark">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="-z-10 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-leaf-dark via-leaf-dark/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 py-20 text-white md:py-28">
        <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
        {desc && <p className="mt-4 max-w-2xl text-lg text-white/85">{desc}</p>}
      </div>
    </section>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-earth/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={p.image.src}
          alt={p.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-leaf-dark">
          <Link href={`/products/${p.slug}`} className="hover:text-leaf">{p.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-earth">{p.short}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="font-bold text-leaf">
            {p.price} <span className="text-xs font-normal text-earth">/ {p.unit}</span>
          </span>
          <a
            href={waLink(`আসসালামু আলাইকুম, আমি "${p.title}" অর্ডার করতে চাই।`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-yolk/15 px-3 py-1 text-sm font-semibold text-earth hover:bg-yolk hover:text-white"
          >
            অর্ডার →
          </a>
        </div>
      </div>
    </div>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-earth/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="text-xs text-earth/80">{post.date} · {post.readTime} পড়া</div>
        <h3 className="mt-2 text-lg font-bold text-leaf-dark group-hover:text-leaf">{post.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-earth">{post.excerpt}</p>
        <span className="mt-4 text-sm font-semibold text-yolk">পুরোটা পড়ুন →</span>
      </div>
    </Link>
  );
}

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="speckle rounded-[2rem] bg-leaf px-6 py-14 text-center text-white md:px-16">
        <h2 className="text-3xl font-bold md:text-4xl">আজই অর্ডার করুন</h2>
        <p className="mx-auto mt-3 max-w-xl opacity-90">
          তাজা কোয়েলের ডিম বা সুস্থ কোয়েল পাখি দরকার? এখনই যোগাযোগ করুন।
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={callLink} className="rounded-full bg-yolk px-6 py-3 font-semibold text-leaf-dark hover:brightness-95">
            📞 {site.phone}
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-white px-6 py-3 font-semibold hover:bg-white hover:text-leaf"
          >
            💬 হোয়াটসঅ্যাপ
          </a>
        </div>
      </div>
    </section>
  );
}
