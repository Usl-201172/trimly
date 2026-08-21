import { View, Text, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PermissionsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9] px-6">
      <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-white items-center justify-center mt-2 self-start">
        <Text className="text-[20px]">←</Text>
      </Pressable>

      <View className="flex-1 max-w-[420px] w-full self-center justify-center">
        <Text className="text-[24px] font-bold text-[#1a1c1c] text-center">כדי למצוא לך את הספר הכי קרוב</Text>
        <Text className="text-[#717171] text-center mt-2">נצטרך כמה הרשאות</Text>

        <View className="gap-4 mt-8">
          <View className="bg-white rounded-[24px] p-6 border border-[#e3e2e2]">
            <View className="w-12 h-12 rounded-full bg-[#fef9e7] items-center justify-center self-start">
              <Text className="text-[24px]">📍</Text>
            </View>
            <Text className="font-bold text-[18px] text-[#1a1c1c] mt-3 text-right">גישה למיקום</Text>
            <Text className="text-[#717171] text-[14px] mt-1 text-right">כדי להציג ספרים זמינים באזור שלך ולחשב זמן הגעה</Text>
            <Pressable
              onPress={() => Alert.alert("הרשאה", "בגרסת Expo Go זו הרשאת דמו - מאושר")}
              className="bg-black py-3 rounded-full items-center mt-4"
            >
              <Text className="text-white font-bold">אשר גישה למיקום</Text>
            </Pressable>
            <Pressable onPress={() => {}} className="mt-2 items-center">
              <Text className="text-[#717171] text-[14px]">לא עכשיו</Text>
            </Pressable>
          </View>

          <View className="bg-white rounded-[24px] p-6 border border-[#e3e2e2]">
            <View className="w-12 h-12 rounded-full bg-[#f3f3f4] items-center justify-center self-start">
              <Text className="text-[24px]">🔔</Text>
            </View>
            <Text className="font-bold text-[18px] text-[#1a1c1c] mt-3 text-right">התראות</Text>
            <Text className="text-[#717171] text-[14px] mt-1 text-right">עדכוני הזמנה, אישור ספר והגעה בזמן אמת</Text>
            <Pressable onPress={() => Alert.alert("הרשאה", "התראות אושרו (דמו)")} className="bg-white border border-[#e3e2e2] py-3 rounded-full items-center mt-4">
              <Text className="font-bold text-[#1a1c1c]">אשר התראות</Text>
            </Pressable>
          </View>
        </View>

        <Pressable onPress={() => router.push("/(onboarding)/complete")} className="bg-black py-4 rounded-full items-center mt-8">
          <Text className="text-white font-bold text-[16px]">המשך</Text>
        </Pressable>
        <Text className="text-center text-[11px] text-[#a8a8a8] mt-3">אפשר לבחור שירות, סינון וטווח מחירים ישירות במסך הבית</Text>
      </View>
    </SafeAreaView>
  );
}
