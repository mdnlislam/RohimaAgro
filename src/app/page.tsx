import Image from "next/image";
import Link from "next/link";
import {
  FARM_NAME,
  site,
  stats,
  products,
  features,
  steps,
  faqs,
  testimonials,
  posts,
  images,
  gallery,
  waLink,
  toBn,
} from "@/config/site";
import {
  SectionTitle,
  ProductCard,
  PostCard,
  CtaBanner,
} from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="speckle relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-yolk/20 px-3 py-1 text-sm font-semibold text-earth">
              🌱 সরাসরি খামার থেকে আপনার ঘরে
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-leaf-dark md:text-6xl">
              {FARM_NAME}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-earth md:text-xl">
              {site.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-leaf px-6 py-3 font-semibold text-white shadow-lg shadow-leaf/20 hover:bg-leaf-dark"
              >
                হোয়াটসঅ্যাপে অর্ডার করুন
              </a>
              <Link
                href="/products"
                className="rounded-full border-2 border-leaf px-6 py-3 font-semibold text-leaf hover:bg-leaf hover:text-white"
              >
                পণ্য দেখুন
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-yolk/30" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 768px) 450px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 w-32 overflow-hidden rounded-2xl border-4 border-cream shadow-xl md:w-40">
              <Image
                src={images.eggsCarton.src}
                alt={images.eggsCarton.alt}
                width={320}
                height={250}
                className="h-auto w-full"
              />
            </div>
            <div className="absolute -right-2 top-6 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-leaf shadow-lg">
              🥚 প্রতিদিন তাজা ডিম
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-leaf text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-yolk md:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm opacity-90">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="আমাদের পণ্য" title="খামারের তাজা পণ্যসমূহ" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="font-semibold text-leaf hover:underline"
          >
            সব পণ্যের বিস্তারিত ও দাম →
          </Link>
        </div>
      </section>

      {/* About teaser */}
      <section className="bg-sand/60">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src={images.layingQuail.src}
                alt={images.layingQuail.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-10 relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src={images.chicks1Week.src}
                alt={images.chicks1Week.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-yolk">
              আমাদের গল্প
            </span>
            <h2 className="mt-2 text-3xl font-bold text-leaf-dark md:text-4xl">
              যত্ন আর ভালোবাসায় গড়া একটি পারিবারিক খামার
            </h2>
            <p className="mt-4 leading-relaxed text-earth">
              পরিচ্ছন্ন শেড, সুষম খাবার আর নিয়মিত টিকা — প্রতিটি পাখির
              স্বাস্থ্যের দিকে আমরা খেয়াল রাখি, যাতে আপনার টেবিলে পৌঁছায়
              সবচেয়ে তাজা ও নিরাপদ খাবার।
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <li
                  key={f.title}
                  className="flex gap-3 rounded-2xl bg-cream p-4"
                >
                  <span className="text-2xl">{f.icon}</span>
                  <span>
                    <span className="block font-semibold text-leaf-dark">
                      {f.title}
                    </span>
                    <span className="text-sm text-earth">{f.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-full bg-leaf px-6 py-3 font-semibold text-white hover:bg-leaf-dark"
            >
              আমাদের সম্পর্কে জানুন
            </Link>
          </div>
        </div>
      </section>

      {/* How to order */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle
          eyebrow="অর্ডার প্রক্রিয়া"
          title="মাত্র ৩ ধাপে অর্ডার করুন"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-3xl border border-earth/10 bg-white p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yolk text-xl font-bold text-white">
                {toBn(i + 1)}
              </div>
              <h3 className="mt-5 text-lg font-bold text-leaf-dark">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-earth">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery strip */}
      <section className="bg-leaf-dark py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-yolk">
                গ্যালারি
              </span>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                খামারের কিছু মুহূর্ত
              </h2>
            </div>
            <Link
              href="/gallery"
              className="font-semibold text-yolk hover:underline"
            >
              সব ছবি দেখুন →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.slice(0, 8).map((g, i) => (
              <div
                key={g.src}
                className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes={
                    i === 0
                      ? "(min-width: 768px) 50vw, 100vw"
                      : "(min-width: 768px) 25vw, 50vw"
                  }
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle
          eyebrow="ক্রেতাদের মতামত"
          title="যারা আমাদের থেকে নিয়েছেন"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-3xl border border-earth/10 bg-white p-7 shadow-sm"
            >
              <div className="text-yolk">★★★★★</div>
              <blockquote className="mt-3 leading-relaxed text-earth">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 font-semibold text-leaf-dark">
                {t.name}{" "}
                <span className="text-sm font-normal text-earth">
                  — {t.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="পরামর্শ ও টিপস" title="কোয়েল নিয়ে জানুন" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <SectionTitle eyebrow="প্রশ্নোত্তর" title="সাধারণ জিজ্ঞাসা" />
        <div className="mt-10 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-earth/10 bg-white p-5 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-leaf-dark">
                {f.q}
                <span className="text-yolk transition group-open:rotate-45">
                  ＋
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-earth">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
