"use client";

import { useBookings, useMounted } from "@/lib/useStore";
import { setStatus, todayISO } from "@/lib/store";
import { fmtLongDate } from "@/lib/format";
import { EmptyState, PageHead, mapsHref, servicesLabel } from "@/components/admin/parts";
import { Icon } from "@/components/ui/Icon";
import type { Booking } from "@/lib/types";

export default function TasksPage() {
  const bookings = useBookings();
  const mounted = useMounted();
  const today = todayISO();

  const active = bookings
    .filter((b) => b.status !== "cancelled")
    .sort((a, b) => (a.date === b.date ? a.slot.localeCompare(b.slot) : a.date < b.date ? -1 : 1));

  const pending = active.filter((b) => b.status === "upcoming").length;

  // group by date, keeping ascending order
  const groups: { date: string; items: Booking[] }[] = [];
  for (const b of active) {
    const g = groups.find((x) => x.date === b.date);
    if (g) g.items.push(b);
    else groups.push({ date: b.date, items: [b] });
  }

  return (
    <>
      <PageHead title="Tasks" subtitle="Every appointment on your schedule — navigate, call or complete." />

      <div className="mb-5 flex flex-wrap gap-3">
        <Metric value={mounted ? active.length : "—"} label="Total tasks" />
        <Metric value={mounted ? pending : "—"} label="Pending" />
        <Metric value={mounted ? active.length - pending : "—"} label="Completed" />
      </div>

      {!mounted ? null : groups.length === 0 ? (
        <EmptyState icon="navigation" title="No tasks yet" hint="Bookings from the customer site show up here as tasks." />
      ) : (
        <div className="space-y-8">
          {groups.map((g) => (
            <div key={g.date}>
              <div className="mb-3 flex items-center gap-3">
                <h2 className="label-sm text-primary">{fmtLongDate(g.date)}</h2>
                {g.date === today && <span className="label-xs border border-primary bg-primary px-2 py-0.5 text-white">Today</span>}
                {g.date < today && <span className="label-xs text-on-surface-variant">Past</span>}
                <span className="h-px flex-1 bg-outline-variant" />
                <span className="label-xs text-on-surface-variant">{g.items.length}</span>
              </div>
              <div className="space-y-3">
                {g.items.map((b) => (
                  <TaskCard key={b.id} booking={b} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Metric({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex-1 border border-outline-variant bg-white px-4 py-3">
      <b className="block font-serif text-2xl leading-none text-primary">{value}</b>
      <span className="label-xs mt-1.5 block text-on-surface-variant">{label}</span>
    </div>
  );
}

function TaskCard({ booking: b }: { booking: Booking }) {
  const done = b.status === "completed";
  return (
    <div className={"flex gap-4 border border-outline-variant bg-white p-5 border-l-4 border-l-primary " + (done ? "opacity-70" : "")}>
      <div className="w-[62px] flex-none text-center">
        <b className="block font-serif text-[18px] leading-tight text-primary">{b.slot.split(" ")[0]}</b>
        <span className="label-xs text-on-surface-variant">{b.slot.split(" ")[1]}</span>
      </div>

      <div className="min-w-0 flex-1">
        <b className="text-[16px] font-semibold text-on-surface">{b.name}</b>
        <div className="my-1 flex items-center gap-1.5 text-[13px] text-on-surface-variant">
          <Icon name="mapPin" size={14} /> {b.address.summary || b.address.area || "—"}
        </div>
        <div className="mb-3 text-[13px] text-on-surface">{servicesLabel(b.services)}</div>

        <div className="flex flex-wrap gap-2">
          <a href={mapsHref(b)} target="_blank" rel="noreferrer" className="btn flex-1 border border-outline-variant px-3 py-2.5 text-on-surface-variant hover:border-primary hover:text-primary">
            <Icon name="mapPin" size={14} /> Maps
          </a>
          <a href={`tel:${b.phone}`} className="btn flex-1 border border-outline-variant px-3 py-2.5 text-on-surface-variant hover:border-primary hover:text-primary">
            <Icon name="phone" size={14} /> Call
          </a>
          {done ? (
            <span className="btn flex-1 border border-primary bg-primary px-3 py-2.5 text-white">Completed</span>
          ) : (
            <button onClick={() => setStatus(b.id, "completed")} className="btn btn-primary flex-1 px-3 py-2.5">
              <Icon name="check" size={14} /> Complete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
