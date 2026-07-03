import * as SplashScreen from "expo-splash-screen";
import { type ReactNode, useEffect } from "react";
import { authEvents } from "./auth.events";
import { authService } from "./auth.service";
import { useAuthStore } from "./auth.store";
import { tokenService } from "./token.service";

export function AuthProvider({ children }: { children: ReactNode }) {
  const setSession = useAuthStore((s) => s.setSession);
  const clearSession = useAuthStore((s) => s.clearSession);
  const setStatus = useAuthStore((s) => s.setStatus);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        await tokenService.hydrate();
        if (!tokenService.getAccessToken()) {
          if (mounted) setStatus("unauthenticated");
          return;
        }
        const user = await authService.getMe();
        if (mounted) setSession(user);
      } catch {
        await tokenService.clear().catch(() => {});
        if (mounted) clearSession();
      } finally {
        // Esconde o splash em qualquer rota de entrada (deep-link, refresh na
        // web), não só quando app/index monta.
        SplashScreen.hideAsync().catch(() => {});
      }
    })();

    const unsubscribe = authEvents.onUnauthorized(() => clearSession());

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, [setSession, clearSession, setStatus]);

  return <>{children}</>;
}
