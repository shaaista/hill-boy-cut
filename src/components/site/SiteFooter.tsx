import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-lowest pb-24 pt-12 md:pb-12">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <span className="font-serif text-lg uppercase tracking-[0.22em] text-primary">Hills BoY Cut</span>
        <div className="flex flex-wrap justify-center gap-8">
          <a href="#services" className="label-sm text-on-surface-variant underline decoration-1 underline-offset-4 hover:text-primary">
            Services
          </a>
          <a href="#how" className="label-sm text-on-surface-variant underline decoration-1 underline-offset-4 hover:text-primary">
            How it works
          </a>
          <a href="#contact" className="label-sm text-on-surface-variant underline decoration-1 underline-offset-4 hover:text-primary">
            Contact
          </a>
          <Link href="/admin" className="label-sm text-on-surface-variant underline decoration-1 underline-offset-4 hover:text-primary">
            Admin
          </Link>
        </div>
        <p className="label-xs text-on-surface-variant">© 2026 Hills BoY Cut</p>
      </div>
    </footer>
  );
}
