import { Tabs } from "expo-router";
import { Text, View } from "react-native";

function TabIcon({ label, focused, icon }: { label: string; focused: boolean; icon: string }) {
  return (
    <View className={`items-center justify-center px-4 py-1 rounded-xl ${focused ? "bg-[#fef9e7]" : ""}`}>
      <Text className={`text-[22px] ${focused ? "opacity-100" : "opacity-60"}`}>{icon}</Text>
      <Text className={`text-[10px] mt-1 ${focused ? "text-[#D4AF37] font-bold" : "text-[#717171]"}`}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 72,
          paddingTop: 8,
          backgroundColor: "white",
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: "#000",
          shadowOpacity: 0.06,
          shadowRadius: 16,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="בית" focused={focused} icon="🏠" />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="הזמנות" focused={focused} icon="📅" />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="מועדפים" focused={focused} icon="❤️" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="פרופיל" focused={focused} icon="👤" />,
        }}
      />
    </Tabs>
  );
}
