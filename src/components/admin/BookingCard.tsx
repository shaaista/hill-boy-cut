"use client";

import { useState } from "react";
import { setStatus } from "@/lib/store";
import { fmtLongDate, fmtMoney } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import type { Booking } from "@/lib/types";
import { Avatar, ServiceTags, StatusBadge, mapsHref, servicesLabel } from "./parts";

export default function BookingCard({ booking: b }: { booking: Booking }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4 border border-outline-variant bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={b.name} />
          <div>
            <b className="text-[16px] font-semibold text-on-surface">{b.name}</b>
            <div className="label-xs mt-0.5 text-on-surface-variant">
              {fmtLongDate(b.date)} · {b.slot}
            </div>
          </div>
        </div>
        <StatusBadge status={b.status} />
      </div>

      <div className="space-y-1.5 text-[13px]">
        <Row k="Where" v={b.address.summary || b.address.area || "—"} />
        <Row k="Phone" v={b.phone} />
      </div>

      <ServiceTags services={b.services} />

      <div className="flex items-center justify-between border-t border-outline-variant pt-3">
        <span className="font-serif text-xl text-primary">{fmtMoney(b.total)}</span>
        <button onClick={() => setOpen(true)} className="label-xs border border-outline-variant px-3 py-2 text-on-surface-variant hover:border-primary hover:text-primary">
          View
        </button>
      </div>

      {b.status === "upcoming" && (
        <div className="flex gap-2.5">
          <button onClick={() => setStatus(b.id, "completed")} className="btn btn-primary flex-1 px-3 py-2.5">
            <Icon name="check" size={15} /> Complete
          </button>
          <button onClick={() => setStatus(b.id, "cancelled")} className="btn flex-1 border border-error px-3 py-2.5 text-error hover:bg-error-container">
            <Icon name="x" size={15} /> Cancel
          </button>
        </div>
      )}
      {b.status === "cancelled" && (
        <button onClick={() => setStatus(b.id, "upcoming")} className="btn btn-quiet w-full px-3 py-2.5">
          <Icon name="refresh" size={15} /> Restore
        </button>
      )}

      {open && <DetailModal booking={b} onClose={() => setOpen(false)} />}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-2 text-on-surface-variant">
      <span className="label-xs w-[64px] flex-none pt-0.5">{k}</span>
      <span className="min-w-0 text-on-surface">{v}</span>
    </div>
  );
}

function DetailModal({ booking: b, onClose }: { booking: Booking; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-md overflow-auto border border-outline-variant bg-white" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
          <h3 className="label-sm text-primary">Booking · {b.id}</h3>
          <button onClick={onClose} className="text-on-surface-variant hover:text-primary" aria-label="Close">
            <Icon name="x" size={20} />
          </button>
        </div>
        <div className="px-5 py-2">
          <MRow k="Name" v={b.name} />
          <MRow k="Phone" v={b.phone} />
          <MRow k="Status" v={b.status} />
          <MRow k="Date" v={fmtLongDate(b.date)} />
          <MRow k="Slot" v={b.slot} />
          <MRow k="Services" v={servicesLabel(b.services)} />
          <MRow k="Total" v={fmtMoney(b.total)} />
          <MRow k="Flat / House" v={b.address.flat || "—"} />
          <MRow k="Landmark" v={b.address.landmark || "—"} />
          <MRow k="Area" v={b.address.area || "—"} />
          {b.notes && <MRow k="Notes" v={b.notes} />}
        </div>
        <div className="flex gap-2.5 px-5 pb-5 pt-3">
          <a href={mapsHref(b)} target="_blank" rel="noreferrer" className="btn btn-primary flex-1 px-3 py-3">
            <Icon name="mapPin" size={15} /> Open Maps
          </a>
          <a href={`tel:${b.phone}`} className="btn btn-outline flex-1 px-3 py-3">
            <Icon name="phone" size={15} /> Call
          </a>
        </div>
      </div>
    </div>
  );
}

function MRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-dashed border-outline-variant py-2.5 text-sm last:border-none">
      <span className="label-xs flex-none pt-0.5 text-on-surface-variant">{k}</span>
      <span className="text-right font-medium capitalize text-on-surface">{v}</span>
    </div>
  );
}
