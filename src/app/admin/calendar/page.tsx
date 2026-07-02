"use client";

import { useMemo, useState } from "react";
import { useBookings, useHolidays, useMounted } from "@/lib/useStore";
import { isSunday, toISO, todayISO } from "@/lib/store";
import { fmtDate, fmtLongDate } from "@/lib/format";
import { EmptyState, PageHead, StatusBadge, servicesLabel } from "@/components/admin/parts";
import { Icon } from "@/components/ui/Icon";
import type { Booking } from "@/lib/types";

type View = "month" | "week" | "day";

/* ---- date helpers ---- */
function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return toISO(new Date(y, m - 1, d + n));
}
function startOfWeek(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return toISO(addDaysDate(dt, -dt.getDay()));
}
function addDaysDate(dt: Date, n: number): Date {
  const c = new Date(dt);
  c.setDate(c.getDate() + n);
  return c;
}

export default function CalendarPage() {
  const bookings = useBookings();
  const holidays = useHolidays();
  const mounted = useMounted();
  const today = todayISO();

  const [view, setView] = useState<View>("month");
  const [cursor, setCursor] = useState(today);

  const byDate = useMemo(() => {
    const map: Record<string, Booking[]> = {};
    bookings
      .filter((b) => b.status !== "cancelled")
      .forEach((b) => {
        (map[b.date] ??= []).push(b);
      });
    Object.values(map).forEach((list) => list.sort((a, b) => a.slot.localeCompare(b.slot)));
    return map;
  }, [bookings]);
  const eventsOn = (iso: string) => (mounted ? byDate[iso] ?? [] : []);

  const step = (dir: number) => {
    if (view === "month") {
      const [y, m, d] = cursor.split("-").map(Number);
      setCursor(toISO(new Date(y, m - 1 + dir, Math.min(d, 28))));
    } else if (view === "week") {
      setCursor(addDays(cursor, dir * 7));
    } else {
      setCursor(addDays(cursor, dir));
    }
  };

  const title = useMemo(() => {
    if (view === "month") {
      const [y, m] = cursor.split("-").map(Number);
      return new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    }
    if (view === "week") {
      const s = startOfWeek(cursor);
      const e = addDays(s, 6);
      return `${fmtDate(s, { day: "numeric", month: "short" })} – ${fmtDate(e, { day: "numeric", month: "short", year: "numeric" })}`;
    }
    return fmtLongDate(cursor);
  }, [view, cursor]);

  const openDay = (iso: string) => {
    setCursor(iso);
    setView("day");
  };

  return (
    <>
      <PageHead title="Calendar" subtitle="Switch between month, week and day views." />

      {/* controls */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex border border-outline-variant bg-white">
          {(["month", "week", "day"] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={
                "label-xs px-4 py-2.5 capitalize transition " +
                (view === v ? "bg-primary text-white" : "text-on-surface-variant hover:text-primary")
              }
            >
              {v}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => step(-1)} className="grid h-10 w-10 place-items-center border border-outline-variant hover:border-primary" aria-label="Previous">
            <Icon name="chevronLeft" size={18} />
          </button>
          <b className="min-w-[190px] text-center text-[15px] font-semibold uppercase tracking-[0.06em]">{title}</b>
          <button onClick={() => step(1)} className="grid h-10 w-10 place-items-center border border-outline-variant hover:border-primary" aria-label="Next">
            <Icon name="chevronRight" size={18} />
          </button>
          <button onClick={() => setCursor(today)} className="label-xs ml-1 border border-outline-variant px-3 py-2.5 text-on-surface-variant hover:border-primary hover:text-primary">
            Today
          </button>
        </div>
      </div>

      {view === "month" && <MonthView cursor={cursor} today={today} holidays={holidays} eventsOn={eventsOn} onDay={openDay} />}
      {view === "week" && <WeekView cursor={cursor} today={today} holidays={holidays} eventsOn={eventsOn} onDay={openDay} />}
      {view === "day" && <DayView cursor={cursor} mounted={mounted} events={eventsOn(cursor)} />}

      <div className="mt-4 flex flex-wrap gap-5 text-xs text-on-surface-variant">
        <Legend cls="border-outline-variant bg-white" label="Upcoming" />
        <Legend cls="border-primary bg-primary" label="Completed" />
        <Legend cls="border-outline-variant bg-surface-2" label="Closed / holiday" />
      </div>
    </>
  );
}

/* ---------- Month ---------- */
function MonthView({
  cursor,
  today,
  holidays,
  eventsOn,
  onDay,
}: {
  cursor: string;
  today: string;
  holidays: string[];
  eventsOn: (iso: string) => Booking[];
  onDay: (iso: string) => void;
}) {
  const [y, m] = cursor.split("-").map(Number);
  const cells = useMemo(() => {
    const startDow = new Date(y, m - 1, 1).getDay();
    const daysIn = new Date(y, m, 0).getDate();
    const arr: (string | null)[] = [];
    for (let i = 0; i < startDow; i++) arr.push(null);
    for (let d = 1; d <= daysIn; d++) arr.push(`${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
    return arr;
  }, [y, m]);

  return (
    <div className="border border-outline-variant bg-white p-4">
      <div className="grid grid-cols-7 gap-1.5">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="label-xs py-1 text-center text-on-surface-variant">
            <span className="sm:hidden">{d[0]}</span>
            <span className="hidden sm:inline">{d}</span>
          </div>
        ))}
        {cells.map((iso, i) => {
          if (!iso) return <div key={i} />;
          const evs = eventsOn(iso);
          const off = isSunday(iso) || holidays.includes(iso);
          const isToday = iso === today;
          return (
            <button
              key={i}
              onClick={() => onDay(iso)}
              className={[
                "flex min-h-[56px] flex-col gap-0.5 border p-1 text-left text-xs transition hover:border-primary sm:min-h-[72px] sm:p-1.5",
                isToday ? "border-primary ring-1 ring-primary" : "border-outline-variant",
                off ? "bg-surface-2" : "bg-white",
              ].join(" ")}
            >
              <span className="label-xs text-on-surface-variant">{Number(iso.slice(-2))}</span>
              {evs.slice(0, 3).map((b) => (
                <EventChip key={b.id} b={b} />
              ))}
              {evs.length > 3 && <span className="text-[10px] text-on-surface-variant">+{evs.length - 3} more</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Week ---------- */
function WeekView({
  cursor,
  today,
  holidays,
  eventsOn,
  onDay,
}: {
  cursor: string;
  today: string;
  holidays: string[];
  eventsOn: (iso: string) => Booking[];
  onDay: (iso: string) => void;
}) {
  const start = startOfWeek(cursor);
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  return (
    <div className="grid gap-2 sm:grid-cols-7">
      {days.map((iso) => {
        const evs = eventsOn(iso);
        const off = isSunday(iso) || holidays.includes(iso);
        const isToday = iso === today;
        return (
          <div key={iso} className={"flex flex-col border sm:min-h-[220px] " + (isToday ? "border-primary" : "border-outline-variant") + (off ? " bg-surface-2" : " bg-white")}>
            <button onClick={() => onDay(iso)} className={"border-b px-3 py-2 text-left transition hover:bg-surface-1 " + (isToday ? "border-primary" : "border-outline-variant")}>
              <div className="label-xs text-on-surface-variant">{fmtDate(iso, { weekday: "short" })}</div>
              <div className={"font-serif text-lg " + (isToday ? "text-primary" : "text-on-surface")}>{Number(iso.slice(-2))}</div>
            </button>
            <div className="flex flex-1 flex-col gap-1 p-2">
              {evs.length === 0 ? (
                <span className="text-[11px] text-on-surface-variant/60">{off ? "Closed" : "—"}</span>
              ) : (
                evs.map((b) => <EventChip key={b.id} b={b} full />)
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Day ---------- */
function DayView({ cursor, mounted, events }: { cursor: string; mounted: boolean; events: Booking[] }) {
  if (!mounted) return null;
  if (events.length === 0)
    return <EmptyState icon="calendar" title="No appointments" hint={`Nothing scheduled for ${fmtLongDate(cursor)}.`} />;
  return (
    <div className="space-y-3">
      {events.map((b) => (
        <div key={b.id} className="flex gap-4 border border-outline-variant bg-white p-4">
          <div className="w-[64px] flex-none border-r border-outline-variant pr-3 text-center">
            <b className="block font-serif text-[17px] leading-tight text-primary">{b.slot.split(" ")[0]}</b>
            <span className="label-xs text-on-surface-variant">{b.slot.split(" ")[1]}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <b className="text-[16px] font-semibold text-on-surface">{b.name}</b>
              <StatusBadge status={b.status} />
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[13px] text-on-surface-variant">
              <Icon name="mapPin" size={14} /> {b.address.summary || b.address.area || "—"}
            </div>
            <div className="mt-1 text-[13px] text-on-surface">{servicesLabel(b.services)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EventChip({ b, full }: { b: Booking; full?: boolean }) {
  return (
    <span
      title={`${b.slot} — ${b.name}`}
      className={
        "truncate border px-1 py-0.5 leading-tight " +
        (full ? "text-[11px]" : "text-[9px] sm:text-[10px] ") +
        (b.status === "completed" ? " border-primary bg-primary text-white" : " border-outline-variant text-on-surface")
      }
    >
      {b.slot.replace(":00", "")} {b.name.split(" ")[0]}
    </span>
  );
}

function Legend({ cls, label }: { cls: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={"inline-block h-3 w-3 border " + cls} />
      {label}
    </span>
  );
}
