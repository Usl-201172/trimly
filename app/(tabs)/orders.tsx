import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useBookingStore } from "../../store/bookingStore";

const statusLabel: Record<string, string> = {
  searching: "מחפש ספר",
  confirmed: "אושר",
  on_the_way: "בדרך אליך",
  arrived: "הגיע",
  in_progress: "במהלך שירות",
  completed: "הושלם",
};

export default function OrdersScreen() {
  const router = useRouter();
  const bookings = useBookingStore((s) => s.bookings);
  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9] px-5">
      <Text className="text-[24px] font-bold text-[#1a1c1c] text-right mt-4">ההזמנות שלי</Text>
      {bookings.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-[48px]">📅</Text>
          <Text className="text-[#717171] mt-4">אין הזמנות עדיין</Text>
          <Pressable onPress={() => router.push("/(tabs)" as any)} className="bg-black px-6 py-3 rounded-full mt-4">
            <Text className="text-white font-bold">הזמן עכשיו</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView className="flex-1 mt-4" contentContainerStyle={{ paddingBottom: 40 }}>
          {bookings.map((b) => (
            <Pressable
              key={b.id}
              onPress={() => router.push(`/tracking/${b.id}` as any)}
              className="bg-white rounded-2xl p-4 mb-3 border border-[#e3e2e2]"
            >
              <View className="flex-row justify-between">
                <Text className="font-bold text-[#1a1c1c]">{b.barberName}</Text>
                <Text className="bg-[#fef9e7] px-2 py-1 rounded-full text-[12px] text-[#B8962E] font-bold">{statusLabel[b.status]}</Text>
              </View>
              <Text className="text-[#717171] text-right mt-1">{b.serviceName} • ₪{b.price} • {b.date} {b.time}</Text>
              <Text className="text-[#717171] text-[12px] text-right mt-1">{b.address}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
