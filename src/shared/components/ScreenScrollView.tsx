import type { ReactNode } from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/src/core/theme";

export function ScreenScrollView({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.mainBackground }}
      contentContainerStyle={{
        padding: theme.spacing.l,
        paddingTop: insets.top + theme.spacing.l,
        paddingBottom: insets.bottom + theme.spacing.l,
      }}
    >
      {children}
    </ScrollView>
  );
}
