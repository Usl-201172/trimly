// חייב לרוץ לפני כל import של nativewind / react-native-css-interop
try {
  // @ts-ignore
  const { StyleSheet } = require("react-native");
  if (StyleSheet?.setFlag) {
    StyleSheet.setFlag("darkMode", "class");
  }
} catch {}
try {
  // @ts-ignore
  const interop = require("react-native-css-interop/dist/runtime/web/stylesheet");
  if (interop?.StyleSheet?.setFlag) {
    interop.StyleSheet.setFlag("darkMode", "class");
  }
} catch {}
