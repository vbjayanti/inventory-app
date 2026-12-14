import { ApplianceValidationError } from "@/lib/appliances/errors";

export type WarrantyStatus = "active" | "expired" | "unknown";

function dateKey(value: Date | string): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : value;
}

export function localDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getWarrantyStatus(
  warrantyEndDate: Date | string | null,
  today = localDateKey(),
): WarrantyStatus {
  if (!warrantyEndDate) return "unknown";
  return dateKey(warrantyEndDate) >= today ? "active" : "expired";
}

function parseDateOnly(
  value: string | null | undefined,
  label: string,
): Date | null {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new ApplianceValidationError(`${label} must be a valid date.`);
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (parsed.toISOString().slice(0, 10) !== value) {
    throw new ApplianceValidationError(`${label} must be a valid date.`);
  }
  return parsed;
}

export function validateWarrantyDates(
  purchaseDate: string | null | undefined,
  warrantyEndDate: string | null | undefined,
): { purchase_date: Date | null; warranty_end_date: Date | null } {
  const purchase_date = parseDateOnly(purchaseDate, "Purchase date");
  const warranty_end_date = parseDateOnly(warrantyEndDate, "Warranty end date");

  if (
    purchase_date &&
    warranty_end_date &&
    warranty_end_date < purchase_date
  ) {
    throw new ApplianceValidationError(
      "Warranty end date cannot be before purchase date.",
    );
  }

  return { purchase_date, warranty_end_date };
}
