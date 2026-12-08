"use client";

import { useState } from "react";
import { products, waLink } from "@/config/site";

// ফর্ম পূরণ করলে অর্ডারের মেসেজ তৈরি হয়ে সরাসরি হোয়াটসঅ্যাপে চলে যাবে — কোনো সার্ভার লাগে না।
export default function OrderForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।",
      `নাম: ${f.get("name")}`,
      `ফোন: ${f.get("phone")}`,
      `পণ্য: ${f.get("product")}`,
      `পরিমাণ: ${f.get("qty")}`,
      `ঠিকানা: ${f.get("address")}`,
      f.get("note") ? `বিস্তারিত: ${f.get("note")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const input = "mt-1 w-full rounded-xl border border-earth/20 bg-cream px-4 py-3 outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-earth/10 bg-white p-6 shadow-sm sm:grid-cols-2 md:p-8">
      <label className="text-sm font-medium">
        আপনার নাম *
        <input name="name" required className={input} placeholder="যেমন: রহিম উদ্দিন" />
      </label>
      <label className="text-sm font-medium">
        মোবাইল নম্বর *
        <input name="phone" required type="tel" inputMode="tel" pattern="[0-9+\- ]{11,15}" className={input} placeholder="01XXXXXXXXX" />
      </label>
      <label className="text-sm font-medium">
        পণ্য *
        <select name="product" required defaultValue={defaultProduct} className={input}>
          <option value="" disabled>পণ্য বেছে নিন</option>
          {products.map((p) => (
            <option key={p.slug} value={p.title}>{p.title}</option>
          ))}
          <option value="পরামর্শ / অন্যান্য">পরামর্শ / অন্যান্য</option>
        </select>
      </label>
      <label className="text-sm font-medium">
        পরিমাণ *
        <input name="qty" required className={input} placeholder="যেমন: ২ ডজন / ৫০টি বাচ্চা" />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        ডেলিভারি ঠিকানা *
        <input name="address" required className={input} placeholder="গ্রাম/রোড, এলাকা, জেলা" />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        অতিরিক্ত তথ্য
        <textarea name="note" rows={3} className={input} placeholder="ডেলিভারির সময়, প্রশ্ন ইত্যাদি" />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="w-full rounded-full bg-leaf px-6 py-3 font-semibold text-white shadow-lg shadow-leaf/20 hover:bg-leaf-dark">
          💬 হোয়াটসঅ্যাপে অর্ডার পাঠান
        </button>
        {sent && (
          <p className="mt-3 text-center text-sm text-leaf">
            ✅ হোয়াটসঅ্যাপ খুলেছে — মেসেজটি পাঠিয়ে দিন। আমরা দ্রুত যোগাযোগ করব।
          </p>
        )}
      </div>
    </form>
  );
}
