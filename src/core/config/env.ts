import Constants from "expo-constants";
import { z } from "zod";

const schema = z.object({
  apiBaseUrl: z.url(),
  apiTimeout: z.coerce.number().default(15000),
  apiMocked: z.boolean().default(true),
});

export type Env = z.infer<typeof schema>;

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, unknown>;

export const env: Env = schema.parse({
  apiBaseUrl: extra.apiBaseUrl ?? "http://localhost:3333",
  apiTimeout: extra.apiTimeout ?? 15000,
  apiMocked: extra.apiMocked ?? true,
});
