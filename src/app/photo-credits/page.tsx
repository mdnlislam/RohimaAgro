import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/config/site";
import type { Photo } from "@/config/site";

export const metadata: Metadata = {
  title: "ছবির কৃতজ্ঞতা",
  description: "এই ওয়েবসাইটে ব্যবহৃত ছবির উৎস ও লাইসেন্স।",
  robots: { index: false },
};

export default function CreditsPage() {
  const list = (Object.values(images) as Photo[]).filter((p) => p.credit);
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="text-3xl font-bold text-leaf-dark md:text-4xl">ছবির কৃতজ্ঞতা</h1>
      <p className="mt-3 text-earth">
        এই ওয়েবসাইটের কিছু ছবি Wikimedia Commons থেকে নেওয়া, যেগুলো ফ্রি লাইসেন্সে প্রকাশিত। আলোকচিত্রীদের প্রতি কৃতজ্ঞতা।
      </p>
      <ul className="mt-10 divide-y divide-earth/10 rounded-3xl border border-earth/10 bg-white">
        {list.map((p) => (
          <li key={p.src} className="flex items-center gap-4 p-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
              <Image src={p.src} alt={p.alt} fill sizes="64px" className="object-cover" />
            </div>
            <div className="text-sm">
              <div className="font-semibold text-leaf-dark">{p.alt}</div>
              <div className="text-earth">
                ছবি: {p.credit!.author} · লাইসেন্স: {p.credit!.license} ·{" "}
                <a href={p.credit!.source} target="_blank" rel="noopener noreferrer" className="text-leaf underline">উৎস</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
