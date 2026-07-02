"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import LocationPicker, { LocatedResult } from "./LocationPicker";
import {
  SERVICES,
  addBooking,
  dayIsBookable,
  isHoliday,
  isSunday,
  priceFor,
  slotAvailability,
  todayISO,
} from "@/lib/store";
import { fmtLongDate, fmtMoney } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import type { Address, Booking, ServiceId } from "@/lib/types";

const TOTAL = 6;
const SECTIONS = ["Details", "Location", "Services", "Notes", "Date", "Slot"];

interface FormState {
  name: string;
  phone: string;
  address: Address;
  services: ServiceId[];
  notes: string;
  date: string | null;
  slot: string | null;
}

const emptyForm = (): FormState => ({
  name: "",
  phone: "",
  address: { flat: "", landmark: "", area: "", full: "", lat: null, lng: null },
  services: [],
  notes: "",
  date: null,
  slot: null,
});

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState("");
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const patch = (p: Partial<FormState>) => setForm((f) => ({ ...f, ...p }));
  const patchAddr = (p: Partial<Address>) => setForm((f) => ({ ...f, address: { ...f.address, ...p } }));
  const total = priceFor(form.services);

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (step === 1) {
      if (!form.name.trim()) e.name = "Please enter your name";
      if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit number";
    }
    if (step === 2) {
      if (!form.address.flat.trim()) e.flat = "Required";
      if (!form.address.area.trim()) e.area = "Required";
    }
    setErrors(e);
    if (step === 3 && form.services.length === 0) return void setBanner("Select at least one service."), false;
    if (step === 5 && !form.date) return void setBanner("Please pick a date."), false;
    if (step === 6 && !form.slot) return void setBanner("Please choose an available slot."), false;
    setBanner("");
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validate()) return;
    if (step < TOTAL) setStep(step + 1);
    else submit();
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function back() {
    setBanner("");
    if (step > 1) setStep(step - 1);
  }

  function submit() {
    if (!form.date || !form.slot) return;
    const stillFree = slotAvailability(form.date).some((s) => s.time === form.slot && s.available);
    if (!stillFree) {
      setBanner("Sorry — that slot was just taken. Please choose another.");
      setStep(6);
      setForm((f) => ({ ...f, slot: null }));
      return;
    }
    const address: Address = {
      ...form.address,
      summary: [form.address.flat, form.address.landmark, form.address.area].filter(Boolean).join(", "),
    };
    const booking = addBooking({
      name: form.name.trim(),
      phone: form.phone,
      address,
      services: form.services,
      notes: form.notes.trim(),
      date: form.date,
      slot: form.slot,
    });
    setConfirmed(booking);
  }

  function reset() {
    setForm(emptyForm());
    setErrors({});
    setBanner("");
    setStep(1);
    setConfirmed(null);
  }

  if (confirmed) return <Success booking={confirmed} onAgain={reset} />;

  return (
    <div className="w-full max-w-2xl">
      {/* progress */}
      <div className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <span className="label-sm text-primary">
            Step {String(step).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
          </span>
          <span className="label-sm text-on-surface-variant">{SECTIONS[step - 1]}</span>
        </div>
        <div className="relative h-px w-full bg-outline-variant">
          <div className="absolute h-px bg-primary transition-all duration-500" style={{ width: `${((step - 1) / (TOTAL - 1)) * 100}%` }} />
          <div className="absolute top-1/2 flex w-full -translate-y-1/2 justify-between">
            {Array.from({ length: TOTAL }).map((_, i) => (
              <span
                key={i}
                className={
                  "h-2.5 w-2.5 rounded-full border-2 border-white transition-colors " +
                  (i < step ? "bg-primary" : "bg-outline-variant")
                }
              />
            ))}
          </div>
        </div>
      </div>

      {banner && (
        <div className="mb-6 border border-error/30 bg-error-container px-4 py-3 text-sm font-medium text-error">
          {banner}
        </div>
      )}

      <div className="animate-fadeUp">
        {step === 1 && (
          <Section title="The client ritual" sub="Please provide your details so we can confirm your appointment.">
            <Field label="Full name" error={errors.name}>
              <input
                className="field-line uppercase"
                placeholder="ALEXANDER VANCE"
                value={form.name}
                onChange={(e) => patch({ name: e.target.value })}
              />
            </Field>
            <Field label="Mobile number" error={errors.phone}>
              <input
                className="field-line"
                inputMode="numeric"
                maxLength={10}
                placeholder="000 000 0000"
                value={form.phone}
                onChange={(e) => patch({ phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
              />
            </Field>
          </Section>
        )}

        {step === 2 && (
          <Section title="Service destination" sub="Where shall we perform the craft? GPS isn't always exact — please confirm the fields below.">
            <LocationPicker
              lat={form.address.lat}
              lng={form.address.lng}
              onLocated={(r: LocatedResult) =>
                patchAddr({
                  lat: r.lat,
                  lng: r.lng,
                  full: r.full,
                  area: form.address.area || r.area || "",
                  landmark: form.address.landmark || r.landmark || "",
                })
              }
            />
            <div className="mt-2 space-y-6">
              <Field label="Flat / House number" error={errors.flat}>
                <input className="field-line" placeholder="SUITE 402" value={form.address.flat} onChange={(e) => patchAddr({ flat: e.target.value })} />
              </Field>
              <Field label="Landmark">
                <input className="field-line" placeholder="NEAR HSR BDA COMPLEX" value={form.address.landmark} onChange={(e) => patchAddr({ landmark: e.target.value })} />
              </Field>
              <Field label="Area / Locality" error={errors.area}>
                <input className="field-line" placeholder="HSR LAYOUT, SECTOR 2" value={form.address.area} onChange={(e) => patchAddr({ area: e.target.value })} />
              </Field>
            </div>
          </Section>
        )}

        {step === 3 && (
          <Section title="Select services" sub="Choose one or more services for your appointment.">
            <div className="space-y-3">
              {SERVICES.map((s) => {
                const on = form.services.includes(s.id);
                return (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() =>
                      patch({ services: on ? form.services.filter((x) => x !== s.id) : [...form.services, s.id] })
                    }
                    className={
                      "flex w-full items-center justify-between border bg-white px-5 py-5 text-left transition " +
                      (on ? "border-primary" : "border-outline-variant hover:border-outline")
                    }
                  >
                    <div className="flex items-center gap-5">
                      <span
                        className={
                          "grid h-6 w-6 flex-none place-items-center border transition " +
                          (on ? "border-primary bg-primary text-white" : "border-outline")
                        }
                      >
                        {on && <Icon name="check" size={15} strokeWidth={2.4} />}
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[17px] font-semibold tracking-[0.02em] text-on-surface">{s.name}</span>
                        <span className="label-xs mt-1 text-on-surface-variant">{s.blurb}</span>
                      </span>
                    </div>
                    <span className="font-serif text-xl text-primary">{fmtMoney(s.price)}</span>
                  </button>
                );
              })}
            </div>

            {form.services.length > 0 && (
              <div className="mt-6 border border-outline-variant bg-surface-1 p-6">
                {form.services.map((id) => {
                  const s = SERVICES.find((x) => x.id === id)!;
                  return (
                    <div key={id} className="dotted-leader py-1.5 text-sm">
                      <span className="text-on-surface-variant">{s.name}</span>
                      <span className="text-on-surface">{fmtMoney(s.price)}</span>
                    </div>
                  );
                })}
                <div className="mt-3 flex items-baseline justify-between border-t border-outline-variant pt-3">
                  <span className="label-sm text-on-surface-variant">Total</span>
                  <b className="font-serif text-2xl text-primary">{fmtMoney(total)}</b>
                </div>
              </div>
            )}
          </Section>
        )}

        {step === 4 && (
          <Section title="Additional notes" sub="Optional — allergies, style references, parking info, etc.">
            <Field label="Notes (optional)">
              <textarea
                className="field-line resize-none"
                rows={5}
                placeholder="Please call when you reach the gate."
                value={form.notes}
                onChange={(e) => patch({ notes: e.target.value })}
              />
            </Field>
          </Section>
        )}

        {step === 5 && (
          <Section title="Choose a date" sub="We're closed on Sundays and marked holidays.">
            <WizardCalendar selected={form.date} onSelect={(iso) => patch({ date: iso, slot: null })} />
          </Section>
        )}

        {step === 6 && form.date && (
          <Section title="Choose a slot" sub={`For ${fmtLongDate(form.date)}`}>
            <SlotPicker date={form.date} selected={form.slot} onSelect={(t) => patch({ slot: t })} />
          </Section>
        )}
      </div>

      {/* footer */}
      <div className="mt-10 flex gap-4">
        {step > 1 && (
          <button onClick={back} className="btn btn-quiet flex-1">
            Back
          </button>
        )}
        <button onClick={next} className="btn btn-primary flex-[2]">
          {step === TOTAL ? "Confirm Booking" : "Continue"}
        </button>
      </div>
    </div>
  );
}

/* ---------- sub components ---------- */

function Section({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-serif text-[28px] leading-tight text-primary md:text-[32px]">{title}</h2>
        <p className="mt-2 max-w-lg text-on-surface-variant">{sub}</p>
      </div>
      <div className="card-elevated bg-white p-6 md:p-10">{children}</div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 last:mb-0">
      <label className="field-label">{label}</label>
      {children}
      {error && <div className="mt-2 text-xs font-medium uppercase tracking-wide text-error">{error}</div>}
    </div>
  );
}

function WizardCalendar({ selected, onSelect }: { selected: string | null; onSelect: (iso: string) => void }) {
  const now = new Date();
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const today = todayISO();

  const cells = useMemo(() => {
    const startDow = new Date(view.y, view.m, 1).getDay();
    const daysIn = new Date(view.y, view.m + 1, 0).getDate();
    const arr: (string | null)[] = [];
    for (let i = 0; i < startDow; i++) arr.push(null);
    for (let d = 1; d <= daysIn; d++)
      arr.push(`${view.y}-${String(view.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
    return arr;
  }, [view]);

  const monthName = new Date(view.y, view.m, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const shift = (dir: number) => {
    const d = new Date(view.y, view.m + dir, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <button onClick={() => shift(-1)} className="grid h-10 w-10 place-items-center border border-outline-variant hover:border-primary" aria-label="Previous month">
          <Icon name="chevronLeft" size={18} />
        </button>
        <b className="text-[15px] font-semibold uppercase tracking-[0.08em]">{monthName}</b>
        <button onClick={() => shift(1)} className="grid h-10 w-10 place-items-center border border-outline-variant hover:border-primary" aria-label="Next month">
          <Icon name="chevronRight" size={18} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="label-xs py-1 text-center text-on-surface-variant">
            {d}
          </div>
        ))}
        {cells.map((iso, i) => {
          if (!iso) return <div key={i} />;
          const past = iso < today;
          const off = isSunday(iso) || isHoliday(iso);
          const disabled = past || !dayIsBookable(iso);
          const isSel = iso === selected;
          const isToday = iso === today;
          const day = Number(iso.slice(-2));
          return (
            <button
              key={i}
              disabled={disabled}
              onClick={() => onSelect(iso)}
              className={[
                "relative grid aspect-square place-items-center border text-sm transition",
                isSel ? "border-primary bg-primary font-semibold text-white" : "border-transparent",
                !isSel && !disabled ? "hover:border-primary" : "",
                disabled ? "cursor-not-allowed text-outline-variant" : "text-on-surface",
                off && !isSel ? "text-outline-variant line-through" : "",
              ].join(" ")}
            >
              {day}
              {isToday && <span className={"absolute bottom-1 h-1 w-1 rounded-full " + (isSel ? "bg-white" : "bg-primary")} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SlotPicker({ date, selected, onSelect }: { date: string; selected: string | null; onSelect: (t: string) => void }) {
  const slots = slotAvailability(date).filter((s) => s.enabled);
  if (slots.length === 0)
    return <div className="border border-outline-variant bg-surface-1 p-8 text-center text-on-surface-variant">No slots are open for this day. Please pick another date.</div>;
  const label = (r: string | null) => (r === "booked" ? "Booked" : "Closed");
  return (
    <div className="space-y-3">
      {slots.map((s) => {
        const on = selected === s.time;
        return (
          <button
            key={s.time}
            disabled={!s.available}
            onClick={() => onSelect(s.time)}
            className={[
              "flex w-full items-center justify-between border bg-white px-5 py-5 text-[17px] font-semibold transition",
              on ? "border-primary" : "border-outline-variant",
              s.available ? "hover:border-primary" : "cursor-not-allowed bg-surface-1 text-outline",
            ].join(" ")}
          >
            <span>{s.time}</span>
            <span className={"label-xs " + (s.available ? "text-primary" : "text-error")}>
              {s.available ? "Available" : label(s.reason)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Success({ booking, onAgain }: { booking: Booking; onAgain: () => void }) {
  const svc = booking.services.map((id) => SERVICES.find((s) => s.id === id)?.name).join(" + ");
  return (
    <div className="w-full max-w-2xl">
      <div className="card-elevated bg-white p-8 text-center md:p-14">
        <div className="mx-auto mb-6 grid h-20 w-20 animate-pop place-items-center rounded-full border border-primary text-primary">
          <Icon name="check" size={34} strokeWidth={1.6} />
        </div>
        <span className="label-sm text-on-surface-variant">Booking Confirmed</span>
        <h2 className="mt-2 font-serif text-[30px] text-primary">Thank you, {booking.name}.</h2>
        <p className="mx-auto mt-3 max-w-md text-on-surface-variant">
          We&apos;ve received your appointment and will contact you shortly to confirm.
        </p>

        <div className="mx-auto mt-8 max-w-md border border-outline-variant p-6 text-left">
          <Recap k="Services" v={svc} />
          <Recap k="Date" v={fmtLongDate(booking.date)} />
          <Recap k="Slot" v={booking.slot} />
          <Recap k="Where" v={booking.address.summary || booking.address.area || "—"} />
          <Recap k="Total" v={fmtMoney(booking.total)} />
        </div>
        <p className="label-xs mt-4 text-on-surface-variant">Booking ID — {booking.id}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button onClick={onAgain} className="btn btn-quiet flex-1">
            Book Another
          </button>
          <Link href="/" className="btn btn-primary flex-1">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function Recap({ k, v }: { k: string; v: string }) {
  return (
    <div className="dotted-leader py-2 text-sm">
      <span className="label-xs text-on-surface-variant">{k}</span>
      <span className="font-medium text-on-surface">{v}</span>
    </div>
  );
}
