import type {
  Booking,
  BookingStatus,
  NewBookingInput,
  Service,
  ServiceId,
  Slot,
  SlotState,
} from "./types";

/* ============================================================
   Hills BoY Cut — shared data store (localStorage)
   - SSR-safe: falls back to in-memory defaults on the server
   - In-memory cache keeps stable references for useSyncExternalStore
   - Notifies subscribers + reacts to cross-tab `storage` events
   ============================================================ */

const KEYS = {
  bookings: "hbc_bookings",
  slots: "hbc_slots",
  holidays: "hbc_holidays",
  seeded: "hbc_seeded_v1",
} as const;

export const SERVICES: Service[] = [
  { id: "men", name: "Haircut for Men", price: 699, emoji: "💈", blurb: "Fresh cuts, fades & classic styles" },
  { id: "women", name: "Haircut for Women", price: 1499, emoji: "💇‍♀️", blurb: "Cuts, layers & styling" },
  { id: "beard", name: "Beard", price: 199, emoji: "🧔", blurb: "Shaping, trim & clean lines" },
];

export const PREBOOK_FEE = 99;
const DEFAULT_SLOTS: Slot[] = [
  { time: "10:00 AM", enabled: true },
  { time: "1:00 PM", enabled: true },
  { time: "4:00 PM", enabled: true },
];

const isBrowser = typeof window !== "undefined";

/* ---------- in-memory cache (stable references) ---------- */
type Cache = { bookings: Booking[]; slots: Slot[]; holidays: string[] };
let cache: Cache = { bookings: [], slots: DEFAULT_SLOTS, holidays: [] };
let hydrated = false;

function readKey<T>(key: string, fallback: T): T {
  if (!isBrowser) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function hydrate() {
  if (!isBrowser || hydrated) return;
  cache = {
    bookings: readKey<Booking[]>(KEYS.bookings, []),
    slots: readKey<Slot[]>(KEYS.slots, DEFAULT_SLOTS),
    holidays: readKey<string[]>(KEYS.holidays, []),
  };
  hydrated = true;
}

/* ---------- subscriptions ---------- */
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}
export function subscribe(cb: () => void): () => void {
  hydrate();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

if (isBrowser) {
  window.addEventListener("storage", (e) => {
    if (!e.key || !e.key.startsWith("hbc_")) return;
    hydrated = false;
    hydrate();
    emit();
  });
}

function persist<K extends keyof Cache>(key: K, storageKey: string, value: Cache[K]) {
  cache = { ...cache, [key]: value };
  if (isBrowser) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      /* ignore quota / privacy errors */
    }
  }
  emit();
}

/* ---------- snapshots (for useSyncExternalStore) ---------- */
export function getBookings(): Booking[] {
  hydrate();
  return cache.bookings;
}
export function getSlots(): Slot[] {
  hydrate();
  return cache.slots;
}
export function getHolidays(): string[] {
  hydrate();
  return cache.holidays;
}

/* ---------- services ---------- */
export function getService(id: ServiceId): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}
export function priceFor(ids: ServiceId[]): number {
  return ids.reduce((sum, id) => sum + (getService(id)?.price ?? 0), 0);
}

/* ---------- date helpers ---------- */
export function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
export function todayISO(): string {
  return toISO(new Date());
}
export function isSunday(iso: string): boolean {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12).getDay() === 0;
}
export function isHoliday(iso: string): boolean {
  return getHolidays().includes(iso);
}

/* ---------- bookings ---------- */
function uid(): string {
  return "HBC" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
}

export function addBooking(input: NewBookingInput): Booking {
  const booking: Booking = {
    id: uid(),
    name: input.name,
    phone: input.phone,
    address: input.address,
    services: input.services,
    notes: input.notes,
    date: input.date,
    slot: input.slot,
    total: priceFor(input.services),
    status: "upcoming",
    createdAt: new Date().toISOString(),
  };
  persist("bookings", KEYS.bookings, [...getBookings(), booking]);
  return booking;
}

export function setStatus(id: string, status: BookingStatus): void {
  persist(
    "bookings",
    KEYS.bookings,
    getBookings().map((b) => (b.id === id ? { ...b, status } : b))
  );
}

export function deleteBooking(id: string): void {
  persist(
    "bookings",
    KEYS.bookings,
    getBookings().filter((b) => b.id !== id)
  );
}

function activeBookings(): Booking[] {
  return getBookings().filter((b) => b.status !== "cancelled");
}

/* ---------- slots config ---------- */
export function setSlots(slots: Slot[]): void {
  persist("slots", KEYS.slots, slots);
}

/* ---------- holidays ---------- */
export function toggleHoliday(iso: string): void {
  const list = getHolidays();
  const next = list.includes(iso) ? list.filter((d) => d !== iso) : [...list, iso].sort();
  persist("holidays", KEYS.holidays, next);
}

/* ---------- availability ---------- */
export function slotAvailability(iso: string): SlotState[] {
  const sunday = isSunday(iso);
  const holiday = isHoliday(iso);
  const taken = new Set(activeBookings().filter((b) => b.date === iso).map((b) => b.slot));
  return getSlots().map((s) => {
    const booked = taken.has(s.time);
    let reason: SlotState["reason"] = null;
    if (!s.enabled) reason = "closed";
    else if (sunday) reason = "sunday";
    else if (holiday) reason = "holiday";
    else if (booked) reason = "booked";
    return { time: s.time, enabled: s.enabled, booked, available: reason === null, reason };
  });
}

export function dayIsBookable(iso: string): boolean {
  if (isSunday(iso) || isHoliday(iso)) return false;
  return slotAvailability(iso).some((s) => s.available);
}

/* ---------- demo seed / reset ---------- */
export function seedDemo(force = false): void {
  if (!isBrowser) return;
  if (!force && window.localStorage.getItem(KEYS.seeded)) return;

  const base = new Date();
  const plus = (n: number) => {
    const d = new Date(base);
    d.setDate(d.getDate() + n);
    return toISO(d);
  };
  const mk = (
    name: string,
    phone: string,
    area: string,
    services: ServiceId[],
    date: string,
    slot: string,
    status: BookingStatus
  ): Booking => ({
    id: uid(),
    name,
    phone,
    address: { flat: "", landmark: "", area, summary: area, lat: null, lng: null },
    services,
    notes: "",
    date,
    slot,
    total: priceFor(services),
    status,
    createdAt: new Date().toISOString(),
  });

  const demo: Booking[] = [
    mk("Rahul Sharma", "9876543210", "HSR Layout, Sector 2", ["men", "beard"], plus(0), "10:00 AM", "upcoming"),
    mk("Priya Nair", "9812345678", "Koramangala 5th Block", ["women"], plus(0), "1:00 PM", "upcoming"),
    mk("Arjun Mehta", "9900112233", "Indiranagar 100ft Rd", ["men"], plus(1), "4:00 PM", "upcoming"),
    mk("Sneha Reddy", "9856231470", "BTM Layout 2nd Stage", ["women", "beard"], plus(2), "10:00 AM", "upcoming"),
    mk("Vikram Singh", "9765432109", "Whitefield", ["men", "beard"], plus(-1), "1:00 PM", "completed"),
    mk("Karan Patel", "9723456781", "Jayanagar 4th Block", ["men"], plus(-2), "10:00 AM", "completed"),
  ];

  cache = { ...cache, bookings: demo };
  window.localStorage.setItem(KEYS.bookings, JSON.stringify(demo));
  window.localStorage.setItem(KEYS.seeded, "1");
  emit();
}

export function resetAll(): void {
  if (!isBrowser) return;
  [KEYS.bookings, KEYS.slots, KEYS.holidays, KEYS.seeded].forEach((k) =>
    window.localStorage.removeItem(k)
  );
  hydrated = false;
  hydrate();
  emit();
}
