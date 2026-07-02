import { Icon, IconName } from "@/components/ui/Icon";

const STEPS: { n: string; icon: IconName; t: string; d: string }[] = [
  { n: "01", icon: "calendar", t: "Book", d: "Choose your services, date and an available slot through our online booking." },
  { n: "02", icon: "navigation", t: "We Arrive", d: "Share your location and we come to your door — on time, fully equipped." },
  { n: "03", icon: "scissors", t: "Groom", d: "The ritual of refinement begins. Walk away as the sharpest version of yourself." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-surface-1 py-24">
      <div className="container-x">
        <div className="mb-16 text-center">
          <span className="eyebrow mb-3 block">Simple &amp; Fast</span>
          <h2 className="font-serif text-[32px] uppercase tracking-[0.12em] text-on-surface md:text-[38px]">
            How It Works
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="card bg-white p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-primary">
                <Icon name={s.icon} size={26} className="text-primary" />
              </div>
              <div className="label-xs text-on-surface-variant">Step {s.n}</div>
              <h3 className="mb-3 mt-1 text-lg font-semibold uppercase tracking-[0.08em] text-on-surface">{s.t}</h3>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
