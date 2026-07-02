"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getBookings, getHolidays, getSlots, subscribe } from "./store";
import type { Booking, Slot } from "./types";

const EMPTY_BOOKINGS: Booking[] = [];
const EMPTY_SLOTS: Slot[] = [];
const EMPTY_HOLIDAYS: string[] = [];

export function useBookings(): Booking[] {
  return useSyncExternalStore(subscribe, getBookings, () => EMPTY_BOOKINGS);
}

export function useSlots(): Slot[] {
  return useSyncExternalStore(subscribe, getSlots, () => EMPTY_SLOTS);
}

export function useHolidays(): string[] {
  return useSyncExternalStore(subscribe, getHolidays, () => EMPTY_HOLIDAYS);
}

/** True once the component has mounted on the client (avoids hydration flashes). */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
