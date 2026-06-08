import { Text, StyleSheet } from "react-native";

const GLYPHS = {
  "flight-takeoff": "🛫",
  "flight-land": "🛬",
  "arrow-forward": "→",
  "arrow-back": "←",
  schedule: "🕐",
  "access-time": "🕑",
  height: "↑",
  speed: "⚡",
};

export default function Icon({ name, size = 20, color = "#333", style }) {
  return (
    <Text
      style={[styles.icon, { fontSize: size, color }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      {GLYPHS[name] ?? "•"}
    </Text>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 24,
    textAlign: "center",
  },
});
