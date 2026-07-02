"use client";

import Link from "next/link";
import { useBookings, useMounted } from "@/lib/useStore";
import { todayISO } from "@/lib/store";
import { fmtMoney } from "@/lib/format";
import BookingCard from "@/components/admin/BookingCard";
import { EmptyState, PageHead } from "@/components/admin/parts";
import { Icon, IconName } from "@/components/ui/Icon";

export default function DashboardPage() {
  const bookings = useBookings();
  const mounted = useMounted();
  const today = todayISO();

  const active = bookings.filter((b) => b.status !== "cancelled");
  const todays = active.filter((b) => b.date === today);
  const upcoming = bookings.filter((b) => b.status === "upcoming" && b.date >= today);
  const completed = bookings.filter((b) => b.status === "completed");
  const revenue = completed.reduce((sum, b) => sum + b.total, 0);

  const stats: { icon: IconName; value: string | number; label: string }[] = [
    { icon: "calendar", value: mounted ? todays.length : "—", label: "Today's appointments" },
    { icon: "clock", value: mounted ? upcoming.length : "—", label: "Upcoming appointments" },
    { icon: "wallet", value: mounted ? fmtMoney(revenue) : "—", label: "Revenue (completed)" },
    { icon: "checkCircle", value: mounted ? completed.length : "—", label: "Completed appointments" },
  ];

  const recent = [...bookings].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)).slice(0, 6);

  return (
    <>
      <PageHead title="Dashboard" subtitle="A quick pulse of your day." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border border-outline-variant bg-white p-5">
            <div className="mb-4 grid h-10 w-10 place-items-center border border-outline-variant text-primary">
              <Icon name={s.icon} size={18} />
            </div>
            <b className="block font-serif text-[30px] leading-none text-primary">{s.value}</b>
            <span className="label-xs mt-2 block text-on-surface-variant">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="mb-4 mt-9 flex items-center justify-between">
        <h2 className="label-sm text-primary">Latest bookings</h2>
        <Link href="/admin/bookings" className="label-xs text-on-surface-variant hover:text-primary">
          View all →
        </Link>
      </div>

      {!mounted ? null : recent.length === 0 ? (
        <EmptyState icon="calendar" title="No bookings yet" hint="Make a booking on the customer site, or use the menu to load demo data." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recent.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </div>
      )}
    </>
  );
}
