import type { Ref } from "react";
import { TextInput, type TextInputProps } from "react-native";
import { Box, Text, useTheme } from "@/src/core/theme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  ref?: Ref<TextInput>;
}

export function Input({ label, error, ref, ...rest }: InputProps) {
  const theme = useTheme();

  return (
    <Box marginBottom="m">
      {label ? (
        <Text variant="caption" marginBottom="xs">
          {label}
        </Text>
      ) : null}
      <Box
        borderWidth={1}
        borderColor={error ? "danger" : "border"}
        borderRadius="m"
        paddingHorizontal="m"
      >
        <TextInput
          ref={ref}
          placeholderTextColor={theme.colors.textMuted}
          style={{
            paddingVertical: theme.spacing.m,
            color: theme.colors.text,
            fontSize: 16,
          }}
          {...rest}
        />
      </Box>
      {error ? (
        <Text variant="caption" color="danger" marginTop="xs">
          {error}
        </Text>
      ) : null}
    </Box>
  );
}
