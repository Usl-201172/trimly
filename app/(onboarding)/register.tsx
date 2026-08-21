import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

export default function RegisterScreen() {
  const router = useRouter();
  const userType = useAuthStore((s) => s.userType);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [loading, setLoading] = useState(false);

  const sendCode = () => {
    if (phone.length < 9) {
      Alert.alert("שגיאה", "נא להזין מספר טלפון תקין");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("code");
      Alert.alert("קוד נשלח", "הקוד הוא 123456 (דמו)");
    }, 800);
  };

  const verify = () => {
    if (code !== "123456" && code !== "1234") {
      Alert.alert("קוד שגוי", "הקוד הנכון לדמו הוא 123456");
      return;
    }
    // ב-MVP נשמור זמנית ונמשיך לפרופיל
    router.push("/(onboarding)/profile");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fbf9f9]">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" className="px-6">
        <Pressable onPress={() => router.back()} className="w-10 h-10 rounded-full bg-white items-center justify-center mt-2 self-start">
          <Text className="text-[20px]">←</Text>
        </Pressable>

        <View className="flex-1 justify-center max-w-[420px] w-full self-center py-8">
          <Text className="text-[24px] font-bold text-[#1a1c1c] text-center">
            {userType === "barber" ? "הצטרף כספר" : "הרשמה ל-Trimly"}
          </Text>
          <Text className="text-[#717171] text-center mt-2">התחברות מהירה ומאובטחת</Text>

          {step === "phone" ? (
            <>
              <View className="mt-8 gap-4">
                <View className="bg-white rounded-2xl border border-[#e3e2e2] px-4 py-4 flex-row items-center gap-3">
                  <Text className="text-[#717171]">🇮🇱 +972</Text>
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    placeholder="50-123-4567"
                    keyboardType="phone-pad"
                    className="flex-1 text-right text-[18px] text-[#1a1c1c]"
                    placeholderTextColor="#c6c6c6"
                    maxLength={10}
                    style={{ textAlign: "right" }}
                  />
                </View>

                <Pressable
                  onPress={sendCode}
                  disabled={loading}
                  className={`py-4 rounded-full items-center ${loading ? "bg-[#c6c6c6]" : "bg-black"}`}
                >
                  <Text className="text-white font-bold text-[16px]">{loading ? "שולח..." : "שלח קוד אימות"}</Text>
                </Pressable>

                <View className="flex-row items-center gap-3 my-4">
                  <View className="flex-1 h-[1px] bg-[#e3e2e2]" />
                  <Text className="text-[#717171]">או</Text>
                  <View className="flex-1 h-[1px] bg-[#e3e2e2]" />
                </View>

                <Pressable
                  onPress={() => Alert.alert("בקרוב", "Google Login יחובר ל-Firebase")}
                  className="bg-white border border-[#e3e2e2] py-4 rounded-full items-center flex-row justify-center gap-2"
                >
                  <Text className="text-[18px]">G</Text>
                  <Text className="font-semibold text-[#1a1c1c]">המשך עם Google</Text>
                </Pressable>
                <Pressable
                  onPress={() => Alert.alert("בקרוב", "Apple Login יחובר ל-Firebase")}
                  className="bg-black py-4 rounded-full items-center flex-row justify-center gap-2"
                >
                  <Text className="text-white text-[18px]"></Text>
                  <Text className="font-semibold text-white">המשך עם Apple</Text>
                </Pressable>

                <Text className="text-center text-[12px] text-[#717171] mt-2">
                  בהרשמה אתה מסכים ל<Text className="underline"> תנאי השימוש </Text> ו<Text className="underline"> מדיניות הפרטיות</Text>
                </Text>
              </View>
            </>
          ) : (
            <>
              <View className="mt-8">
                <Text className="text-center text-[#1a1c1c]">שלחנו קוד ל-{phone}</Text>
                <View className="bg-white rounded-2xl border-2 border-black px-4 py-4 mt-4">
                  <TextInput
                    value={code}
                    onChangeText={setCode}
                    placeholder="123456"
                    keyboardType="number-pad"
                    className="text-center text-[24px] tracking-[8px] text-black"
                    maxLength={6}
                    placeholderTextColor="#c6c6c6"
                    autoFocus
                  />
                </View>
                <Pressable onPress={verify} className="bg-[#D4AF37] py-4 rounded-full items-center mt-4">
                  <Text className="text-white font-bold text-[16px]">אימות והמשך</Text>
                </Pressable>
                <Pressable onPress={() => setStep("phone")} className="mt-4 items-center">
                  <Text className="text-[#717171] underline">שנה מספר</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
