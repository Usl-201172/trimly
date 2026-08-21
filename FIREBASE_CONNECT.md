# חיבור Firebase ל-Trimly - מדריך מלא (5 דקות)

## שלב 1: יצירת פרויקט
1. כנס ל-https://console.firebase.google.com
2. לחץ **Add project** → שם: `Trimly` → כבה Google Analytics (לא חובה) → Create
3. המתן ~30 שניות

## שלב 2: רישום אפליקציית Web
1. ב-Project Overview לחץ על **</> Web** (אייקון Web)
2. כינוי: `trimly-web` → **אל** תסמן Hosting → Register app
3. **העתק את ה-config** שמופיע - נראה ככה:
```js
const firebaseConfig = {
  apiKey: "AIzaSy....",
  authDomain: "trimly-xxxxx.firebaseapp.com",
  projectId: "trimly-xxxxx",
  storageBucket: "trimly-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```
4. שמור אותו - נדביק אותו ב-.env בהמשך

## שלב 3: הגדרת .env באפליקציה
1. ב-`C:\Users\usl20\Downloads\Trimly\app` צור קובץ `.env` (העתק מ-`.env.example`)
2. הדבק:
```
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy....
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=trimly-xxxxx.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=trimly-xxxxx
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=trimly-xxxxx.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```
3. שמור והרץ מחדש: `npx expo start --clear`

## שלב 4: הפעלת Firestore
1. ב-Firebase Console → **Build → Firestore Database** → Create database
2. בחר **Start in test mode** (ל-MVP, Rules פתוחות) → Next
3. בחר מיקום: `eur3` (אירופה) או `us-central` → Enable
4. עכשיו יש לך DB ריק

**Rules ל-MVP (כדי שהאפליקציה תוכל לקרוא/לכתוב):**
Firestore → Rules → הדבק:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
→ Publish (בפרודקשן נהדק!)

## שלב 5: יצירת collection `barbers`
### אופציה א: דרך האפליקציה (הכי קל)
1. אחרי שחיברת config והרצת `npx expo start --web`, כנס למסך הבית
2. תראה "אין ספרים באזורך" + כפתור **"זרע דאטה לדוגמה (2 ספרים)"** → לחץ עליו פעם אחת
3. זה יוצר 2 ספרים אמיתיים ב-Firestore! רענן ותראה אותם.

### אופציה ב: ידנית
1. Firestore → Start collection → ID: `barbers`
2. לחץ **Add document** → Auto-ID או `barber_avi` → שדות:
```
name: "אבי כהן" (string)
image: "https://i.pravatar.cc/400?img=15" (string)
rating: 4.9 (number)
reviews: 120 (number)
distance: "1.2 ק״מ" (string)
distanceValue: 1.2 (number)
eta: "25 דק׳" (string)
price: 120 (number)
experience: "10 שנות ניסיון" (string)
area: "תל אביב והסביבה" (string)
bio: "מאסטר ספר..." (string)
available: true (boolean)
verified: true (boolean)  ← חשוב! רק verified=true מוצג
services: [{id:"haircut", name:"תספורת", price:120, duration:45}] (array)
portfolio: ["https://..."] (array)
createdAt: 123456789 (number)
```
3. Save → חזור על זה לעוד ספרים. כל ספר עם `verified:true` יופיע מיד באפליקציה (realtime).

## שלב 6: הפעלת Authentication (אופציונלי ל-MVP)
Build → Authentication → Get started → Sign-in method:
- **Phone** → Enable (ל-SMS אמיתי צריך Billing)
- **Google** → Enable
- כרגע האפליקציה עובדת עם קוד דמו 123456 גם בלי זה

## שלב 7: Storage לתמונות (אופציונלי)
Build → Storage → Get started → Start in test mode → Done
Rules:
```
allow read, write: if true;
```
אחר כך העלאת תמונות מהאפליקציה תשמור URL ב-Firestore.

## שלב 8: בדיקה
1. `npx expo start --web`
2. מסך הבית → אם יש ספרים ב-Firestore תראה אותם, אם לא → "אין ספרים באזורך" (כמו שביקשת - אין יותר דאטה מזויף!)
3. חפש, סנן, לחץ על כפתור סינון (⚙️) → כל האפשרויות
4. הזמן ספר → תשלום → מעקב → דירוג → הכל נשמר ב-Firestore ב-collections `bookings`, `reviews`

## מה קורה אחרי החיבור?
- כל לקוח וספר רואים אותו DB בזמן אמת (`onSnapshot`)
- ספר שמאשר הזמנה → לקוח רואה מיד "הספר אישר" + Push (FCM בהמשך)
- מוכן להמשיך לצד ספר: Dashboard, בקשות, ניהול זמינות

תקוע? שלח לי את ה-config או צילום של ה-Rules.
