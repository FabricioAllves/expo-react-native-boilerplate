import type { Post, PostDTO } from "./post.types";

const EXCERPT_MAX_LENGTH = 80;

export function mapPost(dto: PostDTO): Post {
  return {
    id: String(dto.id),
    title: dto.title,
    excerpt: dto.body.slice(0, EXCERPT_MAX_LENGTH),
  };
}
