import axios from "axios";
import { env } from "@/src/core/config/env";
import { attachAuthInterceptor } from "./interceptors/auth.interceptor";
import { attachRefreshInterceptor } from "./interceptors/refresh.interceptor";

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: { "Content-Type": "application/json" },
});

attachAuthInterceptor(apiClient);
attachRefreshInterceptor(apiClient);
