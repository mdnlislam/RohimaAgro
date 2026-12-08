import { Suspense } from "react";
import Link from "next/link";
import { FARM_NAME, callLink } from "@/config/site";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-earth/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-leaf">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-lg text-white">🥚</span>
          {FARM_NAME}
        </Link>
        <Suspense fallback={<div className="flex-1" />}>
          <NavLinks />
        </Suspense>
        <a
          href={callLink}
          className="hidden rounded-full bg-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-dark sm:inline-block"
        >
          📞 কল করুন
        </a>
      </div>
    </header>
  );
}
