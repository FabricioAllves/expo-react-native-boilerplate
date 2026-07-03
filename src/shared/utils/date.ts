import { format } from "date-fns";

export function formatDate(
  date: string | Date,
  pattern = "dd/MM/yyyy",
): string {
  return format(new Date(date), pattern);
}
