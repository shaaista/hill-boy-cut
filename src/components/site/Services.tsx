import Link from "next/link";

const LEFT = [
  { name: "Haircut for Men", desc: "Scissor or clipper cut & styling", price: "₹699" },
  { name: "Haircut for Women", desc: "Cut, layers & finishing", price: "₹1499" },
  { name: "Beard", desc: "Shaping, trim & clean lines", price: "₹199" },
];
const RIGHT = [
  { name: "Home Service", desc: "We travel to you", price: "₹200 / 8 km" },
  { name: "Pre-booking Fee", desc: "To confirm home visits", price: "₹99" },
  { name: "PhonePe", desc: "Accepted for all payments", price: "UPI" },
];

function Item({ name, desc, price }: { name: string; desc: string; price: string }) {
  return (
    <div className="dotted-leader">
      <div className="flex flex-col">
        <span className="text-[18px] font-semibold tracking-[0.02em] text-on-surface">{name.toUpperCase()}</span>
        <span className="label-xs mt-1 text-on-surface-variant">{desc}</span>
      </div>
      <span className="whitespace-nowrap font-serif text-xl text-primary">{price}</span>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-surface-lowest py-24">
      <div className="container-x">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-[32px] uppercase tracking-[0.12em] text-on-surface md:text-[38px]">
            The Service Menu
          </h2>
          <div className="mx-auto mt-4 h-px w-20 bg-primary" />
          <p className="mx-auto mt-5 max-w-lg text-on-surface-variant">
            Transparent pricing. Prices may vary slightly for home visits based on your location.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-x-20 gap-y-10 md:grid-cols-2">
          <div className="space-y-9">
            {LEFT.map((s) => (
              <Item key={s.name} {...s} />
            ))}
          </div>
          <div className="space-y-9">
            {RIGHT.map((s) => (
              <Item key={s.name} {...s} />
            ))}
          </div>
        </div>

        <p className="mt-16 text-center text-[13px] uppercase tracking-[0.1em] text-on-surface-variant">
          Note — No appointments on Sunday
        </p>
        <div className="mt-8 text-center">
          <Link href="/book" className="btn btn-primary">
            Book Your Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
