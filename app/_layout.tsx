import "../lib/fixDarkMode";
// @ts-ignore
import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { I18nManager, Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";


// כפיית RTL לעברית
if (!I18nManager.isRTL) {
  try {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
  } catch {}
}

export default function RootLayout() {
  const hydrate = useAuthStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: Platform.OS === "ios" ? "default" : "slide_from_right",
          contentStyle: { backgroundColor: "#fbf9f9" },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="barber/[id]" options={{ presentation: "card" }} />
        <Stack.Screen name="booking/[id]" options={{ presentation: "card" }} />
        <Stack.Screen name="tracking/[id]" />
        <Stack.Screen name="rating/[id]" options={{ presentation: "modal" }} />
      </Stack>
    </SafeAreaProvider>
  );
}
