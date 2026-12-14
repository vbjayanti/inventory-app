import { describe, expect, it } from "vitest";
import {
  getWarrantyStatus,
  validateWarrantyDates,
} from "@/lib/appliances/warranty";

describe("warranty dates", () => {
  it("keeps a warranty active through its end date", () => {
    expect(getWarrantyStatus("2026-12-11", "2026-12-11")).toBe("active");
    expect(getWarrantyStatus("2026-12-12", "2026-12-11")).toBe("active");
  });

  it("marks a warranty expired after its end date", () => {
    expect(getWarrantyStatus("2026-12-10", "2026-12-11")).toBe("expired");
  });

  it("returns unknown when no warranty end date is available", () => {
    expect(getWarrantyStatus(null, "2026-12-11")).toBe("unknown");
  });

  it("allows blank dates and parses valid date-only values", () => {
    expect(validateWarrantyDates("", "")).toEqual({
      purchase_date: null,
      warranty_end_date: null,
    });
    expect(validateWarrantyDates("2024-01-02", "2025-01-02")).toEqual({
      purchase_date: new Date("2024-01-02T00:00:00.000Z"),
      warranty_end_date: new Date("2025-01-02T00:00:00.000Z"),
    });
  });

  it("rejects invalid calendar dates and a warranty ending before purchase", () => {
    expect(() => validateWarrantyDates("2024-02-30", null)).toThrow(
      "Purchase date must be a valid date.",
    );
    expect(() => validateWarrantyDates("2024-05-01", "2024-04-30")).toThrow(
      "Warranty end date cannot be before purchase date.",
    );
  });
});
