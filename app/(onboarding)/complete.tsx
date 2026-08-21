import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

export default function CompleteScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9] px-6">
      <View className="flex-1 max-w-[420px] w-full self-center justify-center items-center">
        <View className="w-24 h-24 rounded-full bg-[#D4AF37]/20 items-center justify-center">
          <Text className="text-[40px]">✨</Text>
        </View>
        <Text className="text-[28px] font-bold text-[#1a1c1c] text-center mt-6">ברוכים הבאים ל-Trimly{user?.name ? `, ${user.name}` : ""}!</Text>
        <Text className="text-[#717171] text-center mt-2 text-[16px]">הכל מוכן. בוא נמצא לך ספר מעולה באזור</Text>

        <View className="w-full gap-3 mt-10">
          <Pressable onPress={() => router.replace("/(tabs)")} className="bg-black py-4 rounded-full items-center">
            <Text className="text-white font-bold text-[16px]">הצג ספרים באזור</Text>
          </Pressable>
          <Pressable onPress={() => router.replace("/(tabs)")} className="items-center py-2">
            <Text className="text-[#717171]">התחל לחפש</Text>
          </Pressable>
        </View>

        <Text className="text-[11px] text-[#c6c6c6] text-center mt-8">הנתונים נשמרו ב-Firebase (כשיחובר קונפיג אמיתי) וסונכרנו עם AsyncStorage</Text>
      </View>
    </SafeAreaView>
  );
}
