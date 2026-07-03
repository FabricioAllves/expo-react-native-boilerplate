import { Link, Stack } from "expo-router";
import { Box, Text } from "@/src/core/theme";

export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops" }} />
      <Box
        flex={1}
        alignItems="center"
        justifyContent="center"
        backgroundColor="mainBackground"
        padding="l"
      >
        <Text variant="subheader" marginBottom="m">
          Tela não encontrada
        </Text>
        <Link href="/">
          <Text color="primary">Voltar ao início</Text>
        </Link>
      </Box>
    </>
  );
}
