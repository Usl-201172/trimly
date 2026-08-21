import { View, Text, Pressable, Image, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuthStore } from "../../store/authStore";
import { isFirebaseConfigured } from "../../lib/firebase";

export default function ProfileTab() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9] px-6">
      <Text className="text-[24px] font-bold text-[#1a1c1c] text-right mt-4">פרופיל</Text>

      <View className="bg-white rounded-[24px] p-6 mt-6 items-center border border-[#e3e2e2]">
        <Image source={{ uri: user?.image || "https://i.pravatar.cc/300?img=12" }} className="w-20 h-20 rounded-full" />
        <Text className="font-bold text-[18px] text-[#1a1c1c] mt-3">{user?.name || "אורח"}</Text>
        <Text className="text-[#717171] text-[14px]">{user?.address || "לא הוגדרה כתובת"}</Text>
        <Text className="text-[12px] text-[#717171] mt-1">{user?.userType === "barber" ? "ספר" : "לקוח"} • {isFirebaseConfigured ? "Firebase מחובר" : "דמו (אין Firebase)"}</Text>
      </View>

      <View className="gap-3 mt-6">
        <Pressable onPress={() => Alert.alert("בקרוב", "עריכת פרופיל")} className="bg-white p-4 rounded-2xl border border-[#e3e2e2] flex-row justify-between">
          <Text>›</Text>
          <Text className="font-semibold text-[#1a1c1c]">ערוך פרופיל</Text>
        </Pressable>
        <Pressable onPress={() => Alert.alert("בקרוב", "היסטוריית תשלומים")} className="bg-white p-4 rounded-2xl border border-[#e3e2e2] flex-row justify-between">
          <Text>›</Text>
          <Text className="font-semibold text-[#1a1c1c]">תשלומים וקבלות</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            logout();
            router.replace("/(onboarding)/welcome");
          }}
          className="bg-black p-4 rounded-2xl items-center mt-4"
        >
          <Text className="text-white font-bold">התנתק</Text>
        </Pressable>
      </View>

      <View className="mt-6 bg-[#fef9e7] p-4 rounded-2xl border border-[#D4AF37]/30">
        <Text className="font-bold text-[#B8962E] text-right">🔥 Firebase - מה צריך כדי לחבר אמת?</Text>
        <Text className="text-[12px] text-[#574500] text-right mt-1 leading-[16px]">
          1. צור פרויקט ב-console.firebase.google.com{"\n"}2. העתק את firebaseConfig ל-lib/firebase.ts או ל-.env עם EXPO_PUBLIC_FIREBASE_*{"\n"}3. הפעל Authentication (Phone/Google/Apple) ו-Firestore{"\n"}4. הוסף תמונות ל-Storage - כל שורה שאתה רואה במסך תישמר כ-document ב-collection: users, barbers, bookings{"\n"}5. תמונות AI כרגע הן placeholder - כשתעלה תמונות אמיתיות הן יישמרו ב-Storage ויוצגו באפליקציה
        </Text>
      </View>
    </SafeAreaView>
  );
}
