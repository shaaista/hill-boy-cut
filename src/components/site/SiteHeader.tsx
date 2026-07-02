"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed top-0 left-0 z-50 w-full border-b transition-colors " +
        (scrolled
          ? "border-outline-variant bg-white/95 backdrop-blur-md"
          : "border-transparent bg-white/70 backdrop-blur-sm")
      }
    >
      <div className="container-x flex h-20 items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            className="text-primary md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <Icon name={open ? "x" : "menu"} size={24} />
          </button>
          <Link href="/" className="whitespace-nowrap font-serif text-[15px] uppercase tracking-[0.1em] text-primary sm:text-xl sm:tracking-[0.25em] md:text-2xl">
            Hills BoY Cut
          </Link>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="label-md text-on-surface-variant transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="label-xs flex items-center gap-1.5 border border-outline-variant px-3 py-2 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
          >
            <Icon name="grid" size={14} /> Admin
          </Link>
          <Link href="/book" className="btn btn-primary px-6 py-3">
            Book
          </Link>
        </nav>

        {/* tiny admin shortcut — visible on mobile too */}
        <Link
          href="/admin"
          className="label-xs flex items-center gap-1 border border-outline-variant px-2.5 py-1.5 text-on-surface-variant hover:border-primary hover:text-primary md:hidden"
        >
          <Icon name="grid" size={13} /> Admin
        </Link>
      </div>

      {open && (
        <nav className="border-t border-outline-variant bg-white md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="label-md block border-b border-outline-variant px-5 py-4 text-on-surface-variant"
            >
              {l.label}
            </a>
          ))}
          <div className="p-5">
            <Link href="/book" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Book Appointment
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
