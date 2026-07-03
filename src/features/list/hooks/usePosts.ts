import { useQuery } from "@tanstack/react-query";
import { postService } from "@/src/entities/post";

export function usePosts() {
  return useQuery({ queryKey: ["posts"], queryFn: () => postService.list() });
}
