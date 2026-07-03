import { ActivityIndicator, Pressable } from "react-native";
import { Box, Text, useTheme } from "@/src/core/theme";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "outline";
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  loading,
  disabled,
}: ButtonProps) {
  const theme = useTheme();
  const isPrimary = variant === "primary";

  return (
    <Pressable onPress={onPress} disabled={disabled || loading}>
      <Box
        backgroundColor={isPrimary ? "primary" : "cardBackground"}
        borderColor="primary"
        borderWidth={isPrimary ? 0 : 1}
        borderRadius="m"
        paddingVertical="m"
        paddingHorizontal="l"
        alignItems="center"
        opacity={disabled ? 0.5 : 1}
      >
        {loading ? (
          <ActivityIndicator
            color={
              isPrimary ? theme.colors.primaryContrast : theme.colors.primary
            }
          />
        ) : (
          <Text
            variant="button"
            color={isPrimary ? "primaryContrast" : "primary"}
          >
            {label}
          </Text>
        )}
      </Box>
    </Pressable>
  );
}
