# Firebase - Trimly - מה צריך לחבר כדי שהכל יסתנכרן

## 1. יצירת פרויקט
1. https://console.firebase.google.com > Add project > Trimly
2. הפעל Firestore (Native mode), Storage, Authentication

## 2. קונפיג
העתק את ה-config מ-Project Settings > Your apps > Web app
שים ב- `.env` (ראה `.env.example`) או ישירות ב- `lib/firebase.ts:6`

## 3. Authentication
Firebase Console > Authentication > Sign-in method:
- Phone (SMS) - דורש Billing + SHA
- Google - הוסף OAuth
- Apple - הוסף Service ID
- מומלץ ל-MVP: Email/Password + Google

## 4. Firestore Collections - כל שורה = document
```
users/{uid}
  - name, phone, image (Storage URL), city, address, userType: "customer"|"barber", preferredService, createdAt

barbers/{barberId}
  - name, phone, image, experience, area, radius, bio, services: [{id,name,price,duration}], portfolio: [Storage URLs], rating, reviewsCount, availability: {days,hours,isAvailable}, verified: boolean

bookings/{bookingId}
  - customerId, barberId, serviceId, serviceName, price, date, time, address, notes, status: "searching"|"confirmed"|"on_the_way"|"arrived"|"in_progress"|"completed", createdAt, updatedAt
  - שינויים ב-status מעדכנים בזמן אמת via onSnapshot (לקוח וספר מאזינים לאותו document)

reviews/{reviewId}
  - bookingId, barberId, customerId, rating 1-5, text, tip, createdAt

transactions/{txId}
  - bookingId, amount, commission, barberPayout, status, Stripe/paymentProvider id
```

## 5. Storage
```
users/{uid}/avatar.jpg
barbers/{barberId}/portfolio/{imageId}.jpg
```
כל העלאת תמונה = `uploadBytes` + `getDownloadURL` ושמירה ב-Firestore.

## 6. Realtime Sync לקוח ↔ ספר
- לקוח: `onSnapshot(doc(db,"bookings",id))` -> מעקב סטטוס
- ספר: `onSnapshot(collection(db,"bookings"), where("barberId","==",myId), where("status","in",["searching","confirmed"]))` -> בקשות נכנסות
- כשספר מאשר: `updateDoc(doc(db,"bookings",id), {status:"confirmed"})` -> לקוח רואה מיד

## 7. Push Notifications (FCM)
- שמור FCM token ב- `users/{uid}.fcmToken`
- Cloud Function על שינוי booking: שלח push לצד השני

## 8. תמונות AI כרגע
כל התמונות כרגע הן Unsplash/pravatar דמו. כשתרצה להחליף:
1. העלה ל-Storage
2. שמור URL ב-Firestore
3. האפליקציה תציג אוטומטית - אין צורך לשנות קוד

## 9. בדיקה
- בלי קונפיג אמיתי האפליקציה עובדת עם AsyncStorage + mockData (דמו מלא)
- עם קונפיג אמיתי - אותם מסכים יקראו/יכתבו ל-Firestore, התמונות ייטענו מ-Storage
