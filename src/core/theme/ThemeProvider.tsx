import { ThemeProvider as RestyleProvider } from "@shopify/restyle";
import type { ReactNode } from "react";
import { useColorScheme } from "react-native";
import theme from "./base-theme";
import { darkTheme } from "./dark-theme";
import { useThemeStore } from "./theme.store";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useThemeStore((s) => s.mode);
  const systemScheme = useColorScheme();
  const isDark = mode === "system" ? systemScheme === "dark" : mode === "dark";

  return (
    <RestyleProvider theme={isDark ? darkTheme : theme}>
      {children}
    </RestyleProvider>
  );
}
