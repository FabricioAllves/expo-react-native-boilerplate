import { useAuth } from "@/src/core/auth";
import { Box, Text } from "@/src/core/theme";
import { Avatar, ScreenScrollView } from "@/src/shared/components";

export function HomeScreen() {
  const { user } = useAuth();

  return (
    <ScreenScrollView>
      <Box flexDirection="row" alignItems="center" marginBottom="l">
        <Avatar name={user?.name ?? "?"} />
        <Box marginLeft="m">
          <Text variant="subheader">Olá, {user?.name ?? "visitante"}</Text>
          <Text variant="caption">{user?.email}</Text>
        </Box>
      </Box>
      <Text variant="body">
        Bem-vindo ao boilerplate. Edite esta tela em src/features/home.
      </Text>
    </ScreenScrollView>
  );
}
