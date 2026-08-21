import { useState } from "react";
import { View, Text, Pressable, TextInput, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBookingStore } from "../store/bookingStore";

export default function PaymentScreen() {
  const router = useRouter();
  const pending = useBookingStore((s) => s.pendingBooking);
  const addBooking = useBookingStore((s) => s.addBooking);
  const setPending = useBookingStore((s) => s.setPendingBooking);

  const [tip, setTip] = useState(20);
  const [method, setMethod] = useState<"card" | "apple" | "google">("card");
  // דמו - מלא מראש כדי ש"שלם" יעבוד מיד
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [exp, setExp] = useState("12/28");
  const [cvv, setCvv] = useState("123");
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  if (!pending) {
    return (
      <SafeAreaView className="flex-1 bg-[#fbf9f9] items-center justify-center px-6">
        <Text className="font-bold text-[18px]">אין הזמנה ממתינה</Text>
        <Text className="text-[#717171] text-center mt-2">חזור לבחירת שירות ושעה</Text>
        <Pressable onPress={() => router.replace("/(tabs)" as any)} className="bg-black px-6 py-3 rounded-full mt-4">
          <Text className="text-white font-bold">חזרה לבית</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const total = pending.price + tip;

  const pay = () => {
    setError("");
    // ולידציה עדינה - לדמו מאפשר גם ריק, רק מראה שגיאה אם ממש לא תקין
    if (method === "card") {
      const clean = card.replace(/\s/g, "");
      if (clean.length < 15) {
        setError("נא להזין כרטיס תקין (דמו: 4242 4242 4242 4242)");
        return;
      }
      if (exp.length < 4) {
        setError("נא למלא תוקף MM/YY (דמו: 12/28)");
        return;
      }
      if (cvv.length < 3) {
        setError("נא למלא CVV (דמו: 123)");
        return;
      }
    }
    setPaying(true);
    // סימולציית תשלום 800ms ואז יצירת הזמנה
    setTimeout(() => {
      const id = Date.now().toString();
      addBooking({
        id,
        ...pending,
        tip,
        paymentMethod: method,
        status: "searching",
        createdAt: Date.now(),
      });
      setPending(null);
      setPaying(false);
      // ב-web Alert לא תמיד עובד - ננווט ישירות
      router.replace(`/tracking/${id}` as any);
    }, 800);
  };

  return (
    <View className="flex-1 bg-[#fbf9f9]">
      <SafeAreaView edges={["top"]} className="bg-white border-b border-[#e3e2e2] px-5 py-3 flex-row justify-between items-center">
        <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-[#f3f3f4] items-center justify-center">
          <Text>→</Text>
        </Pressable>
        <Text className="font-bold text-[16px]">תשלום</Text>
        <View className="w-10" />
      </SafeAreaView>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, paddingBottom: 160 }}>
        <View className="bg-white rounded-2xl p-5 border border-[#e3e2e2]">
          <View className="flex-row justify-between items-start">
            <View className="w-12 h-12 rounded-full bg-[#fef9e7] items-center justify-center">
              <Text className="text-[20px]">💈</Text>
            </View>
            <View className="items-end flex-1 mr-3">
              <Text className="font-bold text-[18px] text-[#1a1c1c]">{pending.barberName}</Text>
              <Text className="text-[#717171]">{pending.serviceName}</Text>
            </View>
          </View>
          <View className="gap-2 mt-4">
            <View className="flex-row items-center gap-2 justify-end">
              <Text className="text-[#717171]">{pending.date} • {pending.time}</Text>
              <Text>📅</Text>
            </View>
            <View className="flex-row items-center gap-2 justify-end">
              <Text className="text-[#717171]">{pending.address}</Text>
              <Text>📍</Text>
            </View>
          </View>
          <View className="h-[1px] bg-[#e3e2e2] my-4" />
          <View className="flex-row justify-between">
            <Text className="font-bold">₪{pending.price}</Text>
            <Text className="text-[#717171]">מחיר שירות</Text>
          </View>
        </View>

        <Text className="font-bold text-right mt-6">הוסף טיפ לספר</Text>
        <View className="flex-row gap-2 mt-2 justify-end">
          {[10, 20, 30, 50].map((v) => (
            <Pressable key={v} onPress={() => setTip(v)} className={`px-5 py-3 rounded-xl border ${tip === v ? "bg-black border-black" : "bg-white border-[#e3e2e2]"}`}>
              <Text className={tip === v ? "text-white font-bold" : "text-[#1a1c1c]"}>₪{v}</Text>
            </Pressable>
          ))}
          <Pressable onPress={() => setTip(0)} className={`px-4 py-3 rounded-xl border ${tip === 0 ? "bg-[#fef9e7] border-[#D4AF37]" : "bg-white border-[#e3e2e2]"}`}>
            <Text className={tip === 0 ? "text-[#B8962E] font-bold" : "text-[#717171]"}>ללא</Text>
          </Pressable>
        </View>

        <Text className="font-bold text-right mt-6">אמצעי תשלום</Text>
        <View className="gap-3 mt-2">
          {[
            { id: "card", label: "כרטיס אשראי", icon: "💳", sub: "Visa, Mastercard" },
            { id: "apple", label: "Apple Pay", icon: "", sub: "תשלום מהיר" },
            { id: "google", label: "Google Pay", icon: "G", sub: "תשלום מהיר" },
          ].map((m) => (
            <Pressable
              key={m.id}
              onPress={() => setMethod(m.id as any)}
              className={`p-4 rounded-2xl border-2 flex-row items-center justify-between ${method === m.id ? "bg-white border-black" : "bg-white border-[#e3e2e2]"}`}
            >
              <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${method === m.id ? "border-black" : "border-[#e3e2e2]"}`}>
                {method === m.id && <View className="w-2.5 h-2.5 rounded-full bg-black" />}
              </View>
              <View className="flex-row items-center gap-3">
                <View className="items-end">
                  <Text className="font-bold text-[#1a1c1c]">{m.label}</Text>
                  <Text className="text-[11px] text-[#717171]">{m.sub}</Text>
                </View>
                <Text className="text-[20px]">{m.icon}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {method === "card" && (
          <View className="bg-white rounded-2xl p-4 mt-3 border border-[#e3e2e2] gap-3">
            <Text className="text-[12px] font-bold text-right">פרטי כרטיס (דמו - כבר מלא)</Text>
            <TextInput
              value={card}
              onChangeText={(t) => setCard(t.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim())}
              placeholder="4242 4242 4242 4242"
              keyboardType="number-pad"
              className="bg-[#f3f3f4] rounded-xl px-4 py-3 text-right"
              placeholderTextColor="#a8a8a8"
              style={{ textAlign: "right" }}
              maxLength={19}
            />
            <View className="flex-row gap-3">
              <TextInput value={cvv} onChangeText={setCvv} placeholder="CVV" keyboardType="number-pad" className="flex-1 bg-[#f3f3f4] rounded-xl px-4 py-3 text-center" placeholderTextColor="#a8a8a8" maxLength={4} />
              <TextInput value={exp} onChangeText={setExp} placeholder="MM/YY" keyboardType="number-pad" className="flex-1 bg-[#f3f3f4] rounded-xl px-4 py-3 text-center" placeholderTextColor="#a8a8a8" maxLength={5} />
            </View>
            <Text className="text-[11px] text-[#717171] text-right">כבר מלא לדמו: 4242 4242 4242 4242 | 12/28 | 123 - פשוט לחץ "שלם"</Text>
          </View>
        )}

        {error ? (
          <View className="bg-[#ffdad6] border border-[#ba1a1a] p-3 rounded-xl mt-3">
            <Text className="text-[#93000a] text-right text-[13px]">{error}</Text>
          </View>
        ) : null}

        <View className="bg-[#fef9e7] p-3 rounded-xl mt-4 border border-[#D4AF37]/30">
          <Text className="text-[11px] text-[#574500] text-right">🔒 תשלום מאובטח. ב-Firebase אמיתי יחובר ל-Stripe. כרגע דמו - לחיצה אחת וזהו.</Text>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 w-full bg-white border-t border-[#e3e2e2] px-5 py-4" style={{ paddingBottom: 28 }}>
        <View className="flex-row justify-between items-end mb-3">
          <View>
            <Text className="text-[11px] text-[#717171]">כולל ₪{tip} טיפ</Text>
            <Text className="font-bold text-[22px] text-[#1a1c1c]">₪{total}</Text>
          </View>
          <View className="items-end">
            <Text className="text-[11px] text-[#717171]">סך הכל לתשלום</Text>
            <Text className="text-[12px] text-[#717171]">{pending.serviceName} + טיפ</Text>
          </View>
        </View>
        <Pressable onPress={pay} disabled={paying} className={`py-4 rounded-full flex-row items-center justify-center gap-2 ${paying ? "bg-[#c6c6c6]" : "bg-black"}`}>
          <Text className="text-white font-bold text-[16px]">{paying ? "מעבד תשלום..." : "שלם והזמן ✓"}</Text>
        </Pressable>
        <Text className="text-center text-[11px] text-[#717171] mt-2">{method === "card" ? "לחץ לתשלום - הכרטיס כבר מלא לדמו" : `לחץ לתשלום עם ${method === "apple" ? "Apple Pay" : "Google Pay"}`}</Text>
      </View>
    </View>
  );
}
