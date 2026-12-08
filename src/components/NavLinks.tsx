"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, callLink } from "@/config/site";

export default function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <nav className="hidden flex-1 justify-center gap-6 text-sm font-medium md:flex">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={isActive(n.href) ? "font-semibold text-leaf underline decoration-yolk decoration-2 underline-offset-8" : "hover:text-leaf"}
          >
            {n.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="মেনু"
        className="ml-auto rounded-lg border border-earth/20 px-3 py-2 text-lg leading-none md:hidden"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-earth/10 bg-cream shadow-lg md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 ${isActive(n.href) ? "bg-sand font-semibold text-leaf" : ""}`}
              >
                {n.label}
              </Link>
            ))}
            <a href={callLink} className="mt-2 rounded-full bg-leaf px-4 py-3 text-center font-semibold text-white">
              📞 কল করুন
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
