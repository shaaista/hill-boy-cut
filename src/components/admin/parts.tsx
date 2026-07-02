"use client";

import { SERVICES } from "@/lib/store";
import { initials } from "@/lib/format";
import { Icon, IconName } from "@/components/ui/Icon";
import type { Booking, BookingStatus, ServiceId } from "@/lib/types";

export function PageHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h1 className="font-serif text-[28px] text-primary md:text-[34px]">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-on-surface-variant">{subtitle}</p>}
    </div>
  );
}

const STATUS_STYLES: Record<BookingStatus, string> = {
  upcoming: "border-outline text-on-surface-variant",
  completed: "border-primary bg-primary text-white",
  cancelled: "border-error text-error",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span className={"label-xs whitespace-nowrap border px-2.5 py-1 " + STATUS_STYLES[status]}>{status}</span>
  );
}

export function Avatar({ name }: { name: string }) {
  return (
    <span className="grid h-11 w-11 flex-none place-items-center rounded-full border border-outline-variant bg-surface-1 font-serif text-base text-primary">
      {initials(name) || "?"}
    </span>
  );
}

export function ServiceTags({ services }: { services: ServiceId[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {services.map((id) => {
        const s = SERVICES.find((x) => x.id === id);
        return (
          <span key={id} className="label-xs border border-outline-variant px-2.5 py-1 text-on-surface-variant">
            {s?.name}
          </span>
        );
      })}
    </div>
  );
}

export function EmptyState({ icon, title, hint }: { icon: IconName; title: string; hint?: string }) {
  return (
    <div className="border border-dashed border-outline-variant bg-white px-5 py-14 text-center">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center border border-outline-variant text-on-surface-variant">
        <Icon name={icon} size={24} />
      </div>
      <p className="font-serif text-lg text-primary">{title}</p>
      {hint && <p className="mx-auto mt-1.5 max-w-sm text-sm text-on-surface-variant">{hint}</p>}
    </div>
  );
}

export function servicesLabel(services: ServiceId[]): string {
  return services.map((id) => SERVICES.find((s) => s.id === id)?.name).filter(Boolean).join(" + ");
}

export function mapsHref(b: Booking): string {
  if (b.address.lat != null && b.address.lng != null) {
    return `https://www.google.com/maps/search/?api=1&query=${b.address.lat},${b.address.lng}`;
  }
  const q = encodeURIComponent(b.address.summary || b.address.area || "");
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
