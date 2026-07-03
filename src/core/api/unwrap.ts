import type { AxiosResponse } from "axios";
import type { ApiResponse } from "./types";

export function unwrap<T>(res: AxiosResponse<ApiResponse<T>>): T {
  return res.data.data;
}
