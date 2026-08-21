import { useState } from "react";
import { View, Text, TextInput, Pressable, Image, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

export default function CreateProfileScreen() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const userType = useAuthStore((s) => s.userType);
  const isBarber = userType === "barber";
  const [name, setName] = useState("");
  const [city, setCity] = useState("תל אביב");
  const [address, setAddress] = useState("דיזנגוף 100");
  const [image, setImage] = useState<string | null>(isBarber ? "https://i.pravatar.cc/300?img=12" : null);

  const next = () => {
    if (!name.trim()) {
      Alert.alert("נא למלא שם");
      return;
    }
    if (isBarber && !image) {
      Alert.alert("ספר חייב תמונת פרופיל", "הוסף תמונה כדי שלקוחות יוכלו לזהות אותך");
      return;
    }
    setUser({
      id: Date.now().toString(),
      name,
      phone: "050-0000000",
      image: image || undefined,
      city,
      address: `${address}, ${city}`,
      userType: userType || "customer",
    } as any);
    router.push("/(onboarding)/permissions");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9]">
      <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingBottom: 20 }} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-white items-center justify-center mt-2 self-start">
          <Text className="text-[20px]">←</Text>
        </Pressable>

        <View className="max-w-[420px] w-full self-center">
          <Text className="text-[24px] font-bold text-[#1a1c1c] text-center mt-6">{isBarber ? "צור פרופיל ספר" : "יצירת פרופיל"}</Text>
          <Text className="text-[#717171] text-center mt-1">{isBarber ? "לקוחות יראו את הפרופיל שלך" : "ספר לנו קצת עליך"}</Text>
          {isBarber && <Text className="text-[#D4AF37] text-center text-[12px] mt-1">* ספר חייב תמונת פרופיל</Text>}

          {/* תמונה - רק לספר */}
          {isBarber ? (
            <View className="items-center mt-6">
              <View className="w-28 h-28 rounded-full bg-[#f3f3f4] border-2 border-[#D4AF37] items-center justify-center overflow-hidden">
                {image ? (
                  <Image source={{ uri: image }} className="w-full h-full" />
                ) : (
                  <Text className="text-[40px]">👤</Text>
                )}
              </View>
              <Pressable
                onPress={() => {
                  // דמו - החלפת תמונה אקראית, בפרודקשן יפתח ImagePicker + העלאה ל-Firebase Storage
                  const imgs = ["https://i.pravatar.cc/300?img=15", "https://i.pravatar.cc/300?img=20", "https://i.pravatar.cc/300?img=32", "https://i.pravatar.cc/300?img=8"];
                  setImage(imgs[Math.floor(Math.random() * imgs.length)]);
                }}
                className="mt-3 bg-black px-5 py-2 rounded-full"
              >
                <Text className="text-white font-semibold text-[13px]">{image ? "שנה תמונה" : "הוסף תמונה *"}</Text>
              </Pressable>
              <Text className="text-[11px] text-[#717171] mt-1 text-center">ב-Firebase אמיתי: ImagePicker → Storage → URL ב-Firestore</Text>
            </View>
          ) : (
            <View className="items-center mt-6 bg-[#fef9e7] p-4 rounded-2xl border border-[#D4AF37]/20">
              <Text className="text-[28px]">👋</Text>
              <Text className="font-bold text-[#1a1c1c] mt-1">לקוח לא צריך תמונת פרופיל</Text>
              <Text className="text-[11px] text-[#717171] text-center mt-1">תוכל להוסיף תמונה אחר כך בהגדרות אם תרצה. נמשיך בלי תמונה.</Text>
            </View>
          )}

          <View className="gap-4 mt-6">
            <View>
              <Text className="text-[#1a1c1c] font-semibold mb-2 text-right">שם מלא</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder={isBarber ? "לדוגמה: דוד כהן - ספר" : "לדוגמה: אוריה כהן"}
                className="bg-white border border-[#e3e2e2] rounded-2xl px-4 py-4 text-right text-[16px]"
                placeholderTextColor="#c6c6c6"
                style={{ textAlign: "right" }}
              />
            </View>

            <View>
              <Text className="text-[#1a1c1c] font-semibold mb-2 text-right">עיר / אזור {isBarber ? "פעילות" : "מגורים"}</Text>
              <View className="bg-white border border-[#e3e2e2] rounded-2xl px-4 py-4 flex-row justify-between items-center">
                <Text className="text-[#717171]">▼</Text>
                <TextInput value={city} onChangeText={setCity} className="flex-1 text-right text-[16px] text-[#1a1c1c]" style={{ textAlign: "right" }} />
              </View>
            </View>

            <View>
              <Text className="text-[#1a1c1c] font-semibold mb-2 text-right">כתובת {isBarber ? "עסק (לא חובה)" : "ברירת מחדל"}</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder={isBarber ? "אזור שירות, לדוגמה: תל אביב והסביבה" : "רחוב ומספר בית"}
                className="bg-white border border-[#e3e2e2] rounded-2xl px-4 py-4 text-right text-[16px]"
                placeholderTextColor="#c6c6c6"
                style={{ textAlign: "right" }}
              />
              <Text className="text-[12px] text-[#717171] mt-1 text-right">
                {isBarber ? "כתובת העסק תוצג ללקוחות באזור שלך" : "משמשת להזמנות כברירת מחדל, ניתן לשנות בכל הזמנה"}
              </Text>
            </View>
          </View>

          <Pressable onPress={next} className="bg-black py-4 rounded-full items-center mt-8">
            <Text className="text-white font-bold text-[16px]">המשך</Text>
          </Pressable>

          <View className="flex-row justify-center gap-2 mt-6">
            <View className="w-2 h-2 rounded-full bg-[#e3e2e2]" />
            <View className="w-2 h-2 rounded-full bg-[#e3e2e2]" />
            <View className="w-8 h-2 rounded-full bg-[#D4AF37]" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
