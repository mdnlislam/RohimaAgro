import type { Metadata } from "next";
import { site, images, callLink, waLink } from "@/config/site";
import { PageHero, SectionTitle } from "@/components/ui";
import OrderForm from "@/components/OrderForm";

export const metadata: Metadata = {
  title: "যোগাযোগ ও অর্ডার",
  description: "ফোন, হোয়াটসঅ্যাপ বা অর্ডার ফর্মের মাধ্যমে যোগাযোগ করুন।",
};

export default function ContactPage() {
  const cards = [
    { icon: "📞", title: "ফোন করুন", value: site.phone, href: callLink },
    { icon: "💬", title: "হোয়াটসঅ্যাপ", value: "মেসেজ পাঠান", href: waLink(), external: true },
    { icon: "✉️", title: "ইমেইল", value: site.email, href: `mailto:${site.email}` },
    { icon: "📍", title: "ঠিকানা", value: site.address },
  ];

  return (
    <>
      <PageHero title="যোগাযোগ ও অর্ডার" desc={`আমরা ${site.hours} খোলা থাকি। যেকোনো প্রশ্ন বা অর্ডারের জন্য যোগাযোগ করুন।`} image={images.eggInHand} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const inner = (
              <>
                <div className="text-3xl">{c.icon}</div>
                <div className="mt-3 font-bold text-leaf-dark">{c.title}</div>
                <div className="mt-1 break-words text-sm text-earth">{c.value}</div>
              </>
            );
            return c.href ? (
              <a
                key={c.title}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="rounded-3xl border border-earth/10 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {inner}
              </a>
            ) : (
              <div key={c.title} className="rounded-3xl border border-earth/10 bg-white p-6 text-center shadow-sm">{inner}</div>
            );
          })}
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SectionTitle eyebrow="অর্ডার ফর্ম" title="অনলাইনে অর্ডার করুন" desc="ফর্ম পূরণ করে পাঠালে অর্ডারটি সরাসরি আমাদের হোয়াটসঅ্যাপে চলে আসবে।" />
            <div className="mt-10">
              <OrderForm />
            </div>
          </div>
          <div className="lg:col-span-2">
            <SectionTitle eyebrow="লোকেশন" title="খামারের ঠিকানা" />
            <div className="mt-10 overflow-hidden rounded-3xl border border-earth/10 bg-white shadow-sm">
              <iframe
                title="খামারের লোকেশন"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=13&output=embed`}
                className="h-80 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-5 text-sm text-earth">
                <p>📍 {site.address}</p>
                <p className="mt-1">🕗 {site.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
