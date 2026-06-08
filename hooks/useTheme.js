import { useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return {
    isDark,
    colors: isDark ? Colors.dark : Colors.light,
    primary: Colors.primary,
    warning: Colors.warning,
  };
}
