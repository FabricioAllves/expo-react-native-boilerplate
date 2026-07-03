export const endpoints = {
  auth: {
    signIn: "/auth/sign-in",
    refresh: "/auth/refresh",
    me: "/auth/me",
  },
  posts: {
    list: "/posts",
  },
} as const;
