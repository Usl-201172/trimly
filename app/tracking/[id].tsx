import { useEffect, useState } from "react";
import { View, Text, Pressable, Image, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBookingStore, BookingStatus } from "../../store/bookingStore";

const steps: { id: BookingStatus; label: string }[] = [
  { id: "searching", label: "מחפש ספר" },
  { id: "confirmed", label: "הספר אישר" },
  { id: "on_the_way", label: "הספר בדרך" },
  { id: "arrived", label: "הספר הגיע" },
  { id: "in_progress", label: "השירות התחיל" },
  { id: "completed", label: "השירות הסתיים" },
];

export default function TrackingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === id));
  const updateStatus = useBookingStore((s) => s.updateStatus);

  const currentIdx = steps.findIndex((s) => s.id === booking?.status);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!booking) return;
    // סימולציה אוטומטית להתקדמות סטטוס כל 4 שניות לדמו
    const seq: BookingStatus[] = ["searching", "confirmed", "on_the_way", "arrived", "in_progress", "completed"];
    const idx = seq.indexOf(booking.status);
    if (idx < seq.length - 1) {
      const t = setTimeout(() => updateStatus(booking.id, seq[idx + 1]), 4000);
      return () => clearTimeout(t);
    }
  }, [booking?.status]);

  if (!booking) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text>הזמנה לא נמצאה</Text>
        <Pressable onPress={() => router.replace("/(tabs)" as any)} className="bg-black px-6 py-3 rounded-full mt-4">
          <Text className="text-white">חזרה לבית</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isCompleted = booking.status === "completed";

  return (
    <View className="flex-1 bg-[#fbf9f9]">
      <SafeAreaView className="bg-white px-5 py-3 border-b border-[#e3e2e2] flex-row justify-between items-center">
        <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-[#f3f3f4] items-center justify-center">
          <Text>→</Text>
        </Pressable>
        <Text className="font-bold">מעקב הזמנה</Text>
        <View className="w-10" />
      </SafeAreaView>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {/* Map placeholder */}
        <View className="bg-[#e8e8e8] rounded-[24px] h-56 items-center justify-center border border-[#e3e2e2]">
          <Text className="text-[48px]">🗺️</Text>
          <Text className="text-[#717171] mt-2">מפה - מיקום הספר בזמן אמת</Text>
          <Text className="text-[12px] text-[#717171]">(בגרסת פרודקשן - Google Maps)</Text>
        </View>

        {/* Barber card */}
        <View className="bg-white rounded-[24px] p-4 mt-4 flex-row items-center gap-4 border border-[#e3e2e2]">
          <Image source={{ uri: booking.barberImage }} className="w-14 h-14 rounded-full" />
          <View className="flex-1">
            <Text className="font-bold text-[#1a1c1c]">{booking.barberName}</Text>
            <Text className="text-[#717171] text-[12px]">{booking.serviceName} • ₪{booking.price}</Text>
            <Text className="text-[#717171] text-[12px]">{booking.address}</Text>
          </View>
          <Pressable className="w-10 h-10 rounded-full bg-[#fef9e7] items-center justify-center">
            <Text>📞</Text>
          </Pressable>
        </View>

        {/* Steps */}
        <View className="bg-white rounded-[24px] p-5 mt-4 border border-[#e3e2e2]">
          <Text className="font-bold text-right">סטטוס הזמנה</Text>
          <View className="mt-4 gap-3">
            {steps.map((s, i) => {
              const done = i <= currentIdx;
              const active = i === currentIdx;
              return (
                <View key={s.id} className="flex-row items-center gap-3 justify-end">
                  <Text className={`flex-1 text-right ${done ? "text-[#1a1c1c] font-bold" : "text-[#a8a8a8]"} ${active ? "text-[#D4AF37]" : ""}`}>{s.label}</Text>
                  <View className={`w-8 h-8 rounded-full items-center justify-center border-2 ${done ? "bg-black border-black" : "bg-white border-[#e3e2e2]"}`}>
                    <Text className={`${done ? "text-white" : "text-[#a8a8a8]"} text-[12px]`}>{done ? "✓" : i + 1}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {!isCompleted && (
            <Pressable
              onPress={() => {
                const seq: BookingStatus[] = ["searching", "confirmed", "on_the_way", "arrived", "in_progress", "completed"];
                const idx = seq.indexOf(booking.status);
                if (idx < seq.length - 1) updateStatus(booking.id, seq[idx + 1]);
              }}
              className="bg-black py-3 rounded-full items-center mt-6"
            >
              <Text className="text-white font-bold">התקדם סטטוס (דמו)</Text>
            </Pressable>
          )}

          {isCompleted && (
            <Pressable onPress={() => router.push(`/rating/${booking.id}` as any)} className="bg-[#D4AF37] py-3 rounded-full items-center mt-6">
              <Text className="text-white font-bold">דרג את השירות ⭐</Text>
            </Pressable>
          )}
        </View>

        <View className="bg-[#fef9e7] p-4 rounded-2xl mt-4 border border-[#D4AF37]/30">
          <Text className="text-right text-[12px] text-[#574500]">💡 בגרסת Firebase אמיתית הסטטוס יתעדכן בזמן אמת דרך Firestore onSnapshot וישלח Push דרך FCM לשני הצדדים (לקוח ↔ ספר).</Text>
        </View>
      </ScrollView>

      {!isCompleted && (
        <View className="absolute bottom-0 w-full bg-white border-t border-[#e3e2e2] px-5 py-4 flex-row gap-3" style={{ paddingBottom: 28 }}>
          <Pressable onPress={() => router.replace("/(tabs)" as any)} className="flex-1 bg-white border border-[#e3e2e2] py-4 rounded-full items-center">
            <Text className="font-bold">חזרה לבית</Text>
          </Pressable>
          <Pressable className="flex-1 bg-[#f3f3f4] py-4 rounded-full items-center flex-row justify-center gap-2">
            <Text>🧭</Text>
            <Text className="font-bold">ניווט</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
