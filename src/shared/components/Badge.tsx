import { Box, Text } from "@/src/core/theme";

interface BadgeProps {
  label: string;
}

export function Badge({ label }: BadgeProps) {
  return (
    <Box
      backgroundColor="primary"
      borderRadius="full"
      paddingHorizontal="s"
      paddingVertical="xs"
      alignSelf="flex-start"
    >
      <Text variant="caption" color="primaryContrast">
        {label}
      </Text>
    </Box>
  );
}
