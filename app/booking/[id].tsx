import { useState, useMemo } from "react";
import { View, Text, ScrollView, Pressable, TextInput, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { BARBERS, ADDRESSES, SERVICES } from "../../lib/mockData";
import { useBookingStore } from "../../store/bookingStore";

const HEB_DAYS = ["יום א'", "יום ב'", "יום ג'", "יום ד'", "יום ה'", "יום ו'", "שבת"];
const HEB_MONTHS = ["ינו", "פבר", "מרץ", "אפר", "מאי", "יונ", "יול", "אוג", "ספט", "אוק", "נוב", "דצמ"];

function generateDates(count = 14) {
  const out = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push({
      key: d.toISOString().slice(0, 10),
      day: HEB_DAYS[d.getDay()],
      num: String(d.getDate()),
      month: HEB_MONTHS[d.getMonth()],
      full: `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`,
      label: `${d.getDate()} ${HEB_MONTHS[d.getMonth()]}`,
    });
  }
  return out;
}

export default function BookingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const barber = BARBERS.find((b) => b.id === id) || BARBERS[0];

  const dates = useMemo(() => generateDates(14), []);
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [selectedDateKey, setSelectedDateKey] = useState(dates[0].key);
  const [time, setTime] = useState("10:00");
  const [addressId, setAddressId] = useState("home");
  const [notes, setNotes] = useState("");
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState("");

  const service = SERVICES.find((s) => s.id === serviceId)!;
  const setPending = useBookingStore((s) => s.setPendingBooking);
  const selectedDate = dates.find((d) => d.key === selectedDateKey)!;

  const times = ["09:00", "10:00", "11:00", "12:00", "13:30", "15:00", "16:30", "18:00"];
  const disabledTimes = selectedDateKey === dates[0].key ? ["11:00"] : ["09:00"]; // דוגמת חסימות משתנות

  const goToPayment = () => {
    if (!selectedDateKey || !time) {
      Alert.alert("נא לבחור תאריך ושעה");
      return;
    }
    const address = addressId === "new" ? newAddress : ADDRESSES.find((a) => a.id === addressId)?.address || "";
    if (!address.trim()) {
      Alert.alert("נא לבחור כתובת");
      return;
    }
    setPending({
      barberId: barber.id,
      barberName: barber.name,
      barberImage: barber.image,
      serviceId: service.id,
      serviceName: service.name,
      price: service.price,
      date: selectedDate.label,
      time,
      address,
      notes,
    });
    router.push("/payment" as any);
  };

  return (
    <View className="flex-1 bg-[#fbf9f9]">
      <SafeAreaView edges={["top"]} className="bg-white border-b border-[#e3e2e2] px-5 py-3 flex-row justify-between items-center">
        <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-[#f3f3f4] items-center justify-center">
          <Text>→</Text>
        </Pressable>
        <Text className="font-bold text-[16px]">הזמנת תור</Text>
        <View className="w-10" />
      </SafeAreaView>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        {/* Progress */}
        <View className="flex-row justify-between items-center mb-2">
          {["שירות", "זמן", "כתובת", "תשלום"].map((l, i) => (
            <View key={l} className="items-center gap-1 flex-1">
              <View className={`w-8 h-8 rounded-full items-center justify-center ${i <= 1 ? "bg-black" : "bg-white border border-[#e3e2e2]"}`}>
                <Text className={`${i <= 1 ? "text-white" : "text-[#717171]"} font-bold text-[12px]`}>{i + 1}</Text>
              </View>
              <Text className={`text-[11px] ${i <= 1 ? "text-black font-bold" : "text-[#717171]"}`}>{l}</Text>
            </View>
          ))}
        </View>
        <View className="h-[3px] bg-[#e3e2e2] rounded-full mb-1">
          <View className="h-[3px] bg-[#D4AF37] rounded-full" style={{ width: "50%" }} />
        </View>
        <Text className="text-center text-[11px] text-[#717171] mb-6">שלב 2 מתוך 4 - בחר זמן וכתובת</Text>

        {/* Services */}
        <Text className="font-bold text-[20px] text-[#1a1c1c] text-right">בחירת שירות</Text>
        <View className="flex-row gap-3 mt-3">
          {SERVICES.map((s) => {
            const active = s.id === serviceId;
            return (
              <Pressable
                key={s.id}
                onPress={() => setServiceId(s.id)}
                className={`flex-1 rounded-[24px] p-5 items-center border-2 ${active ? "bg-white border-black" : "bg-white border-[#e3e2e2]"}`}
              >
                {active && (
                  <View className="absolute top-3 right-3 w-6 h-6 rounded-full bg-black items-center justify-center">
                    <Text className="text-white text-[10px]">✓</Text>
                  </View>
                )}
                <View className="w-12 h-12 rounded-full bg-[#f3f3f4] items-center justify-center mt-2">
                  <Text className="text-[20px]">{s.id === "haircut" ? "✂️" : s.id === "beard" ? "🧔" : "💈"}</Text>
                </View>
                <Text className="font-bold mt-3">{s.name}</Text>
                <Text className="text-[12px] text-[#717171] mt-1">{s.duration} דקות</Text>
                <Text className="font-bold text-[16px] mt-3">₪{s.price}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Date & Time - דינמי */}
        <Text className="font-bold text-[20px] text-[#1a1c1c] text-right mt-6">זמן רצוי - בחר תאריך</Text>
        <View className="bg-white rounded-[24px] p-4 mt-3 border border-[#e3e2e2]">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {dates.map((d) => {
              const active = d.key === selectedDateKey;
              return (
                <Pressable
                  key={d.key}
                  onPress={() => setSelectedDateKey(d.key)}
                  className={`w-[72px] py-3 rounded-2xl items-center border ${active ? "bg-black border-black" : "bg-[#f3f3f4] border-[#e3e2e2]"}`}
                >
                  <Text className={`text-[11px] ${active ? "text-white/70" : "text-[#717171]"}`}>{d.day}</Text>
                  <Text className={`font-bold text-[20px] ${active ? "text-white" : "text-black"}`}>{d.num}</Text>
                  <Text className={`text-[11px] ${active ? "text-white/70" : "text-[#717171]"}`}>{d.month}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Text className="text-[11px] text-[#717171] text-right mt-2">נבחר: {selectedDate.day} {selectedDate.label}</Text>
          <View className="h-[1px] bg-[#e3e2e2] my-4" />
          <Text className="font-bold text-right mb-2">שעה - לחץ לבחירה</Text>
          <View className="flex-row flex-wrap gap-2 justify-end">
            {times.map((t) => {
              const disabled = disabledTimes.includes(t);
              const active = t === time;
              return (
                <Pressable
                  key={t}
                  onPress={() => !disabled && setTime(t)}
                  disabled={disabled}
                  className={`px-5 py-3 rounded-full border ${active ? "bg-black border-black" : disabled ? "bg-[#f3f3f4] border-[#e3e2e2] opacity-40" : "bg-white border-[#e3e2e2]"}`}
                >
                  <Text className={`${active ? "text-white font-bold" : "text-[#1a1c1c]"} text-[14px] ${disabled ? "line-through" : ""}`}>{t}</Text>
                </Pressable>
              );
            })}
          </View>
          {disabledTimes.length > 0 && <Text className="text-[11px] text-[#717171] text-right mt-2">שעות מחוקות = תפוסות</Text>}
        </View>

        {/* Address */}
        <Text className="font-bold text-[20px] text-[#1a1c1c] text-right mt-6">כתובת השירות</Text>
        <View className="bg-white rounded-[24px] p-4 mt-3 border border-[#e3e2e2] gap-3">
          {ADDRESSES.map((a) => (
            <Pressable
              key={a.id}
              onPress={() => {
                setAddressId(a.id);
                setShowNewAddress(false);
              }}
              className={`p-4 rounded-xl border-2 flex-row items-center gap-3 ${addressId === a.id ? "border-black bg-[#f3f3f4]" : "border-[#e3e2e2]"}`}
            >
              <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${addressId === a.id ? "border-black" : "border-[#e3e2e2]"}`}>
                {addressId === a.id && <View className="w-2.5 h-2.5 rounded-full bg-black" />}
              </View>
              <View className="flex-1 items-end">
                <Text className="font-bold text-[#1a1c1c]">{a.label}</Text>
                <Text className="text-[#717171] text-[13px]">{a.address}</Text>
              </View>
              <Text>{a.icon === "home" ? "🏠" : "🏢"}</Text>
            </Pressable>
          ))}
          {showNewAddress ? (
            <View className="gap-2">
              <TextInput
                value={newAddress}
                onChangeText={setNewAddress}
                placeholder="הזן כתובת מלאה, עיר ומספר בית"
                className="bg-[#f3f3f4] border border-black rounded-xl px-4 py-3 text-right"
                placeholderTextColor="#a8a8a8"
                style={{ textAlign: "right" }}
                autoFocus
              />
              <View className="flex-row gap-2 justify-end">
                <Pressable
                  onPress={() => {
                    if (newAddress.trim().length > 5) {
                      setAddressId("new");
                      setShowNewAddress(false);
                    } else Alert.alert("נא להזין כתובת תקינה");
                  }}
                  className="bg-black px-4 py-2 rounded-full"
                >
                  <Text className="text-white font-bold">שמור</Text>
                </Pressable>
                <Pressable onPress={() => setShowNewAddress(false)} className="bg-white border border-[#e3e2e2] px-4 py-2 rounded-full">
                  <Text>ביטול</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <Pressable onPress={() => setShowNewAddress(true)} className="flex-row items-center gap-2 mt-1 self-start">
              <Text className="text-[#D4AF37] font-bold">+ הוסף כתובת חדשה</Text>
            </Pressable>
          )}
          {addressId === "new" && newAddress ? (
            <View className="bg-[#fef9e7] p-3 rounded-xl border border-[#D4AF37]/30">
              <Text className="text-right text-[13px]">📍 {newAddress}</Text>
            </View>
          ) : null}
        </View>

        <Text className="font-bold text-right mt-6">הערות לספר (אופציונלי)</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="לדוגמה: יש חניה בבניין, קומה 3..."
          className="bg-white border border-[#e3e2e2] rounded-2xl px-4 py-4 mt-2 text-right"
          placeholderTextColor="#c6c6c6"
          style={{ textAlign: "right" }}
          multiline
        />

        {/* Summary */}
        <View className="bg-white rounded-[24px] p-5 mt-6 border border-[#e3e2e2]">
          <Text className="font-bold text-right">סיכום הזמנה</Text>
          <View className="flex-row justify-between mt-3">
            <Text className="font-bold">₪{service.price}</Text>
            <Text className="text-[#717171]">{service.name}</Text>
          </View>
          <View className="flex-row justify-between mt-1">
            <Text className="text-[#717171] text-[12px]">
              {time} • {selectedDate.label}
            </Text>
            <Text className="text-[#717171] text-[12px]">📅</Text>
          </View>
          <View className="h-[1px] bg-[#e3e2e2] my-3" />
          <View className="flex-row justify-between">
            <Text className="font-bold text-[18px] text-[#D4AF37]">₪{service.price}</Text>
            <Text className="font-bold">סה״כ לתשלום (לפני טיפ)</Text>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 w-full bg-white border-t border-[#e3e2e2] px-5 py-4" style={{ paddingBottom: 28 }}>
        <Pressable onPress={goToPayment} className="bg-black py-4 rounded-full flex-row items-center gap-2 justify-center">
          <Text className="text-white font-bold text-[16px]">המשך לתשלום</Text>
          <Text className="text-white">←</Text>
        </Pressable>
        <Text className="text-center text-[11px] text-[#717171] mt-2">תשלום מאובטח - לאחר מכן ההזמנה תשלח לספר</Text>
      </View>
    </View>
  );
}
