import type { Metadata } from "next";
import Image from "next/image";
import { FARM_NAME, about, images, stats, features } from "@/config/site";
import { PageHero, SectionTitle, CtaBanner } from "@/components/ui";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে",
  description: `${FARM_NAME} — একটি পারিবারিক কোয়েল খামারের গল্প, আমাদের মূল্যবোধ ও পথচলা।`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="আমাদের সম্পর্কে" desc="যত্ন, সততা আর প্রাকৃতিক পদ্ধতিতে গড়া একটি পারিবারিক খামার।" image={images.farmCage} />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-yolk">আমাদের গল্প</span>
          <h2 className="mt-2 text-3xl font-bold text-leaf-dark md:text-4xl">{FARM_NAME}-এর পথচলা</h2>
          {about.story.map((s) => (
            <p key={s} className="mt-4 leading-relaxed text-earth">{s}</p>
          ))}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
          <Image src={images.farmFeeding.src} alt={images.farmFeeding.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-leaf text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-yolk md:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm opacity-90">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="মূল্যবোধ" title="আমরা যা বিশ্বাস করি" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {about.values.map((v) => (
            <div key={v.title} className="rounded-3xl border border-earth/10 bg-white p-8 text-center">
              <div className="text-4xl">{v.icon}</div>
              <h3 className="mt-4 text-xl font-bold text-leaf-dark">{v.title}</h3>
              <p className="mt-2 text-earth">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
          <div>
            <SectionTitle eyebrow="পথচলা" title="বছর বছর আমাদের অগ্রগতি" />
            <ol className="mt-10 space-y-6 border-l-2 border-yolk pl-6">
              {about.timeline.map((t) => (
                <li key={t.year} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-cream bg-yolk" />
                  <div className="font-bold text-leaf">{t.year}</div>
                  <p className="text-earth">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionTitle eyebrow="আমাদের খামারে" title="যেভাবে আমরা কাজ করি" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="rounded-2xl bg-cream p-5">
                  <div className="text-3xl">{f.icon}</div>
                  <h3 className="mt-3 font-bold text-leaf-dark">{f.title}</h3>
                  <p className="mt-1 text-sm text-earth">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[images.chicksDayOld, images.eggInHand, images.hero, images.eggsCarton].map((g) => (
            <div key={g.src} className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
