import { View, Text, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

export default function WelcomeScreen() {
  const router = useRouter();
  const setHasSeen = useAuthStore((s) => s.setHasSeenOnboarding);
  return (
    <View className="flex-1 bg-[#fbf9f9]">
      {/* Image 55vh */}
      <View className="relative w-full h-[58%] rounded-b-[32px] overflow-hidden">
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
          }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-black/25" />
        {/* Logo קטן למעלה */}
        <SafeAreaView className="absolute top-0 w-full items-center pt-2">
          <View className="bg-white/90 px-5 py-2 rounded-full">
            <Text className="font-bold text-[16px] tracking-widest text-black">TRIMLY</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* Content */}
      <View className="flex-1 px-6 pt-8 pb-10 items-center justify-between max-w-[420px] w-full self-center">
        <View className="items-center">
          <Text className="text-[28px] font-bold text-[#1a1c1c] text-center leading-[36px]" style={{ fontFamily: "System" }}>
            ספרים מקצועיים{"\n"}מגיעים אליך הביתה
          </Text>
          <Text className="text-[18px] text-[#484848] text-center mt-3">הזמן תספורת בבית שלך תוך דקות</Text>
          <View className="flex-row gap-2 mt-6">
            <View className="w-8 h-2 rounded-full bg-[#D4AF37]" />
            <View className="w-2 h-2 rounded-full bg-[#e3e2e2]" />
            <View className="w-2 h-2 rounded-full bg-[#e3e2e2]" />
          </View>
        </View>

        <View className="w-full gap-3">
          <Pressable
            onPress={() => {
              setHasSeen(true);
              router.push("/(onboarding)/user-type");
            }}
            className="w-full bg-[#D4AF37] py-4 rounded-full items-center shadow-lg"
          >
            <Text className="text-white font-bold text-[16px]">התחל עכשיו</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/(onboarding)/register")}
            className="w-full bg-transparent py-4 rounded-full items-center border border-[#d0c5af]"
          >
            <Text className="text-[#1a1c1c] font-semibold text-[16px]">התחברות</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
