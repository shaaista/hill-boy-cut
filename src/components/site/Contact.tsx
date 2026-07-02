import Link from "next/link";
import { Icon, IconName } from "@/components/ui/Icon";

const ROWS: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "phone", label: "Appointments", value: "9366651921", href: "tel:9366651921" },
  { icon: "message", label: "Book via DM", value: "9402285491", href: "tel:9402285491" },
  { icon: "clock", label: "Hours", value: "Mon – Sat: 10:00 AM – 08:00 PM · Sun: Closed" },
  { icon: "card", label: "Payments", value: "PhonePe accepted · Price varies by location" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-background py-24">
      <div className="container-x grid gap-16 md:grid-cols-2">
        <div>
          <span className="eyebrow mb-4 block">Get in touch</span>
          <h2 className="font-serif text-[32px] leading-tight text-on-surface md:text-[38px]">Visit or book online</h2>
          <p className="mt-4 max-w-md text-on-surface-variant">
            DM us your location — our team confirms your slot and the final price for home visits.
          </p>

          <div className="mt-10 space-y-8">
            {ROWS.map((r) => (
              <div key={r.label} className="flex gap-5">
                <Icon name={r.icon} size={22} className="mt-1 flex-none text-primary" />
                <div>
                  <h4 className="label-sm mb-1.5 text-primary">{r.label}</h4>
                  {r.href ? (
                    <a href={r.href} className="text-lg text-on-surface hover:text-primary">
                      {r.value}
                    </a>
                  ) : (
                    <p className="text-[15px] text-on-surface">{r.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center border border-outline-variant bg-surface-1 p-10">
          <span className="font-serif text-2xl uppercase tracking-[0.2em] text-primary">Hills BoY Cut</span>
          <p className="mt-3 text-on-surface-variant">Keku Iranggaung</p>
          <p className="mt-8 font-serif text-[26px] leading-snug text-on-surface">
            Ready for a fresh look?
          </p>
          <p className="mt-2 text-on-surface-variant">Book your appointment in a few taps.</p>
          <Link href="/book" className="btn btn-primary mt-8 self-start">
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
