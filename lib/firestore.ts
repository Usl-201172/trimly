import { collection, doc, getDocs, getDoc, query, where, orderBy, onSnapshot, Unsubscribe } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import type { Barber } from "./mockData";

// אמת/שקר - האם יש חיבור אמיתי
export const hasFirebase = () => isFirebaseConfigured && !!db;

// מבנה document ב-Firestore: barbers/{id}
export type BarberDoc = {
  name: string;
  image: string;
  rating: number;
  reviews: number;
  distanceValue: number; // ק"מ כמספר למיון
  distance: string; // "1.2 ק״מ"
  eta: string;
  price: number;
  experience: string;
  area: string;
  bio: string;
  services: { id: string; name: string; price: number; duration: number }[];
  portfolio: string[];
  available: boolean;
  verified: boolean;
  createdAt?: number;
};

export async function fetchBarbers(): Promise<Barber[]> {
  if (!hasFirebase() || !db) return [];
  try {
    const q = query(collection(db, "barbers"), where("verified", "==", true), orderBy("rating", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return [];
    return snap.docs.map((d) => {
      const data = d.data() as BarberDoc;
      return {
        id: d.id,
        name: data.name,
        image: data.image,
        rating: data.rating,
        reviews: data.reviews,
        distance: data.distance,
        eta: data.eta,
        price: data.price,
        experience: data.experience,
        area: data.area,
        bio: data.bio,
        services: data.services as any,
        portfolio: data.portfolio,
        available: data.available,
      } as Barber;
    });
  } catch (e) {
    console.warn("[Firestore] fetchBarbers error, אולי אין אינדקס או collection ריקה:", e);
    // fallback ניסיון בלי orderBy/where
    try {
      const snap2 = await getDocs(collection(db!, "barbers"));
      return snap2.docs.map((d) => ({ id: d.id, ...(d.data() as any) } as Barber));
    } catch (e2) {
      console.error(e2);
      return [];
    }
  }
}

export async function fetchBarberById(id: string): Promise<Barber | null> {
  if (!hasFirebase() || !db) return null;
  try {
    const snap = await getDoc(doc(db, "barbers", id));
    if (!snap.exists()) return null;
    const data = snap.data() as BarberDoc;
    return { id: snap.id, ...data } as unknown as Barber;
  } catch {
    return null;
  }
}

export function subscribeBarbers(cb: (barbers: Barber[]) => void): Unsubscribe | null {
  if (!hasFirebase() || !db) return null;
  try {
    const q = query(collection(db, "barbers"), where("verified", "==", true));
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) } as Barber));
        cb(list);
      },
      (err) => {
        console.warn("subscribeBarbers error", err);
        cb([]);
      }
    );
  } catch {
    return null;
  }
}
