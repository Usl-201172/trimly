import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

export default function UserTypeScreen() {
  const router = useRouter();
  const setUserType = useAuthStore((s) => s.setUserType);

  const select = (type: "customer" | "barber") => {
    setUserType(type);
    router.push("/(onboarding)/register");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9]">
      {/* header דק */}
      <View className="flex-row items-center justify-between px-6 pt-2">
        <Pressable onPress={() => router.back()} className="w-9 h-9 rounded-full bg-white border border-[#e3e2e2] items-center justify-center">
          <Text className="text-[16px]">←</Text>
        </Pressable>
        <View className="flex-row gap-1.5">
          <View className="w-6 h-1.5 rounded-full bg-[#D4AF37]" />
          <View className="w-1.5 h-1.5 rounded-full bg-[#e3e2e2]" />
          <View className="w-1.5 h-1.5 rounded-full bg-[#e3e2e2]" />
        </View>
        <View className="w-9" />
      </View>

      <View className="flex-1 max-w-[360px] w-full self-center px-6 justify-center">
        <View className="items-center">
          <View className="w-10 h-10 rounded-full bg-black items-center justify-center mb-3">
            <Text className="text-white font-bold text-[14px]">T</Text>
          </View>
          <Text className="text-[22px] font-bold text-[#1a1c1c] text-center tracking-tight">איך תרצה להתחיל?</Text>
          <Text className="text-[#717171] text-center mt-1.5 text-[13px] leading-[18px]">בחרו מסלול אחד — אפשר לשנות אחר כך בהגדרות</Text>
        </View>

        <View className="gap-3 mt-8">
          {/* לקוח - קלין, לא ענק */}
          <Pressable
            onPress={() => select("customer")}
            className="bg-white rounded-2xl p-4 border border-black flex-row items-center gap-3.5"
            style={{ elevation: 1 }}
          >
            <View className="w-11 h-11 rounded-full bg-[#f5f3f3] items-center justify-center">
              <Text className="text-[20px]">💈</Text>
            </View>
            <View className="flex-1">
              <Text className="font-bold text-[15px] text-[#1a1c1c]">להזמין ספר הביתה</Text>
              <Text className="text-[#717171] text-[12px] mt-0.5">מוצא ספר קרוב, מזמין ומשלם</Text>
            </View>
            <View className="w-7 h-7 rounded-full bg-black items-center justify-center">
              <Text className="text-white text-[12px]">›</Text>
            </View>
          </Pressable>

          {/* ספר - משני, גבול דק */}
          <Pressable
            onPress={() => select("barber")}
            className="bg-white rounded-2xl p-4 border border-[#e3e2e2] flex-row items-center gap-3.5"
          >
            <View className="w-11 h-11 rounded-full bg-[#f3f3f4] items-center justify-center">
              <Text className="text-[18px]">✂️</Text>
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-[14px] text-[#1a1c1c]">אני ספר</Text>
              <Text className="text-[#717171] text-[12px] mt-0.5">לקבל הזמנות ולנהל זמינות</Text>
            </View>
            <Text className="text-[#c6c6c6] text-[16px]">›</Text>
          </Pressable>
        </View>

        <Text className="text-center text-[11px] text-[#a8a8a8] mt-6 leading-[14px]">בלחיצה את/ה מאשר/ת את תנאי השימוש. ניתן להתחבר גם כלקוח וגם כספר מאותו מכשיר.</Text>
      </View>
    </SafeAreaView>
  );
}
