"use client";

import { useSlots, useMounted } from "@/lib/useStore";
import { setSlots } from "@/lib/store";
import { PageHead } from "@/components/admin/parts";
import { Icon } from "@/components/ui/Icon";
import type { Slot } from "@/lib/types";

function to24(t12: string): string {
  const [time, ap] = t12.split(" ");
  const [hStr, mStr] = time.split(":");
  let h = Number(hStr);
  const m = Number(mStr);
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
function to12(t24: string): string {
  const [h, m] = t24.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
}

export default function SlotsPage() {
  const slots = useSlots();
  const mounted = useMounted();
  const update = (next: Slot[]) => setSlots(next);

  const toggle = (i: number) => update(slots.map((s, idx) => (idx === i ? { ...s, enabled: !s.enabled } : s)));
  const changeTime = (i: number, val: string) => {
    if (!val) return;
    update(slots.map((s, idx) => (idx === i ? { ...s, time: to12(val) } : s)));
  };
  const remove = (i: number) => update(slots.filter((_, idx) => idx !== i));
  const add = () => update([...slots, { time: "12:00 PM", enabled: true }]);

  return (
    <>
      <PageHead title="Slot Management" subtitle="Turn slots on or off and adjust your timings." />

      <div className="mb-4 max-w-xl border border-outline-variant bg-white p-4 text-[13px] text-on-surface-variant">
        Disabled slots and changed timings apply instantly to the customer booking page.
      </div>

      <div className="mb-6 flex max-w-xl items-center justify-between border border-outline-variant bg-white p-4">
        <div>
          <div className="label-xs text-on-surface-variant">Weekly closed day</div>
          <div className="mt-0.5 text-[15px] font-semibold text-on-surface">Sundays</div>
        </div>
        <span className="label-xs border border-error px-2.5 py-1 text-error">Closed by default</span>
      </div>

      <div className="label-xs mb-3 max-w-xl text-on-surface-variant">Daily time slots</div>

      <div className="grid max-w-xl gap-3">
        {!mounted
          ? null
          : slots.map((s, i) => (
              <div key={i} className={"flex items-center gap-3 border border-outline-variant bg-white p-4 " + (s.enabled ? "" : "opacity-60")}>
                <Toggle checked={s.enabled} onChange={() => toggle(i)} />
                <input type="time" value={to24(s.time)} onChange={(e) => changeTime(i, e.target.value)} className="flex-1 border border-outline-variant px-3 py-2.5" />
                <span className="label-xs w-[80px] text-right text-on-surface-variant">{s.time}</span>
                <button onClick={() => remove(i)} className="grid h-10 w-10 place-items-center text-error hover:bg-error-container" aria-label="Delete slot">
                  <Icon name="trash" size={18} />
                </button>
              </div>
            ))}

        <button onClick={add} className="btn btn-primary mt-1 self-start">
          <Icon name="plus" size={16} /> Add slot
        </button>
      </div>
    </>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={
        "inline-flex h-6 w-11 flex-none items-center rounded-full p-0.5 transition-colors duration-200 " +
        (checked ? "justify-end bg-primary" : "justify-start bg-[#c7c4bf]")
      }
    >
      <span className="h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.35)]" />
    </button>
  );
}
