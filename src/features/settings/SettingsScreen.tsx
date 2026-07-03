import { Pressable } from "react-native";
import { useAuth } from "@/src/core/auth";
import { Box, Text, type ThemeMode, useThemeStore } from "@/src/core/theme";
import { Button, ScreenScrollView } from "@/src/shared/components";

const MODES: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "system", label: "Sistema" },
];

export function SettingsScreen() {
  const { user, signOut } = useAuth();
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);

  return (
    <ScreenScrollView>
      <Text variant="header" marginBottom="l">
        Ajustes
      </Text>

      <Box marginBottom="xl">
        <Text variant="caption" marginBottom="s">
          TEMA
        </Text>
        <Box flexDirection="row" style={{ gap: 8 }}>
          {MODES.map((m) => (
            <Pressable
              key={m.value}
              onPress={() => setMode(m.value)}
              style={{ flex: 1 }}
            >
              <Box
                backgroundColor={
                  mode === m.value ? "primary" : "cardBackground"
                }
                borderColor="border"
                borderWidth={1}
                borderRadius="m"
                padding="m"
                alignItems="center"
              >
                <Text color={mode === m.value ? "primaryContrast" : "text"}>
                  {m.label}
                </Text>
              </Box>
            </Pressable>
          ))}
        </Box>
      </Box>

      <Box marginBottom="xl">
        <Text variant="caption" marginBottom="s">
          CONTA
        </Text>
        <Text variant="body">{user?.name}</Text>
        <Text variant="caption">{user?.email}</Text>
      </Box>

      <Button label="Sair" variant="outline" onPress={signOut} />
    </ScreenScrollView>
  );
}
