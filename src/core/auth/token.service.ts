import { secureStore } from "@/src/core/storage";

const ACCESS_KEY = "auth.accessToken";
const REFRESH_KEY = "auth.refreshToken";

let accessToken: string | null = null;
let refreshToken: string | null = null;

export const tokenService = {
  getAccessToken: (): string | null => accessToken,
  getRefreshToken: (): string | null => refreshToken,
  async hydrate(): Promise<void> {
    accessToken = await secureStore.get(ACCESS_KEY);
    refreshToken = await secureStore.get(REFRESH_KEY);
  },
  async setTokens(access: string, refresh: string): Promise<void> {
    accessToken = access;
    refreshToken = refresh;
    await secureStore.set(ACCESS_KEY, access);
    await secureStore.set(REFRESH_KEY, refresh);
  },
  async clear(): Promise<void> {
    accessToken = null;
    refreshToken = null;
    await secureStore.remove(ACCESS_KEY);
    await secureStore.remove(REFRESH_KEY);
  },
};
