// סקריפט זריעה חד-פעמי ל-Firestore - הרץ פעם אחת אחרי חיבור Firebase
// שימוש: npx expo run:seed או העתק ל-node script
// כרגע מוכן להרצה ידנית מהקונסולה או מכפתור אדמין

import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const SEED_BARBERS = [
  {
    id: "barber_avi",
    name: "אבי כהן",
    image: "https://i.pravatar.cc/400?img=15",
    rating: 4.9,
    reviews: 120,
    distance: "1.2 ק״מ",
    distanceValue: 1.2,
    eta: "25 דק׳",
    price: 120,
    experience: "10 שנות ניסיון",
    area: "תל אביב והסביבה",
    bio: "מאסטר ספר המתמחה ב-Fades וזקן. מגיע עד הבית.",
    services: [
      { id: "haircut", name: "תספורת", price: 120, duration: 45 },
      { id: "beard", name: "זקן", price: 80, duration: 30 },
      { id: "combo", name: "תספורת + זקן", price: 180, duration: 75 },
    ],
    portfolio: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    ],
    available: true,
    verified: true,
  },
  {
    id: "barber_daniel",
    name: "דניאל מזרחי",
    image: "https://i.pravatar.cc/400?img=20",
    rating: 4.8,
    reviews: 85,
    distance: "2.5 ק״מ",
    distanceValue: 2.5,
    eta: "40 דק׳",
    price: 150,
    area: "רמת גן",
    experience: "7 שנות ניסיון",
    bio: "סגנון אורבני, תספורות מודרניות.",
    services: [
      { id: "haircut", name: "תספורת", price: 150, duration: 45 },
      { id: "beard", name: "זקן", price: 80, duration: 30 },
    ],
    portfolio: ["https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400"],
    available: true,
    verified: true,
  },
];

export async function seedBarbersToFirestore() {
  if (!db) throw new Error("Firebase לא מחובר");
  for (const b of SEED_BARBERS) {
    await setDoc(doc(db, "barbers", b.id), { ...b, createdAt: Date.now() });
  }
  console.log("Seed done -", SEED_BARBERS.length, "barbers");
}
