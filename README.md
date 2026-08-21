# Trimly - אפליקציית ספר עד הבית

## הרצה
```bash
cd app
npm install
npx expo start
# סרוק QR עם Expo Go (אנדרואיד/iOS) או לחץ w ל-web
```

## מבנה - צד לקוח (עובד מלא, עברית RTL)
- `app/(onboarding)/welcome` - מסך פתיחה עם תמונת AI פרימיום
- `app/(onboarding)/user-type` - בחירת לקוח/ספר
- `app/(onboarding)/register` - טלפון + קוד 123456 + Google/Apple (מוכן ל-Firebase)
- `app/(onboarding)/profile` - שם, תמונה, עיר, כתובת
- `app/(onboarding)/permissions` - מיקום + התראות
- `app/(onboarding)/preferences` - בחירת שירות מועדף
- `app/(onboarding)/complete` - ברוכים הבאים
- `app/(tabs)/index` - Home - רשימת ספרים (mock, מסונכרן)
- `app/barber/[id]` - פרופיל ספר + גלריה + ביקורות
- `app/booking/[id]` - הזמנה 4 שלבים (שירות, זמן, כתובת, תשלום)
- `app/tracking/[id]` - מעקב בזמן אמת 6 סטטוסים + סימולציה
- `app/rating/[id]` - דירוג + טיפ

## Design System
נלקח מ-Stitch (Monteserrat + Inter, שחור #000000, זהב #D4AF37, רקע #fbf9f9, RTL מלא, כמו Wolt)

## Firebase
ראה `FIREBASE.md` - כל מה שצריך כדי לחבר ולסנכרן לקוח ↔ ספר. כרגע עובד עם AsyncStorage + mock, כשמחברים config זה עובר אוטומטית ל-Firestore.

## הבא בתור - צד ספר
Dashboard, בקשות נכנסות, ניהול זמינות, הכנסות - התשתית מוכנה (userType=barber), רק להוסיף מסכים.
