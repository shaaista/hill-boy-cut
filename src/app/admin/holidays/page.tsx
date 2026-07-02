"use client";

import { useMemo, useState } from "react";
import { useHolidays, useMounted } from "@/lib/useStore";
import { isSunday, toggleHoliday, todayISO } from "@/lib/store";
import { fmtLongDate } from "@/lib/format";
import { EmptyState, PageHead } from "@/components/admin/parts";
import { Icon } from "@/components/ui/Icon";

export default function HolidaysPage() {
  const holidays = useHolidays();
  const mounted = useMounted();
  const now = new Date();
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const today = todayISO();

  const cells = useMemo(() => {
    const startDow = new Date(view.y, view.m, 1).getDay();
    const daysIn = new Date(view.y, view.m + 1, 0).getDate();
    const arr: (string | null)[] = [];
    for (let i = 0; i < startDow; i++) arr.push(null);
    for (let d = 1; d <= daysIn; d++) arr.push(`${view.y}-${String(view.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
    return arr;
  }, [view]);

  const monthName = new Date(view.y, view.m, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const shift = (dir: number) => {
    const d = new Date(view.y, view.m + dir, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };
  const sorted = [...holidays].filter((d) => d >= today).sort();

  return (
    <>
      <PageHead title="Holidays" subtitle="Mark days off — customers can't book on these dates." />

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="border border-outline-variant bg-white p-4">
          <div className="mb-4 flex items-center justify-between">
            <button onClick={() => shift(-1)} className="grid h-10 w-10 place-items-center border border-outline-variant hover:border-primary">
              <Icon name="chevronLeft" size={18} />
            </button>
            <b className="text-[15px] font-semibold uppercase tracking-[0.08em]">{monthName}</b>
            <button onClick={() => shift(1)} className="grid h-10 w-10 place-items-center border border-outline-variant hover:border-primary">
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
              const day = Number(iso.slice(-2));
              const past = iso < today;
              const sun = isSunday(iso);
              const holiday = mounted && holidays.includes(iso);
              return (
                <button
                  key={i}
                  disabled={past || sun}
                  onClick={() => toggleHoliday(iso)}
                  className={[
                    "grid aspect-square place-items-center border text-sm transition",
                    holiday ? "border-error bg-error-container font-semibold text-error" : "border-outline-variant",
                    past || sun ? "cursor-not-allowed text-outline-variant" : "hover:border-primary",
                    sun && !holiday ? "line-through" : "",
                  ].join(" ")}
                  title={sun ? "Sundays are always closed" : undefined}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-on-surface-variant">Tap a date to mark it off. Sundays are always closed.</p>
        </div>

        <div>
          <h2 className="label-sm mb-3 text-primary">Upcoming days off</h2>
          {!mounted ? null : sorted.length === 0 ? (
            <EmptyState icon="umbrella" title="No days off marked" hint="Tap dates on the calendar to add holidays." />
          ) : (
            <div className="grid gap-2.5">
              {sorted.map((iso) => (
                <div key={iso} className="flex items-center justify-between border border-outline-variant bg-white p-4">
                  <div>
                    <b className="text-[15px] font-semibold text-on-surface">{fmtLongDate(iso)}</b>
                    <div className="label-xs mt-0.5 text-on-surface-variant">Closed — no bookings</div>
                  </div>
                  <button onClick={() => toggleHoliday(iso)} className="grid h-9 w-9 place-items-center text-error hover:bg-error-container" aria-label="Remove holiday">
                    <Icon name="x" size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
