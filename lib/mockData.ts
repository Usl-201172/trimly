export type Service = {
  id: string;
  name: string;
  duration: number; // דקות
  price: number;
  description?: string;
  icon?: string;
};

export type Barber = {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviews: number;
  distance: string;
  eta: string;
  price: number;
  experience: string;
  area: string;
  bio: string;
  services: Service[];
  portfolio: string[];
  available: boolean;
};

export const SERVICES: Service[] = [
  { id: "haircut", name: "תספורת", duration: 45, price: 120, description: "תספורת מלאה, כולל חפיפה ועיצוב סופי", icon: "content_cut" },
  { id: "beard", name: "זקן", duration: 30, price: 80, description: "קיצוץ, סידור קווים עם תער ומריחת שמן מזין", icon: "face" },
  { id: "combo", name: "תספורת + זקן", duration: 75, price: 180, description: "חבילה משולבת למראה מושלם", icon: "face_retouching_natural" },
];

export const BARBERS: Barber[] = [
  {
    id: "1",
    name: "אבי כהן",
    image: "https://i.pravatar.cc/400?img=15",
    rating: 4.9,
    reviews: 120,
    distance: "1.2 ק״מ",
    eta: "25 דק׳",
    price: 120,
    experience: "10 שנות ניסיון",
    area: "תל אביב והסביבה",
    bio: "מאסטר ספר מקצועי המתמחה בדירוגים חדים (Fades), עיצוב זקן קלאסי ומודרני. מגיע עד הבית לחווית פרימיום.",
    services: SERVICES,
    portfolio: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400",
    ],
    available: true,
  },
  {
    id: "2",
    name: "דניאל מזרחי",
    image: "https://i.pravatar.cc/400?img=20",
    rating: 4.8,
    reviews: 85,
    distance: "2.5 ק״מ",
    eta: "40 דק׳",
    price: 150,
    experience: "7 שנות ניסיון",
    area: "רמת גן - תל אביב",
    bio: "ספר אומן עם סטייל אורבני, מתמחה בתספורות מודרניות וצבע.",
    services: SERVICES,
    portfolio: [
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400",
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400",
    ],
    available: true,
  },
  {
    id: "3",
    name: "יוסי כהן",
    image: "https://i.pravatar.cc/400?img=32",
    rating: 4.7,
    reviews: 210,
    distance: "3.0 ק״מ",
    eta: "זמין מחר",
    price: 100,
    experience: "12 שנות ניסיון",
    area: "גבעתיים",
    bio: "ותיק בתחום, שירות אדיב ומדויק.",
    services: SERVICES,
    portfolio: ["https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400"],
    available: false,
  },
  {
    id: "4",
    name: "דוד לוי",
    image: "https://i.pravatar.cc/400?img=8",
    rating: 4.9,
    reviews: 98,
    distance: "0.8 ק״מ",
    eta: "15 דק׳",
    price: 130,
    experience: "8 שנות ניסיון",
    area: "תל אביב מרכז",
    bio: "ספר פרימיום, מגיע עם עמדה ניידת מלאה.",
    services: SERVICES,
    portfolio: ["https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400"],
    available: true,
  },
];

export const ADDRESSES = [
  { id: "home", label: "בית", address: "רחוב דיזנגוף 100, תל אביב", icon: "home" },
  { id: "work", label: "משרד", address: "שדרות רוטשילד 22, תל אביב", icon: "work" },
];
