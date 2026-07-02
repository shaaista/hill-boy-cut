"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { resetAll, seedDemo } from "@/lib/store";
import { Icon, IconName } from "@/components/ui/Icon";

const NAV: { href: string; label: string; short: string; icon: IconName }[] = [
  { href: "/admin", label: "Dashboard", short: "Home", icon: "grid" },
  { href: "/admin/bookings", label: "Bookings", short: "Bookings", icon: "clipboard" },
  { href: "/admin/calendar", label: "Calendar", short: "Calendar", icon: "calendar" },
  { href: "/admin/tasks", label: "Tasks", short: "Tasks", icon: "navigation" },
  { href: "/admin/slots", label: "Slots", short: "Slots", icon: "clock" },
  { href: "/admin/holidays", label: "Holidays", short: "Days", icon: "umbrella" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <div className="flex min-h-screen flex-col bg-surface-1">
      {/* top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline-variant bg-white px-5">
        <Link href="/admin" className="flex items-baseline gap-2.5">
          <span className="font-serif text-lg uppercase tracking-[0.22em] text-primary">Hills BoY Cut</span>
          <span className="label-xs hidden text-on-surface-variant sm:inline">Admin</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/" className="label-xs hidden border border-outline-variant px-3 py-2 text-on-surface-variant hover:border-primary hover:text-primary sm:inline">
            View site
          </Link>
          <div className="relative" ref={menuRef}>
            <button onClick={() => setMenuOpen((v) => !v)} className="grid h-10 w-10 place-items-center text-primary hover:bg-surface-2" aria-label="Menu">
              <Icon name="more" size={20} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-12 min-w-[210px] border border-outline-variant bg-white shadow-card">
                <button onClick={() => { seedDemo(true); setMenuOpen(false); }} className="label-sm flex w-full items-center gap-2.5 px-4 py-3.5 text-left text-on-surface hover:bg-surface-1">
                  <Icon name="refresh" size={16} /> Load demo bookings
                </button>
                <Link href="/" className="label-sm flex w-full items-center gap-2.5 border-t border-outline-variant px-4 py-3.5 text-left text-on-surface hover:bg-surface-1 sm:hidden">
                  <Icon name="arrowRight" size={16} /> View customer site
                </Link>
                <button
                  onClick={() => { if (confirm("Clear ALL bookings, slots and holidays? This cannot be undone.")) { resetAll(); setMenuOpen(false); } }}
                  className="label-sm flex w-full items-center gap-2.5 border-t border-outline-variant px-4 py-3.5 text-left text-error hover:bg-surface-1"
                >
                  <Icon name="trash" size={16} /> Reset all data
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* sidebar */}
        <aside className="hidden w-56 flex-none border-r border-outline-variant bg-white p-3 md:block">
          <p className="label-xs px-3 py-3 text-on-surface-variant">Menu</p>
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={
                  "mb-0.5 flex items-center gap-3 border-l-2 px-4 py-3 text-[13px] font-medium uppercase tracking-[0.06em] transition " +
                  (active
                    ? "border-primary bg-surface-2 text-primary"
                    : "border-transparent text-on-surface-variant hover:bg-surface-1 hover:text-primary")
                }
              >
                <Icon name={n.icon} size={18} />
                {n.label}
              </Link>
            );
          })}
        </aside>

        <main className="min-w-0 flex-1 px-5 pb-24 pt-6 md:px-10 md:pb-10 md:pt-8">{children}</main>
      </div>

      {/* bottom nav (mobile) */}
      <nav className="fixed bottom-0 left-0 z-30 flex w-full justify-around border-t border-outline-variant bg-white pb-[env(safe-area-inset-bottom)] pt-2 md:hidden">
        {NAV.map((n) => {
          const active = isActive(n.href);
          return (
            <Link key={n.href} href={n.href} className={"flex flex-1 flex-col items-center gap-1 py-1 " + (active ? "text-primary" : "text-on-surface-variant")}>
              <Icon name={n.icon} size={20} />
              <span className="text-[9px] font-semibold uppercase tracking-[0.02em]">{n.short}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
