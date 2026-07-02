import Link from "next/link";
import { Icon, IconName } from "@/components/ui/Icon";

const TABS: { href: string; label: string; icon: IconName; primary?: boolean }[] = [
  { href: "#top", label: "Home", icon: "home" },
  { href: "#services", label: "Services", icon: "scissors" },
  { href: "/book", label: "Book", icon: "calendar", primary: true },
  { href: "#contact", label: "Contact", icon: "phone" },
];

export default function MobileTabBar() {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex h-16 w-full items-center justify-around border-t border-outline-variant bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      {TABS.map((t) =>
        t.href.startsWith("/") ? (
          <Link key={t.label} href={t.href} className="flex flex-col items-center gap-1 text-primary">
            <Icon name={t.icon} size={22} />
            <span className="label-xs">{t.label}</span>
          </Link>
        ) : (
          <a key={t.label} href={t.href} className="flex flex-col items-center gap-1 text-on-surface-variant">
            <Icon name={t.icon} size={22} />
            <span className="label-xs">{t.label}</span>
          </a>
        )
      )}
    </nav>
  );
}
