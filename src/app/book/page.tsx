import Link from "next/link";
import BookingWizard from "@/components/booking/BookingWizard";

export const metadata = {
  title: "Book an Appointment — Hills BoY Cut",
};

export default function BookPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-1">
      <header className="fixed top-0 left-0 z-50 w-full border-b border-outline-variant bg-white/90 backdrop-blur-md">
        <div className="container-x flex h-20 items-center justify-between">
          <Link href="/" className="font-serif text-xl uppercase tracking-[0.25em] text-primary">
            Hills BoY Cut
          </Link>
          <Link href="/" className="label-sm text-on-surface-variant hover:text-primary">
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="container-x flex flex-1 justify-center px-5 pb-20 pt-32">
        <BookingWizard />
      </main>
    </div>
  );
}
