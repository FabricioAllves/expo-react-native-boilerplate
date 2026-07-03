import { Image } from "react-native";
import { Box, Text } from "@/src/core/theme";

interface AvatarProps {
  name: string;
  uri?: string;
  size?: number;
}

export function Avatar({ name, uri, size = 40 }: AvatarProps) {
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Box
      width={size}
      height={size}
      borderRadius="full"
      backgroundColor="primary"
      alignItems="center"
      justifyContent="center"
    >
      <Text color="primaryContrast" fontWeight="600">
        {initials}
      </Text>
    </Box>
  );
}
