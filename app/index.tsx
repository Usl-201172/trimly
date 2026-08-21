import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import { useAuthStore } from "../store/authStore";

export default function Index() {
  const { isOnboarded, hasSeenOnboarding } = useAuthStore();

  // עדיין טוען
  if (isOnboarded === undefined) {
    return (
      <View className="flex-1 items-center justify-center bg-[#fbf9f9]">
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  if (isOnboarded) {
    return <Redirect href="/(tabs)" />;
  }
  // תמיד להתחיל ב-welcome, גם אם ראה כבר - ה-welcome ינתב
  return <Redirect href="/(onboarding)/welcome" />;
}
