export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignInResult {
  user: User;
  tokens: AuthTokens;
}
