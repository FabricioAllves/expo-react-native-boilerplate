import { ActivityIndicator } from "react-native";
import { Box, useTheme } from "@/src/core/theme";

export function LoadingScreen() {
  const theme = useTheme();
  return (
    <Box
      flex={1}
      alignItems="center"
      justifyContent="center"
      backgroundColor="mainBackground"
    >
      <ActivityIndicator color={theme.colors.primary} size="large" />
    </Box>
  );
}
