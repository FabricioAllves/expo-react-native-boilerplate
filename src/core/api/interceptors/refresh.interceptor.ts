import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";
import { authEvents } from "@/src/core/auth/auth.events";
import { tokenService } from "@/src/core/auth/token.service";
import { endpoints } from "../endpoints";
import { refreshClient } from "../refresh-client";
import type { ApiResponse } from "../types";

interface RetriableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface RefreshResult {
  accessToken: string;
  refreshToken: string;
}

// Deduplica refresh concorrente: várias requisições que recebem 401 ao mesmo
// tempo aguardam a MESMA chamada de refresh, em vez de dispararem uma cada.
let refreshPromise: Promise<string> | null = null;

async function performRefresh(): Promise<string> {
  const refreshToken = tokenService.getRefreshToken();
  if (!refreshToken) {
    throw new Error("Sem refresh token");
  }
  const { data } = await refreshClient.post<ApiResponse<RefreshResult>>(
    endpoints.auth.refresh,
    { refreshToken },
  );
  await tokenService.setTokens(data.data.accessToken, data.data.refreshToken);
  return data.data.accessToken;
}

export function attachRefreshInterceptor(client: AxiosInstance): void {
  client.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const original = error.config as RetriableConfig | undefined;

      if (error.response?.status !== 401 || !original || original._retry) {
        return Promise.reject(error);
      }
      original._retry = true;

      if (!tokenService.getRefreshToken()) {
        await tokenService.clear();
        authEvents.emitUnauthorized();
        return Promise.reject(error);
      }

      try {
        refreshPromise = refreshPromise ?? performRefresh();
        const accessToken = await refreshPromise;
        original.headers.set("Authorization", `Bearer ${accessToken}`);
        return client(original);
      } catch (refreshError) {
        await tokenService.clear();
        authEvents.emitUnauthorized();
        return Promise.reject(refreshError);
      } finally {
        refreshPromise = null;
      }
    },
  );
}
