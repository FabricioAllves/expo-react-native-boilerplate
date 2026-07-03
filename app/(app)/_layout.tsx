import { Redirect, Stack } from "expo-router";
import { useAuthStore } from "@/src/core/auth";
import { LoadingScreen } from "@/src/shared/components";

export default function AppLayout() {
  const status = useAuthStore((s) => s.status);

  if (status === "idle") {
    return <LoadingScreen />;
  }
  if (status !== "authenticated") {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
