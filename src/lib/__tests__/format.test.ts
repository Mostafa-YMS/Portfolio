import { describe, expect, it } from "vitest";

import { formatDate, formatDateRange } from "../format";

describe("formatDate", () => {
  it("formats months and leaves plain years alone", () => {
    expect(formatDate("2024-11")).toBe("Nov 2024");
    expect(formatDate("2022")).toBe("2022");
  });
});

describe("formatDateRange", () => {
  it("handles finished, current, and open-ended roles", () => {
    const startDate = "2022-03";
    expect(formatDateRange({ startDate, endDate: "2024-11", current: false })).toBe(
      "Mar 2022 – Nov 2024",
    );
    expect(formatDateRange({ startDate, current: true })).toBe("Mar 2022 – Present");
    expect(formatDateRange({ startDate, current: false })).toBe("Mar 2022");
  });
});
