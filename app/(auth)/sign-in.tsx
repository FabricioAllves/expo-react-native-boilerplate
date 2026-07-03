import { Box, Text } from "@/src/core/theme";
import { SignInForm } from "@/src/features/auth/components/SignInForm";
import { ScreenScrollView } from "@/src/shared/components";

export default function SignIn() {
  return (
    <ScreenScrollView>
      <Box marginBottom="xl">
        <Text variant="header">Bem-vindo</Text>
        <Text variant="caption">
          Entre com qualquer e-mail e senha (modo mock).
        </Text>
      </Box>
      <SignInForm />
    </ScreenScrollView>
  );
}
