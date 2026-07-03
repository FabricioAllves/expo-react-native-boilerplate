import { Redirect } from "expo-router";
import { useAuthStore } from "@/src/core/auth";
import { LoadingScreen } from "@/src/shared/components";

export default function Index() {
  const status = useAuthStore((s) => s.status);

  if (status === "idle") {
    return <LoadingScreen />;
  }

  return (
    <Redirect
      href={
        status === "authenticated" ? "/(app)/(tabs)/home" : "/(auth)/sign-in"
      }
    />
  );
}
