import { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, Pressable, Modal, Alert, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { BARBERS } from "../../lib/mockData";
import type { Barber } from "../../lib/mockData";
import { useFavoritesStore } from "../../store/favoritesStore";
import { hasFirebase, fetchBarberById } from "../../lib/firestore";

export default function BarberProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [barber, setBarber] = useState<Barber | null>(BARBERS.find((b) => b.id === id) || BARBERS[0]);
  const [loading, setLoading] = useState(false);
  const toggleFav = useFavoritesStore((s) => s.toggle);
  const isFav = useFavoritesStore((s) => s.isFav(id as string));
  const hydrate = useFavoritesStore((s) => s.hydrate);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    hydrate();
  }, []);

  useEffect(() => {
    if (hasFirebase() && id) {
      setLoading(true);
      fetchBarberById(id as string).then((fb) => {
        if (fb) setBarber(fb);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading && !barber) {
    return (
      <View className="flex-1 bg-[#fbf9f9] items-center justify-center">
        <ActivityIndicator color="#D4AF37" />
      </View>
    );
  }
  if (!barber) {
    return (
      <View className="flex-1 bg-[#fbf9f9] items-center justify-center px-6">
        <Text className="font-bold">ספר לא נמצא</Text>
        <Pressable onPress={() => router.back()} className="bg-black px-6 py-3 rounded-full mt-3">
          <Text className="text-white">חזרה</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#fbf9f9]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 120 }}>
        <View className="h-[42vh] relative">
          <Image source={{ uri: barber.image }} className="w-full h-full" resizeMode="cover" />
          <View className="absolute inset-0 bg-black/20" />
          <SafeAreaView className="absolute top-0 w-full flex-row justify-between px-5 pt-2">
            <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-white/90 items-center justify-center">
              <Text>→</Text>
            </Pressable>
            <View className="flex-row gap-3">
              <Pressable onPress={() => Alert.alert("שיתוף", `שיתוף פרופיל של ${barber.name}`)} className="w-10 h-10 rounded-full bg-white/90 items-center justify-center">
                <Text>↗</Text>
              </Pressable>
              <Pressable onPress={() => toggleFav(barber.id)} className={`w-10 h-10 rounded-full items-center justify-center ${isFav ? "bg-[#D4AF37]" : "bg-white/90"}`}>
                <Text className={isFav ? "text-white" : "text-black"}>{isFav ? "♥" : "♡"}</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </View>

        <View className="bg-white rounded-t-[24px] -mt-6 px-6 pt-6 pb-6" style={{ elevation: 4 }}>
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-[24px] font-bold text-[#1a1c1c]">{barber.name}</Text>
              <View className="flex-row items-center gap-2 mt-1">
                <Text className="text-[#D4AF37]">★</Text>
                <Text className="font-bold text-[#1a1c1c]">{barber.rating}</Text>
                <Text className="text-[#717171]">· {barber.reviews} ביקורות</Text>
              </View>
            </View>
            <View className={`px-3 py-1 rounded-full ${barber.available ? "bg-[#fef9e7]" : "bg-[#f3f3f4]"}`}>
              <Text className={`text-[11px] font-bold ${barber.available ? "text-[#B8962E]" : "text-[#717171]"}`}>{barber.available ? "זמין עכשיו" : "לא זמין"}</Text>
            </View>
          </View>

          <View className="flex-row gap-2 mt-4">
            <View className="bg-[#F7F7F7] px-3 py-2 rounded-full border border-[#e3e2e2] flex-row items-center gap-1">
              <Text className="text-[12px]">🏆</Text>
              <Text className="text-[12px] text-[#717171]">{barber.experience}</Text>
            </View>
            <View className="bg-[#F7F7F7] px-3 py-2 rounded-full border border-[#e3e2e2] flex-row items-center gap-1">
              <Text className="text-[12px]">📍</Text>
              <Text className="text-[12px] text-[#717171]">{barber.area}</Text>
            </View>
          </View>

          <Text className="text-[#4c4546] mt-4 leading-[22px] text-right">{barber.bio}</Text>

          <View className="h-[1px] bg-[#e3e2e2] my-6" />

          <Text className="font-bold text-[18px] text-[#1a1c1c] text-right">גלריית עבודות - לחץ להגדלה</Text>
          {barber.portfolio.length === 0 ? (
            <Text className="text-[#717171] text-right text-[12px] mt-2">אין עבודות עדיין</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3" contentContainerStyle={{ gap: 12 }}>
              {barber.portfolio.map((p, i) => (
                <Pressable key={i} onPress={() => setLightboxIdx(i)} className="w-40 h-52 rounded-2xl overflow-hidden border border-[#e3e2e2]">
                  <Image source={{ uri: p }} className="w-full h-full" resizeMode="cover" />
                  <View className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded-full">
                    <Text className="text-white text-[10px]">🔍 הגדל</Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          )}

          <View className="h-[1px] bg-[#e3e2e2] my-6" />

          <Text className="font-bold text-[18px] text-[#1a1c1c] text-right">שירותים ומחירים</Text>
          <View className="gap-3 mt-3">
            {barber.services.map((s: any) => (
              <View key={s.id} className="bg-[#F7F7F7] p-4 rounded-2xl flex-row justify-between items-center">
                <View className="items-end">
                  <Text className="font-bold text-[16px] text-[#1a1c1c]">{s.price} ₪</Text>
                  <Text className="text-[11px] text-[#717171]">{s.duration} דק׳</Text>
                </View>
                <View className="flex-1 mr-4">
                  <Text className="font-bold text-[#1a1c1c] text-right">{s.name}</Text>
                  <Text className="text-[#717171] text-[12px] text-right">{s.description || ""}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <Modal visible={lightboxIdx !== null} transparent animationType="fade" onRequestClose={() => setLightboxIdx(null)}>
        <View className="flex-1 bg-black/90 items-center justify-center px-4">
          <Pressable onPress={() => setLightboxIdx(null)} className="absolute top-12 right-6 w-10 h-10 rounded-full bg-white/20 items-center justify-center z-10">
            <Text className="text-white text-[20px]">✕</Text>
          </Pressable>
          {lightboxIdx !== null && (
            <>
              <Image source={{ uri: barber.portfolio[lightboxIdx] }} className="w-full h-[65%] rounded-2xl" resizeMode="contain" />
              <View className="flex-row gap-4 mt-6">
                <Pressable disabled={lightboxIdx === 0} onPress={() => setLightboxIdx((i) => (i !== null && i > 0 ? i - 1 : i))} className={`px-6 py-3 rounded-full ${lightboxIdx === 0 ? "bg-white/10" : "bg-white"}`}>
                  <Text className={lightboxIdx === 0 ? "text-white/40" : "text-black font-bold"}>← הקודם</Text>
                </Pressable>
                <Pressable disabled={lightboxIdx === barber.portfolio.length - 1} onPress={() => setLightboxIdx((i) => (i !== null && i < barber.portfolio.length - 1 ? i + 1 : i))} className={`px-6 py-3 rounded-full ${lightboxIdx === barber.portfolio.length - 1 ? "bg-white/10" : "bg-white"}`}>
                  <Text className={lightboxIdx === barber.portfolio.length - 1 ? "text-white/40" : "text-black font-bold"}>הבא →</Text>
                </Pressable>
              </View>
              <Text className="text-white/60 mt-4">{lightboxIdx + 1} / {barber.portfolio.length}</Text>
            </>
          )}
        </View>
      </Modal>

      <View className="absolute bottom-0 w-full bg-white border-t border-[#e3e2e2] px-5 py-4 flex-row justify-between items-center" style={{ paddingBottom: 28 }}>
        <View className="items-end">
          <Text className="font-bold text-[18px] text-[#1a1c1c]">החל מ-₪{barber.price}</Text>
          <Text className="text-[11px] text-[#717171]">{barber.area}</Text>
        </View>
        <Pressable onPress={() => router.push(`/booking/${barber.id}` as any)} className="bg-[#D4AF37] px-8 py-4 rounded-full">
          <Text className="text-white font-bold text-[16px]">הזמן עכשיו</Text>
        </Pressable>
      </View>
    </View>
  );
}
