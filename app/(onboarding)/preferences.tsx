import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

const OPTIONS = [
  { id: "haircut", label: "תספורת", icon: "✂️", price: "₪120" },
  { id: "beard", label: "זקן", icon: "🧔", price: "₪80" },
  { id: "combo", label: "תספורת + זקן", icon: "💈", price: "₪180" },
];

export default function PreferencesScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string>("haircut");
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const next = () => {
    if (user) {
      // @ts-ignore
      setUser({ ...user, preferredService: selected });
    }
    router.push("/(onboarding)/complete");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9] px-6">
      <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-white items-center justify-center mt-2 self-start">
        <Text className="text-[20px]">←</Text>
      </Pressable>

      <View className="flex-1 max-w-[420px] w-full self-center justify-center">
        <Text className="text-[24px] font-bold text-[#1a1c1c] text-center">מה תרצה להזמין?</Text>
        <Text className="text-[#717171] text-center mt-1">נציג לך ספרים שמתמחים בזה קודם</Text>

        <View className="gap-3 mt-8">
          {OPTIONS.map((o) => {
            const active = selected === o.id;
            return (
              <Pressable
                key={o.id}
                onPress={() => setSelected(o.id)}
                className={`rounded-[24px] p-5 flex-row items-center justify-between ${active ? "bg-black border-2 border-black" : "bg-white border border-[#e3e2e2]"}`}
              >
                <View className="flex-row items-center gap-4">
                  <View className={`w-12 h-12 rounded-full items-center justify-center ${active ? "bg-white/20" : "bg-[#f5f3f3]"}`}>
                    <Text className="text-[20px]">{o.icon}</Text>
                  </View>
                  <View>
                    <Text className={`font-bold text-[18px] ${active ? "text-white" : "text-[#1a1c1c]"}`}>{o.label}</Text>
                    <Text className={`text-[14px] ${active ? "text-white/70" : "text-[#717171]"}`}>{o.price} • 45 דק׳</Text>
                  </View>
                </View>
                <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${active ? "bg-[#D4AF37] border-[#D4AF37]" : "border-[#e3e2e2]"}`}>
                  {active && <Text className="text-white text-[10px]">✓</Text>}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={next} className="bg-[#D4AF37] py-4 rounded-full items-center mt-8">
          <Text className="text-white font-bold text-[16px]">המשך</Text>
        </Pressable>
        <Pressable onPress={next} className="items-center mt-3">
          <Text className="text-[#717171]">דלג</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
