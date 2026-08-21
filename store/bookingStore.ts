import { create } from "zustand";

export type BookingStatus = "searching" | "confirmed" | "on_the_way" | "arrived" | "in_progress" | "completed";

export type Booking = {
  id: string;
  barberId: string;
  barberName: string;
  barberImage: string;
  serviceId: string;
  serviceName: string;
  price: number;
  date: string;
  time: string;
  address: string;
  notes?: string;
  tip?: number;
  paymentMethod?: "card" | "apple" | "google";
  status: BookingStatus;
  createdAt: number;
};

export type PendingBooking = Omit<Booking, "id" | "status" | "createdAt">;

type BookingState = {
  bookings: Booking[];
  currentBooking: Booking | null;
  pendingBooking: PendingBooking | null;
  setPendingBooking: (p: PendingBooking | null) => void;
  addBooking: (b: Booking) => void;
  updateStatus: (id: string, status: BookingStatus) => void;
  addTip: (id: string, tip: number) => void;
  setCurrent: (b: Booking | null) => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  bookings: [],
  currentBooking: null,
  pendingBooking: null,
  setPendingBooking: (pendingBooking) => set({ pendingBooking }),
  addBooking: (b) => set((s) => ({ bookings: [b, ...s.bookings], currentBooking: b })),
  updateStatus: (id, status) =>
    set((s) => ({
      bookings: s.bookings.map((x) => (x.id === id ? { ...x, status } : x)),
      currentBooking: s.currentBooking?.id === id ? { ...s.currentBooking, status } : s.currentBooking,
    })),
  addTip: (id, tip) =>
    set((s) => ({
      bookings: s.bookings.map((x) => (x.id === id ? { ...x, tip } : x)),
      currentBooking: s.currentBooking?.id === id ? { ...s.currentBooking, tip } : s.currentBooking,
    })),
  setCurrent: (currentBooking) => set({ currentBooking }),
}));
