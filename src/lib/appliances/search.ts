import type { Prisma } from "@/generated/prisma/client";
import type { WarrantyStatus } from "@/lib/appliances/warranty";
import { localDateKey } from "@/lib/appliances/warranty";

export type ApplianceSearchFilters = {
  query?: string;
  category?: string;
  location?: string;
  warrantyStatus?: WarrantyStatus;
  status?: "current" | "disposed";
  today?: string;
};

export function buildApplianceSearchWhere(
  ownerId: string,
  filters: ApplianceSearchFilters = {},
): Prisma.ApplianceWhereInput {
  const conditions: Prisma.ApplianceWhereInput[] = [
    { owner_id: ownerId, status: filters.status ?? "current" },
  ];

  const query = filters.query?.trim();
  if (query) {
    conditions.push({
      OR: [
        { name: { contains: query } },
        { brand: { contains: query } },
        { model: { contains: query } },
        { serial_number: { contains: query } },
        { location: { contains: query } },
      ],
    });
  }

  if (filters.category) conditions.push({ category: filters.category });
  if (filters.location) conditions.push({ location: filters.location });

  if (filters.warrantyStatus) {
    if (filters.warrantyStatus === "unknown") {
      conditions.push({ warranty_end_date: null });
    } else {
      const today = filters.today ?? localDateKey();
      const boundary = new Date(`${today}T00:00:00.000Z`);
      conditions.push(
        filters.warrantyStatus === "active"
          ? { warranty_end_date: { gte: boundary } }
          : { warranty_end_date: { lt: boundary } },
      );
    }
  }

  return { AND: conditions };
}
