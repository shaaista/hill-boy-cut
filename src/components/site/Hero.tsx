import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-surface-1 pt-20">
      {/* faint editorial texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(45,45,45,.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,45,45,.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="container-x relative z-10 w-full py-16">
        <div className="max-w-3xl">
          <span className="eyebrow mb-6 block text-on-surface-variant">Barber · Beard · Home Service</span>
          <h1 className="font-serif text-[10.5vw] font-bold leading-[0.98] tracking-tight text-primary sm:text-6xl md:text-[5.4rem]">
            STYLE THAT
            <br />
            SPEAKS
            <br />
            CONFIDENCE.
          </h1>
          <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-on-surface-variant md:text-lg">
            A modern grooming studio where craftsmanship meets precision. Sharp cuts, clean beards and
            salon-grade care — at the chair or at your door.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/book" className="btn btn-primary">
              Book Appointment
            </Link>
            <a href="#services" className="btn btn-outline">
              View Price List
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-outline-variant pt-8">
            <Stat value="1.2K+" label="Happy clients" />
            <Divider />
            <Stat value="5.0" label="Average rating" />
            <Divider />
            <Stat value="7 Days" label="A week*" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-2xl text-primary">{value}</div>
      <div className="label-xs mt-0.5 text-on-surface-variant">{label}</div>
    </div>
  );
}

function Divider() {
  return <span className="hidden h-8 w-px bg-outline-variant sm:block" />;
}
