import { useState, useEffect, useMemo } from "react";
import { View, Text, Pressable, Image, ScrollView, TextInput, Modal, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ADDRESSES } from "../../lib/mockData";
import type { Barber } from "../../lib/mockData";
import { useAuthStore } from "../../store/authStore";
import { useFavoritesStore } from "../../store/favoritesStore";
import { hasFirebase, fetchBarbers, subscribeBarbers } from "../../lib/firestore";
import { isFirebaseConfigured } from "../../lib/firebase";
import { seedBarbersToFirestore } from "../../lib/seedBarbers";

type SortKey = "distance" | "rating" | "price_low" | "price_high";

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const toggleFav = useFavoritesStore((s) => s.toggle);
  const isFav = useFavoritesStore((s) => s.isFav);
  const favHydrate = useFavoritesStore((s) => s.hydrate);

  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [loading, setLoading] = useState(true);
  const [addressModal, setAddressModal] = useState(false);
  const [menuModal, setMenuModal] = useState(false);
  const [notifModal, setNotifModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(ADDRESSES[0].address);
  const [query, setQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState<string>("all"); // all | haircut | beard | combo
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("distance");
  const [maxDistance, setMaxDistance] = useState<number>(10); // ק"מ
  const [minRating, setMinRating] = useState<number>(0);
  const [filterModal, setFilterModal] = useState(false);

  useEffect(() => {
    favHydrate();
  }, []);

  useEffect(() => {
    let unsub: any = null;
    const load = async () => {
      setLoading(true);
      if (hasFirebase()) {
        // realtime
        unsub = subscribeBarbers((list) => {
          setBarbers(list);
          setLoading(false);
        });
        // אם אין realtime, fallback ל-fetch
        if (!unsub) {
          const list = await fetchBarbers();
          setBarbers(list);
          setLoading(false);
        }
      } else {
        // אין Firebase - אין דאטה מזויף יותר, מציג ריק עם הסבר
        setBarbers([]);
        setLoading(false);
      }
    };
    load();
    return () => unsub?.();
  }, []);

  const filtered = useMemo(() => {
    let list = [...barbers];
    // חיפוש
    if (query) {
      const q = query.trim();
      list = list.filter((b) => b.name.includes(q) || b.area.includes(q) || b.services.some((s) => s.name.includes(q)));
    }
    // שירות
    if (serviceFilter !== "all") {
      list = list.filter((b) => b.services.some((s) => s.id === serviceFilter));
    }
    // זמין עכשיו
    if (onlyAvailable) list = list.filter((b) => b.available);
    // דירוג
    if (minRating > 0) list = list.filter((b) => b.rating >= minRating);
    // מרחק
    list = list.filter((b) => {
      const d = parseFloat(b.distance) || 0;
      return d <= maxDistance;
    });
    // מיון
    list.sort((a, b) => {
      if (sortBy === "distance") return (parseFloat(a.distance) || 0) - (parseFloat(b.distance) || 0);
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price_low") return a.price - b.price;
      if (sortBy === "price_high") return b.price - a.price;
      return 0;
    });
    return list;
  }, [barbers, query, serviceFilter, onlyAvailable, minRating, maxDistance, sortBy]);

  return (
    <View className="flex-1 bg-[#fbf9f9]">
      <SafeAreaView edges={["top"]} className="bg-white border-b border-[#e3e2e2]/50">
        <View className="flex-row justify-between items-center px-5 py-3">
          <View className="flex-row items-center gap-3">
            <Pressable onPress={() => setMenuModal(true)} className="w-9 h-9 rounded-full bg-white border border-[#e3e2e2] items-center justify-center">
              <Text className="text-[16px]">☰</Text>
            </Pressable>
            <View>
              <Text className="text-[11px] text-[#717171]">שלום {user?.name?.split(" ")[0] || "אורח"}</Text>
              <Pressable onPress={() => setAddressModal(true)} className="flex-row items-center gap-1">
                <Text className="font-bold text-[#1a1c1c] text-[13px]">{selectedAddress}</Text>
                <Text className="text-[11px]">▼</Text>
              </Pressable>
            </View>
          </View>
          <Pressable onPress={() => setNotifModal(true)} className="w-9 h-9 rounded-full bg-[#f3f3f4] items-center justify-center relative">
            <Text className="text-[16px]">🔔</Text>
            <View className="absolute top-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full border-2 border-white" />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* חיפוש + כפתור סינון */}
        <View className="flex-row gap-2">
          <View className="flex-1 bg-white rounded-2xl border border-[#e3e2e2] px-3 py-2.5 flex-row items-center gap-2">
            <Text className="text-[#717171]">🔍</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="חפש ספר, אזור או שירות..."
              className="flex-1 text-right text-[14px]"
              placeholderTextColor="#a8a8a8"
              style={{ textAlign: "right" }}
            />
            {query ? (
              <Pressable onPress={() => setQuery("")}>
                <Text className="text-[#717171]">✕</Text>
              </Pressable>
            ) : null}
          </View>
          <Pressable
            onPress={() => setFilterModal(true)}
            className="bg-black px-4 rounded-2xl items-center justify-center flex-row gap-1.5"
          >
            <Text className="text-white font-bold text-[13px]">סינון</Text>
            <Text className="text-white">⚙️</Text>
            {(serviceFilter !== "all" || onlyAvailable || minRating > 0 || sortBy !== "distance" || maxDistance !== 10) && (
              <View className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            )}
          </Pressable>
        </View>
        {/* צ׳יפס פעיל - מראה מה מסונן כרגע */}
        {(serviceFilter !== "all" || onlyAvailable || minRating > 0) && (
          <View className="flex-row gap-2 mt-3 justify-end flex-wrap">
            {serviceFilter !== "all" && (
              <View className="bg-black px-3 py-1 rounded-full">
                <Text className="text-white text-[11px]">{serviceFilter === "haircut" ? "תספורת" : serviceFilter === "beard" ? "זקן" : "תספורת + זקן"}</Text>
              </View>
            )}
            {onlyAvailable && (
              <View className="bg-[#fef9e7] border border-[#D4AF37] px-3 py-1 rounded-full">
                <Text className="text-[#B8962E] text-[11px] font-bold">זמין עכשיו</Text>
              </View>
            )}
            {minRating > 0 && (
              <View className="bg-black px-3 py-1 rounded-full">
                <Text className="text-white text-[11px]">★ 4.5+</Text>
              </View>
            )}
          </View>
        )}

        {/* כותרת */}
        <View className="flex-row justify-between items-center mt-4">
          <Text className="text-[#717171] text-[12px]">{loading ? "טוען..." : `${filtered.length} תוצאות`}</Text>
          <Text className="font-bold text-[16px] text-[#1a1c1c]">ספרים באזור</Text>
        </View>

        {/* Firebase banner אם לא מחובר */}
        {!isFirebaseConfigured && (
          <View className="bg-[#fff3cd] border border-[#ffe69c] p-3 rounded-xl mt-3">
            <Text className="text-[12px] text-[#664d03] text-right font-bold">⚠️ Firebase לא מחובר - אין דאטה מזויף</Text>
            <Text className="text-[11px] text-[#664d03] text-right mt-1">הגדר EXPO_PUBLIC_FIREBASE_* ב-.env והוסף ספרים ל-collection `barbers` ב-Firestore (verified=true). כרגע מוצג "אין ספרים באזורך".</Text>
          </View>
        )}

        {loading ? (
          <View className="items-center py-12">
            <ActivityIndicator color="#D4AF37" />
            <Text className="text-[#717171] mt-2 text-[12px]">טוען ספרים מ-Firestore...</Text>
          </View>
        ) : filtered.length === 0 ? (
          <View className="bg-white rounded-2xl border border-[#e3e2e2] p-8 items-center mt-4">
            <Text className="text-[40px]">📍</Text>
            <Text className="font-bold text-[16px] text-[#1a1c1c] mt-3">אין ספרים באזורך</Text>
            <Text className="text-[#717171] text-center text-[13px] mt-1 leading-[18px]">
              {hasFirebase() ? "לא נמצאו ספרים שעומדים בסינון הנוכחי. נסה להגדיל טווח ק״מ, להסיר ׳זמין עכשיו׳ או לחפש אזור אחר." : "ה-Firestore ריק או לא מחובר. הוסף ספרים ל-Firestore או שנה סינון."}
            </Text>
            <Pressable
              onPress={() => {
                setQuery("");
                setServiceFilter("all");
                setOnlyAvailable(false);
                setMinRating(0);
                setMaxDistance(10);
                setSortBy("distance");
              }}
              className="bg-black px-5 py-2.5 rounded-full mt-4"
            >
              <Text className="text-white font-bold text-[13px]">נקה סינון</Text>
            </Pressable>
            {hasFirebase() && barbers.length === 0 && (
              <Pressable
                onPress={async () => {
                  try {
                    await seedBarbersToFirestore();
                  } catch (e) {
                    console.error(e);
                  }
                }}
                className="bg-[#D4AF37] px-5 py-2.5 rounded-full mt-3"
              >
                <Text className="text-white font-bold text-[13px]">זרע דאטה לדוגמה (2 ספרים)</Text>
              </Pressable>
            )}
            {!hasFirebase() && (
              <View className="bg-[#fef9e7] p-3 rounded-xl mt-3 border border-[#D4AF37]/30 w-full">
                <Text className="text-[11px] text-[#574500] text-center">כדי לראות ספרים אמיתיים: צור פרויקט ב-Firebase Console, העתק config ל-.env, וצור collection `barbers` עם doc שמכיל verified:true</Text>
              </View>
            )}
          </View>
        ) : (
          <View className="gap-3 mt-3">
            {filtered.map((b) => (
              <Pressable
                key={b.id}
                onPress={() => router.push(`/barber/${b.id}` as any)}
                className="bg-white rounded-2xl overflow-hidden border border-[#e3e2e2] flex-row"
                style={{ elevation: 1 }}
              >
                <View className="w-[36%] relative">
                  <Image source={{ uri: b.image }} className="w-full h-full" resizeMode="cover" />
                  {b.available ? (
                    <View className="absolute top-2 left-2 bg-[#D4AF37]/90 px-2 py-1 rounded-full">
                      <Text className="text-[10px] font-bold text-black">זמין</Text>
                    </View>
                  ) : (
                    <View className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded-full">
                      <Text className="text-[10px] font-bold text-white">לא זמין</Text>
                    </View>
                  )}
                  <Pressable onPress={() => toggleFav(b.id)} className={`absolute bottom-2 right-2 w-7 h-7 rounded-full items-center justify-center ${isFav(b.id) ? "bg-[#D4AF37]" : "bg-white/90"}`}>
                    <Text className={`${isFav(b.id) ? "text-white" : "text-black"} text-[12px]`}>{isFav(b.id) ? "♥" : "♡"}</Text>
                  </Pressable>
                </View>
                <View className="flex-1 p-3 justify-between">
                  <View>
                    <View className="flex-row justify-between">
                      <Text className="font-bold text-[15px] text-[#1a1c1c]">{b.name}</Text>
                      <Text className="font-bold text-[13px] text-[#1a1c1c]">₪{b.price}</Text>
                    </View>
                    <View className="flex-row gap-1 justify-end items-center mt-1">
                      <Text className="text-[11px] text-[#717171]">({b.reviews})</Text>
                      <Text className="font-bold text-[11px]">{b.rating}</Text>
                      <Text className="text-[#D4AF37] text-[11px]">★</Text>
                    </View>
                  </View>
                  <View className="flex-row gap-2 justify-end items-center border-t border-[#f3f3f4] pt-2 mt-2">
                    <View className="flex-row items-center gap-1">
                      <Text className="text-[11px] text-[#717171]">{b.distance}</Text>
                      <Text className="text-[11px]">📍</Text>
                    </View>
                    <View className="w-1 h-1 rounded-full bg-[#e3e2e2]" />
                    <Text className="text-[11px] text-[#717171]">{b.eta}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      {/* סינון - Modal עם כל האפשרויות */}
      <Modal visible={filterModal} transparent animationType="slide" onRequestClose={() => setFilterModal(false)}>
        <Pressable onPress={() => setFilterModal(false)} className="flex-1 bg-black/30 justify-end">
          <Pressable className="bg-white rounded-t-[24px] max-h-[85%]">
            <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
              <View className="w-10 h-1 bg-[#e3e2e2] rounded-full self-center mb-4" />
              <View className="flex-row justify-between items-center">
                <Pressable
                  onPress={() => {
                    setServiceFilter("all");
                    setOnlyAvailable(false);
                    setMinRating(0);
                    setSortBy("distance");
                    setMaxDistance(10);
                  }}
                >
                  <Text className="text-[#D4AF37] font-bold text-[13px]">נקה הכל</Text>
                </Pressable>
                <Text className="font-bold text-[18px] text-[#1a1c1c]">סינון ומיון</Text>
                <Pressable onPress={() => setFilterModal(false)} className="w-8 h-8 rounded-full bg-[#f3f3f4] items-center justify-center">
                  <Text>✕</Text>
                </Pressable>
              </View>

              <Text className="font-bold text-right mt-6 text-[14px]">שירות</Text>
              <View className="flex-row gap-2 mt-2 justify-end">
                {[
                  { id: "all", label: "הכל" },
                  { id: "haircut", label: "תספורת" },
                  { id: "beard", label: "זקן" },
                  { id: "combo", label: "תספורת + זקן" },
                ].map((c) => (
                  <Pressable key={c.id} onPress={() => setServiceFilter(c.id)} className={`px-4 py-2 rounded-full border ${serviceFilter === c.id ? "bg-black border-black" : "bg-white border-[#e3e2e2]"}`}>
                    <Text className={`text-[13px] ${serviceFilter === c.id ? "text-white font-bold" : "text-[#1a1c1c]"}`}>{c.label}</Text>
                  </Pressable>
                ))}
              </View>

              <Text className="font-bold text-right mt-5 text-[14px]">זמינות</Text>
              <Pressable onPress={() => setOnlyAvailable((v) => !v)} className={`mt-2 p-3 rounded-xl border flex-row justify-between items-center ${onlyAvailable ? "bg-[#fef9e7] border-[#D4AF37]" : "bg-[#f3f3f4] border-[#e3e2e2]"}`}>
                <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${onlyAvailable ? "bg-[#D4AF37] border-[#D4AF37]" : "bg-white border-[#e3e2e2]"}`}>
                  {onlyAvailable && <Text className="text-white text-[10px]">✓</Text>}
                </View>
                <Text className={`font-medium ${onlyAvailable ? "text-[#B8962E]" : "text-[#1a1c1c]"}`}>הצג רק זמינים עכשיו</Text>
              </Pressable>

              <Text className="font-bold text-right mt-5 text-[14px]">דירוג מינימלי</Text>
              <View className="flex-row gap-2 mt-2 justify-end">
                {[0, 4, 4.5].map((r) => (
                  <Pressable key={r} onPress={() => setMinRating(r)} className={`px-4 py-2 rounded-full border ${minRating === r ? "bg-black border-black" : "bg-white border-[#e3e2e2]"}`}>
                    <Text className={`text-[13px] ${minRating === r ? "text-white font-bold" : "text-[#1a1c1c]"}`}>{r === 0 ? "הכל" : `★ ${r}+`}</Text>
                  </Pressable>
                ))}
              </View>

              <Text className="font-bold text-right mt-5 text-[14px]">מיון</Text>
              <View className="flex-row gap-2 mt-2 justify-end flex-wrap">
                {[
                  { k: "distance" as SortKey, l: "קרוב ביותר" },
                  { k: "rating" as SortKey, l: "דירוג גבוה" },
                  { k: "price_low" as SortKey, l: "מחיר: זול → יקר" },
                  { k: "price_high" as SortKey, l: "מחיר: יקר → זול" },
                ].map((s) => (
                  <Pressable key={s.k} onPress={() => setSortBy(s.k)} className={`px-3 py-2 rounded-full border ${sortBy === s.k ? "bg-black border-black" : "bg-white border-[#e3e2e2]"}`}>
                    <Text className={`text-[12px] ${sortBy === s.k ? "text-white font-bold" : "text-[#1a1c1c]"}`}>{s.l}</Text>
                  </Pressable>
                ))}
              </View>

              <Text className="font-bold text-right mt-5 text-[14px]">מרחק מקסימלי</Text>
              <View className="flex-row gap-2 mt-2 justify-end">
                {[3, 5, 10, 20].map((d) => (
                  <Pressable key={d} onPress={() => setMaxDistance(d)} className={`px-4 py-2 rounded-full border ${maxDistance === d ? "bg-black border-black" : "bg-white border-[#e3e2e2]"}`}>
                    <Text className={`text-[12px] ${maxDistance === d ? "text-white font-bold" : "text-[#1a1c1c]"}`}>עד {d} ק"מ</Text>
                  </Pressable>
                ))}
              </View>

              <Pressable onPress={() => setFilterModal(false)} className="bg-black py-3 rounded-full items-center mt-6">
                <Text className="text-white font-bold">הצג {filtered.length} תוצאות</Text>
              </Pressable>
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Modals - כתובת / תפריט / התראות - כמו קודם */}
      <Modal visible={addressModal} transparent animationType="slide" onRequestClose={() => setAddressModal(false)}>
        <Pressable onPress={() => setAddressModal(false)} className="flex-1 bg-black/30 justify-end">
          <Pressable className="bg-white rounded-t-[24px] p-6 pb-10">
            <View className="w-10 h-1 bg-[#e3e2e2] rounded-full self-center mb-4" />
            <Text className="font-bold text-[16px] text-right">בחר כתובת</Text>
            <View className="gap-3 mt-4">
              {ADDRESSES.map((a) => (
                <Pressable
                  key={a.id}
                  onPress={() => {
                    setSelectedAddress(a.address);
                    setAddressModal(false);
                  }}
                  className={`p-4 rounded-2xl border-2 flex-row justify-between ${selectedAddress === a.address ? "border-black bg-[#f3f3f4]" : "border-[#e3e2e2]"}`}
                >
                  <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${selectedAddress === a.address ? "border-black" : "border-[#e3e2e2]"}`}>
                    {selectedAddress === a.address && <View className="w-2.5 h-2.5 rounded-full bg-black" />}
                  </View>
                  <View className="items-end">
                    <Text className="font-bold">{a.label}</Text>
                    <Text className="text-[#717171] text-[12px]">{a.address}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal visible={menuModal} transparent animationType="fade" onRequestClose={() => setMenuModal(false)}>
        <Pressable onPress={() => setMenuModal(false)} className="flex-1 bg-black/30">
          <View className="bg-white w-[76%] h-full pt-10 px-6 gap-3">
            <Text className="font-bold text-[18px] text-right">Trimly</Text>
            <Text className="text-[#717171] text-[11px] text-right">הספר שלך מגיע אליך</Text>
            <View className="h-[1px] bg-[#e3e2e2] my-2" />
            {[
              { label: "בית", to: "/(tabs)" },
              { label: "הזמנות", to: "/(tabs)/orders" },
              { label: "מועדפים", to: "/(tabs)/favorites" },
              { label: "פרופיל", to: "/(tabs)/profile" },
            ].map((it) => (
              <Pressable key={it.label} onPress={() => { setMenuModal(false); router.push(it.to as any); }} className="py-3 border-b border-[#f3f3f4]">
                <Text className="text-right font-medium">{it.label}</Text>
              </Pressable>
            ))}
            <Pressable onPress={() => setMenuModal(false)} className="mt-4 bg-black py-3 rounded-full items-center">
              <Text className="text-white font-bold">סגור</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      <Modal visible={notifModal} transparent animationType="slide" onRequestClose={() => setNotifModal(false)}>
        <Pressable onPress={() => setNotifModal(false)} className="flex-1 bg-black/30 justify-end">
          <Pressable className="bg-white rounded-t-[24px] p-6 pb-10 max-h-[65%]">
            <View className="w-10 h-1 bg-[#e3e2e2] rounded-full self-center mb-4" />
            <Text className="font-bold text-[16px] text-right">התראות</Text>
            <View className="bg-[#f3f3f4] p-3 rounded-xl mt-3">
              <Text className="text-right text-[12px] text-[#717171]">התראות אמיתיות יגיעו מ-Firestore + FCM. כרגע אין התראות.</Text>
            </View>
            <Pressable onPress={() => setNotifModal(false)} className="bg-black py-3 rounded-full items-center mt-4">
              <Text className="text-white font-bold">סגור</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
