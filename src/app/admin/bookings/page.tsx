"use client";

import { useState } from "react";
import { useBookings, useMounted } from "@/lib/useStore";
import { todayISO } from "@/lib/store";
import BookingCard from "@/components/admin/BookingCard";
import { EmptyState, PageHead } from "@/components/admin/parts";
import type { Booking } from "@/lib/types";

const FILTERS = ["All", "Today", "Upcoming", "Completed", "Cancelled"] as const;
type Filter = (typeof FILTERS)[number];

function withFilter(b: Booking, f: Filter, today: string) {
  if (f === "Today") return b.date === today && b.status !== "cancelled";
  if (f === "Upcoming") return b.status === "upcoming";
  if (f === "Completed") return b.status === "completed";
  if (f === "Cancelled") return b.status === "cancelled";
  return true;
}

export default function BookingsPage() {
  const bookings = useBookings();
  const mounted = useMounted();
  const [filter, setFilter] = useState<Filter>("All");
  const today = todayISO();

  const list = bookings
    .filter((b) => withFilter(b, filter, today))
    .sort((a, b) => (a.date === b.date ? a.slot.localeCompare(b.slot) : a.date < b.date ? 1 : -1));

  const count = (f: Filter) => (f === "All" ? bookings.length : bookings.filter((b) => withFilter(b, f, today)).length);

  return (
    <>
      <PageHead title="Bookings" subtitle="Every appointment in one place." />

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={
              "label-xs whitespace-nowrap border px-4 py-2.5 transition " +
              (filter === f ? "border-primary bg-primary text-white" : "border-outline-variant bg-white text-on-surface-variant hover:border-primary")
            }
          >
            {f}
            {mounted && <span className="ml-1.5 opacity-70">{count(f)}</span>}
          </button>
        ))}
      </div>

      {!mounted ? null : list.length === 0 ? (
        <EmptyState icon="clipboard" title="Nothing here yet" hint="Bookings from the customer site appear here instantly." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </div>
      )}
    </>
  );
}
