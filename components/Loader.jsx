import { View, ActivityIndicator, StyleSheet } from "react-native";

import { useTheme } from "../hooks/useTheme";

export default function Loader() {
  const { primary } = useTheme();

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", paddingTop: 40 },
});
