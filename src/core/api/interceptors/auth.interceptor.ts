import type { AxiosInstance } from "axios";
import { tokenService } from "@/src/core/auth/token.service";

export function attachAuthInterceptor(client: AxiosInstance): void {
  client.interceptors.request.use((config) => {
    const token = tokenService.getAccessToken();
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  });
}
