import { type ApiResponse, apiClient, endpoints, unwrap } from "@/src/core/api";
import { env } from "@/src/core/config/env";
import type { SignInInput, SignInResult, User } from "./auth.types";

const MOCK_USER: User = {
  id: "1",
  name: "Dev User",
  email: "dev@boilerplate.com",
};

function mockDelay<T>(value: T, ms = 600): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

export const authService = {
  async signIn(input: SignInInput): Promise<SignInResult> {
    if (env.apiMocked) {
      if (!input.email || !input.password) {
        throw new Error("Credenciais inválidas");
      }
      return mockDelay({
        user: { ...MOCK_USER, email: input.email },
        tokens: {
          accessToken: "mock-access-token",
          refreshToken: "mock-refresh-token",
        },
      });
    }
    const res = await apiClient.post<ApiResponse<SignInResult>>(
      endpoints.auth.signIn,
      input,
    );
    return unwrap<SignInResult>(res);
  },

  async getMe(): Promise<User> {
    if (env.apiMocked) {
      return mockDelay(MOCK_USER);
    }
    const res = await apiClient.get<ApiResponse<User>>(endpoints.auth.me);
    return unwrap<User>(res);
  },
};
