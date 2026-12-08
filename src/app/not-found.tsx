import Link from "next/link";

export default function NotFound() {
  return (
    <section className="speckle">
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
        <div className="text-7xl">🥚</div>
        <h1 className="mt-6 text-4xl font-bold text-leaf-dark">পেজটি খুঁজে পাওয়া যায়নি</h1>
        <p className="mt-3 text-earth">আপনি যে পেজটি খুঁজছেন সেটি নেই বা সরিয়ে ফেলা হয়েছে।</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-leaf px-6 py-3 font-semibold text-white hover:bg-leaf-dark">হোমে ফিরে যান</Link>
          <Link href="/products" className="rounded-full border-2 border-leaf px-6 py-3 font-semibold text-leaf hover:bg-leaf hover:text-white">পণ্য দেখুন</Link>
        </div>
      </div>
    </section>
  );
}
