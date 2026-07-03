import { type ApiResponse, apiClient, endpoints, unwrap } from "@/src/core/api";
import { env } from "@/src/core/config/env";
import { mapPost } from "./post.mapper";
import type { Post, PostDTO } from "./post.types";

const MOCK: PostDTO[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `Post de exemplo ${i + 1}`,
  body: "Conteúdo de exemplo gerado pelo boilerplate para demonstrar a lista com React Query e FlashList.",
}));

export const postService = {
  async list(): Promise<Post[]> {
    if (env.apiMocked) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK.map(mapPost)), 600);
      });
    }
    const res = await apiClient.get<ApiResponse<PostDTO[]>>(
      endpoints.posts.list,
    );
    return unwrap<PostDTO[]>(res).map(mapPost);
  },
};
