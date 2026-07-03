import axios from "axios";
import { env } from "@/src/core/config/env";

export const refreshClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: { "Content-Type": "application/json" },
});
