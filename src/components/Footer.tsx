import Link from "next/link";
import { FARM_NAME, site, nav, products, waLink } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-leaf-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-xl font-bold text-white">🥚 {FARM_NAME}</div>
          <p className="mt-3 text-sm leading-relaxed">{site.tagline}</p>
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">পেজসমূহ</div>
          <ul className="mt-3 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-yolk">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">পণ্য</div>
          <ul className="mt-3 space-y-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-yolk">{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">যোগাযোগ</div>
          <p className="mt-3">📍 {site.address}</p>
          <p className="mt-2"><a href={`tel:${site.phone}`} className="hover:text-yolk">📞 {site.phone}</a></p>
          <p className="mt-2"><a href={`mailto:${site.email}`} className="hover:text-yolk">✉️ {site.email}</a></p>
          <p className="mt-2">🕗 {site.hours}</p>
          <div className="mt-4 flex gap-3">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white/10 px-3 py-1 hover:bg-white/20">ফেসবুক</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white/10 px-3 py-1 hover:bg-white/20">হোয়াটসঅ্যাপ</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs">
        © {site.year} {FARM_NAME} — সর্বস্বত্ব সংরক্ষিত ·{" "}
        <Link href="/photo-credits" className="underline hover:text-yolk">ছবির কৃতজ্ঞতা</Link>
      </div>
    </footer>
  );
}
