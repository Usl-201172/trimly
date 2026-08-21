import { useEffect } from "react";
import { View, Text, Image, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { BARBERS } from "../../lib/mockData";
import { useFavoritesStore } from "../../store/favoritesStore";

export default function FavoritesScreen() {
  const router = useRouter();
  const ids = useFavoritesStore((s) => s.ids);
  const hydrate = useFavoritesStore((s) => s.hydrate);
  const toggle = useFavoritesStore((s) => s.toggle);

  useEffect(() => {
    hydrate();
  }, []);

  const favBarbers = BARBERS.filter((b) => ids.includes(b.id));

  if (favBarbers.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-[#fbf9f9] items-center justify-center px-6">
        <Text className="text-[48px]">♡</Text>
        <Text className="text-[18px] font-bold text-[#1a1c1c] mt-4">אין מועדפים עדיין</Text>
        <Text className="text-[#717171] mt-1 text-center">לחץ על ה-♡ בפרופיל של ספר כדי לשמור אותו כאן</Text>
        <Pressable onPress={() => router.push("/(tabs)" as any)} className="bg-black px-6 py-3 rounded-full mt-6">
          <Text className="text-white font-bold">גלה ספרים</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9]">
      <View className="px-5 py-3 border-b border-[#e3e2e2] bg-white">
        <Text className="font-bold text-[20px] text-[#1a1c1c] text-right">מועדפים ❤️</Text>
        <Text className="text-[#717171] text-right text-[12px]">{favBarbers.length} ספרים שמורים</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100, gap: 12 }}>
        {favBarbers.map((b) => (
          <Pressable
            key={b.id}
            onPress={() => router.push(`/barber/${b.id}` as any)}
            className="bg-white rounded-[24px] p-4 flex-row gap-4 border border-[#e3e2e2] items-center"
          >
            <Image source={{ uri: b.image }} className="w-16 h-16 rounded-full" />
            <View className="flex-1">
              <Text className="font-bold text-[#1a1c1c] text-right">{b.name}</Text>
              <View className="flex-row gap-1 justify-end items-center mt-1">
                <Text className="text-[#717171] text-[12px]">({b.reviews})</Text>
                <Text className="font-bold text-[12px]">{b.rating}</Text>
                <Text className="text-[#D4AF37]">★</Text>
              </View>
              <Text className="text-[#717171] text-[11px] text-right mt-1">
                {b.area} • ₪{b.price}
              </Text>
            </View>
            <Pressable
              onPress={() => toggle(b.id)}
              className="w-10 h-10 rounded-full bg-[#fef9e7] items-center justify-center border border-[#D4AF37]"
            >
              <Text className="text-[#D4AF37] font-bold">♥</Text>
            </Pressable>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
