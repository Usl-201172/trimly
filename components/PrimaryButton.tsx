import { Pressable, Text, ActivityIndicator } from "react-native";

export function PrimaryButton({
  title,
  onPress,
  variant = "primary",
  loading,
  disabled,
}: {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "outline" | "ghost";
  loading?: boolean;
  disabled?: boolean;
}) {
  const base = "w-full py-4 rounded-full items-center justify-center flex-row";
  const styles = {
    primary: "bg-[#D4AF37] active:bg-[#B8962E]",
    outline: "bg-transparent border border-[#d0c5af]",
    ghost: "bg-[#eeeeee]",
  };
  const textStyles = {
    primary: "text-white font-bold",
    outline: "text-[#1a1c1c] font-semibold",
    ghost: "text-[#1a1c1c] font-semibold",
  };
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      className={`${base} ${styles[variant]} ${disabled ? "opacity-50" : ""}`}
      style={{ elevation: variant === "primary" ? 2 : 0 }}
    >
      {loading ? <ActivityIndicator color={variant === "primary" ? "white" : "black"} /> : <Text className={`text-[16px] text-center ${textStyles[variant]}`}>{title}</Text>}
    </Pressable>
  );
}
