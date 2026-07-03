import { authService } from "./auth.service";
import { useAuthStore } from "./auth.store";
import type { SignInInput } from "./auth.types";
import { tokenService } from "./token.service";

export function useAuth() {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const setSession = useAuthStore((s) => s.setSession);
  const clearSession = useAuthStore((s) => s.clearSession);

  async function signIn(input: SignInInput): Promise<void> {
    const { user, tokens } = await authService.signIn(input);
    await tokenService.setTokens(tokens.accessToken, tokens.refreshToken);
    setSession(user);
  }

  async function signOut(): Promise<void> {
    await tokenService.clear();
    clearSession();
  }

  return {
    status,
    user,
    isAuthenticated: status === "authenticated",
    signIn,
    signOut,
  };
}
