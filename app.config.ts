import type { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? "RN Boilerplate",
  slug: config.slug ?? "rn-boilerplate",
  extra: {
    ...(config.extra ?? {}),
    apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:3333",
    apiTimeout: Number(process.env.EXPO_PUBLIC_API_TIMEOUT ?? 15000),
    apiMocked: (process.env.EXPO_PUBLIC_API_MOCKED ?? "true") === "true",
  },
});
