# Hills BoY Cut

A grooming/barber booking product — a **customer website** and an **admin dashboard** — built with
Next.js (App Router), TypeScript and Tailwind CSS.

Bookings made on the customer site are stored in the browser's `localStorage` and appear **instantly**
in the admin dashboard (same origin ⇒ shared storage, with live cross-tab sync).

## Design

Light, editorial luxury theme — white / near-black `#2d2d2d`, Libre Caslon Text (serif) headlines,
Hanken Grotesk (sans) body, uppercase wide-tracked labels, square bordered cards, dotted-leader price
menu, clean line icons. Fully responsive — mobile-first, works on phone and laptop.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

> Don't run `npm run build` while `npm run dev` is running — they share the `.next` folder.

## Routes

| Route | What |
| --- | --- |
| `/` | Customer home — hero, about, service menu, how it works, contact |
| `/book` | 6-step booking flow: details → address (live location + map) → services → notes → date → slot → confirmation |
| `/admin` | Dashboard — today / upcoming / revenue / completed + latest bookings |
| `/admin/bookings` | All bookings with filters + Complete / Cancel / View |
| `/admin/calendar` | Monthly calendar of appointments |
| `/admin/tasks` | Daily route sheet — Maps / Call / Complete |
| `/admin/slots` | Turn slots on/off, change timings, add/remove |
| `/admin/holidays` | Mark days off (Sundays always closed) |

## How the data works

- `src/lib/store.ts` — the single source of truth. localStorage-backed, SSR-safe, with an in-memory
  cache and a subscription mechanism.
- `src/lib/useStore.ts` — React hooks (`useBookings`, `useSlots`, `useHolidays`) via `useSyncExternalStore`.
- Slot availability is **real**: a slot is unavailable if it's disabled, the day is a Sunday or a marked
  holiday, or it's already booked for that date.
- Admin ⋮ menu → **Load demo bookings** seeds sample data; **Reset all data** clears everything.

## Business details (from the brand)

Men ₹699 · Women ₹1499 · Beard ₹199 · Pre-booking ₹99 · Home service ₹200 / 8 km · PhonePe accepted ·
Closed Sundays · Keku Iranggaung · 9366651921.
