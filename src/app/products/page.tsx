import type { Metadata } from "next";
import Link from "next/link";
import { products, images, faqs } from "@/config/site";
import { PageHero, ProductCard, SectionTitle, CtaBanner } from "@/components/ui";

export const metadata: Metadata = {
  title: "পণ্য ও দাম",
  description: "কোয়েলের ডিম, বাচ্চা, ডিম পাড়া কোয়েল ও মাংসের কোয়েল — খুচরা ও পাইকারি দাম।",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero title="আমাদের পণ্য" desc="খামার থেকে সরাসরি — তাজা, নিরাপদ ও সাশ্রয়ী।" image={images.eggsHeap} />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Price table */}
      <section className="bg-sand/60">
        <div className="mx-auto max-w-4xl px-5 py-20">
          <SectionTitle eyebrow="মূল্য তালিকা" title="এক নজরে সব দাম" desc="পাইকারি ও নিয়মিত ক্রেতাদের জন্য বিশেষ ছাড় আছে।" />
          <div className="mt-10 overflow-hidden rounded-3xl border border-earth/10 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-leaf text-white">
                <tr>
                  <th className="px-5 py-4">পণ্য</th>
                  <th className="px-5 py-4">প্যাক</th>
                  <th className="px-5 py-4 text-right">দাম</th>
                </tr>
              </thead>
              <tbody>
                {products.flatMap((p) =>
                  p.packs.map((pk, i) => (
                    <tr key={p.slug + pk.label} className="border-t border-earth/10">
                      <td className="px-5 py-3 font-semibold text-leaf-dark">
                        {i === 0 && <Link href={`/products/${p.slug}`} className="hover:underline">{p.title}</Link>}
                      </td>
                      <td className="px-5 py-3 text-earth">{pk.label}</td>
                      <td className="px-5 py-3 text-right font-semibold">{pk.price}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-earth">* বাজারদর অনুযায়ী দাম পরিবর্তন হতে পারে। ডেলিভারি চার্জ এলাকাভেদে আলাদা।</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <SectionTitle eyebrow="প্রশ্নোত্তর" title="অর্ডার সংক্রান্ত জিজ্ঞাসা" />
        <div className="mt-10 space-y-4">
          {faqs.slice(1).map((f) => (
            <details key={f.q} className="group rounded-2xl border border-earth/10 bg-white p-5 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-leaf-dark">
                {f.q}
                <span className="text-yolk transition group-open:rotate-45">＋</span>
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
