import type { Experience } from "@/content";

const monthFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Formats a `YYYY-MM` or `YYYY` content date, e.g. `2024-11` becomes `Nov 2024`. */
export function formatDate(value: string): string {
  return value.includes("-") ? monthFormatter.format(new Date(`${value}-01T00:00:00Z`)) : value;
}

export function formatDateRange({
  startDate,
  endDate,
  current,
}: Pick<Experience, "startDate" | "endDate" | "current">): string {
  const start = formatDate(startDate);
  if (current) return `${start} – Present`;
  return endDate ? `${start} – ${formatDate(endDate)}` : start;
}
