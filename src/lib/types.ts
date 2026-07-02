export type ServiceId = "men" | "women" | "beard";

export interface Service {
  id: ServiceId;
  name: string;
  price: number;
  emoji: string;
  blurb: string;
}

export interface Address {
  flat: string;
  landmark: string;
  area: string;
  full?: string;
  lat?: number | null;
  lng?: number | null;
  summary?: string;
}

export type BookingStatus = "upcoming" | "completed" | "cancelled";

export interface Booking {
  id: string;
  name: string;
  phone: string;
  address: Address;
  services: ServiceId[];
  notes: string;
  date: string; // YYYY-MM-DD
  slot: string; // "10:00 AM"
  total: number;
  status: BookingStatus;
  createdAt: string;
}

export interface Slot {
  time: string;
  enabled: boolean;
}

export interface SlotState {
  time: string;
  enabled: boolean;
  booked: boolean;
  available: boolean;
  reason: null | "closed" | "sunday" | "holiday" | "booked";
}

export interface NewBookingInput {
  name: string;
  phone: string;
  address: Address;
  services: ServiceId[];
  notes: string;
  date: string;
  slot: string;
}
