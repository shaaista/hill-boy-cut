const POINTS = [
  "Skilled, hygienic and on-time service",
  "At-home visits — ₹200 per every 8 km from our location",
  "Easy online booking with live slot selection",
];

const STATS = [
  { n: "1.2K+", l: "Happy clients" },
  { n: "5.0", l: "Average rating" },
  { n: "03", l: "Signature services" },
  { n: "07", l: "Days a week*" },
];

export default function About() {
  return (
    <section id="about" className="bg-background py-24">
      <div className="container-x grid items-center gap-16 md:grid-cols-2">
        <div>
          <span className="eyebrow mb-4 block">Our Heritage</span>
          <h2 className="font-serif text-[32px] leading-tight text-on-surface md:text-[38px]">
            Meticulous detail. Timeless results.
          </h2>
          <p className="mt-6 leading-relaxed text-on-surface-variant">
            Hills BoY Cut is a modern grooming studio led by <span className="text-primary">Keku Iranggaung</span>.
            We combine old-world barbering with modern precision — every line sharp, every visit personal.
            Whether you come to us or we come to you, the standard never changes.
          </p>

          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-4">
                <span className="mt-2 h-1.5 w-1.5 flex-none bg-primary" />
                <span className="text-[15px] text-on-surface">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-l-2 border-primary py-2 pl-6">
            <p className="font-serif text-xl italic text-primary">
              &ldquo;Precision is the only true mark of a gentleman.&rdquo;
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 border border-outline-variant">
          {STATS.map((s, i) => (
            <div
              key={s.l}
              className={
                "p-8 " +
                (i % 2 === 0 ? "border-r border-outline-variant " : "") +
                (i < 2 ? "border-b border-outline-variant" : "")
              }
            >
              <div className="font-serif text-4xl text-primary">{s.n}</div>
              <div className="label-xs mt-2 text-on-surface-variant">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
