import { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBookingStore } from "../../store/bookingStore";

export default function RatingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === id));
  const addTip = useBookingStore((s) => s.addTip);
  const [stars, setStars] = useState(5);
  const [review, setReview] = useState("");
  const [extraTip, setExtraTip] = useState(0);

  if (!booking) return null;

  // טיפ כבר ניתן בתשלום? אם כן - לא מציגים שוב
  const alreadyTipped = (booking.tip ?? 0) > 0;
  const showTipPrompt = !alreadyTipped;

  const submit = () => {
    if (showTipPrompt && extraTip > 0) {
      addTip(booking.id, extraTip);
    }
    // ב-Firebase: כתיבה ל-collection reviews + עדכון barber rating + tip אם נוסף
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9] px-6">
      <View className="flex-1 max-w-[420px] w-full self-center justify-center">
        <Text className="text-[24px] font-bold text-[#1a1c1c] text-center">איך היה השירות?</Text>
        <Text className="text-[#717171] text-center mt-1">דרג את {booking.barberName}</Text>

        <View className="flex-row justify-center gap-2 mt-6">
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setStars(n)} className={`w-12 h-12 rounded-full items-center justify-center ${n <= stars ? "bg-[#fef9e7] border border-[#D4AF37]" : "bg-white border border-[#e3e2e2]"}`}>
              <Text className={`text-[24px] ${n <= stars ? "opacity-100" : "opacity-30"}`}>★</Text>
            </Pressable>
          ))}
        </View>

        <TextInput
          value={review}
          onChangeText={setReview}
          placeholder="ספר לנו על החוויה..."
          className="bg-white border border-[#e3e2e2] rounded-2xl px-4 py-4 mt-6 text-right min-h-[100px]"
          placeholderTextColor="#c6c6c6"
          style={{ textAlign: "right", textAlignVertical: "top" }}
          multiline
        />

        {/* טיפ - רק אם לא ניתן בתשלום */}
        {showTipPrompt ? (
          <View className="mt-6 bg-white rounded-2xl p-4 border border-[#e3e2e2]">
            <Text className="font-bold text-right text-[#1a1c1c]">בטוח שלא תרצה לפרגן? 🙏</Text>
            <Text className="text-[13px] text-[#717171] text-right mt-1">הוסף טיפ קטן כהערכה לספר - לא חובה, אבל ממש משמח</Text>
            <View className="flex-row gap-2 mt-3 justify-end">
              {[10, 20, 30, 50].map((v) => (
                <Pressable
                  key={v}
                  onPress={() => setExtraTip(v)}
                  className={`px-5 py-3 rounded-full border ${extraTip === v ? "bg-black border-black" : "bg-[#f3f3f4] border-[#e3e2e2]"}`}
                >
                  <Text className={`${extraTip === v ? "text-white font-bold" : "text-[#1a1c1c]"}`}>₪{v}</Text>
                </Pressable>
              ))}
            </View>
            <View className="flex-row justify-between mt-3">
              <Pressable onPress={() => setExtraTip(0)} className={`px-4 py-2 rounded-full ${extraTip === 0 ? "bg-[#fef9e7] border border-[#D4AF37]" : ""}`}>
                <Text className={`${extraTip === 0 ? "text-[#B8962E] font-bold" : "text-[#717171]"} text-[12px]`}>לא תודה, אולי בפעם הבאה</Text>
              </Pressable>
              {extraTip > 0 && <Text className="text-[#D4AF37] font-bold text-[12px] self-center">+₪{extraTip} יתווסף</Text>}
            </View>
          </View>
        ) : (
          <View className="mt-6 bg-[#fef9e7] rounded-2xl p-3 border border-[#D4AF37]/20 flex-row items-center gap-2 justify-end">
            <Text className="text-[#574500] text-[12px] text-right">כבר פרגנת ₪{booking.tip} טיפ בתשלום - תודה! ❤️</Text>
            <Text>✓</Text>
          </View>
        )}

        <Pressable onPress={submit} className="bg-[#D4AF37] py-4 rounded-full items-center mt-8">
          <Text className="text-white font-bold text-[16px]">שלח דירוג</Text>
        </Pressable>
        <Pressable onPress={() => router.replace("/(tabs)" as any)} className="items-center mt-3">
          <Text className="text-[#717171]">דלג</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
