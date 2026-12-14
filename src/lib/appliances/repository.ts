import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { getCurrentOwnerSubject } from "@/lib/auth/owner";
import { prisma } from "@/lib/db/prisma";
import {
  ApplianceNotFoundError,
  ApplianceValidationError,
} from "@/lib/appliances/errors";
import {
  buildApplianceSearchWhere,
  type ApplianceSearchFilters,
} from "@/lib/appliances/search";

export type ApplianceInput = {
  name: string;
  category: string;
  location: string;
  brand?: string | null;
  model?: string | null;
  serial_number?: string | null;
  purchase_date?: Date | null;
  warranty_end_date?: Date | null;
  notes?: string | null;
};

export type ApplianceUpdate = Partial<ApplianceInput>;

function requiredText(value: string, field: string): string {
  const result = value.trim();
  if (!result) {
    throw new ApplianceValidationError(`${field} is required.`);
  }
  return result;
}

function optionalText(value: string | null | undefined): string | null {
  const result = value?.trim();
  return result ? result : null;
}

async function getOwnerId(): Promise<string> {
  const identitySubject = getCurrentOwnerSubject();
  const owner = await prisma.owner.upsert({
    where: { identity_subject: identitySubject },
    update: {},
    create: { identity_subject: identitySubject },
    select: { id: true },
  });
  return owner.id;
}

export async function createAppliance(input: ApplianceInput) {
  const owner_id = await getOwnerId();
  return prisma.appliance.create({
    data: {
      owner_id,
      name: requiredText(input.name, "Name"),
      category: requiredText(input.category, "Category"),
      location: requiredText(input.location, "Location"),
      brand: optionalText(input.brand),
      model: optionalText(input.model),
      serial_number: optionalText(input.serial_number),
      purchase_date: input.purchase_date ?? null,
      warranty_end_date: input.warranty_end_date ?? null,
      notes: optionalText(input.notes),
    },
  });
}

export async function listAppliances(status: "current" | "disposed" = "current") {
  const owner_id = await getOwnerId();
  return prisma.appliance.findMany({
    where: { owner_id, status },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });
}

export async function searchAppliances(filters: ApplianceSearchFilters = {}) {
  const owner_id = await getOwnerId();
  return prisma.appliance.findMany({
    where: buildApplianceSearchWhere(owner_id, filters),
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });
}

export async function getAppliance(id: string) {
  const owner_id = await getOwnerId();
  const appliance = await prisma.appliance.findFirst({
    where: { id, owner_id },
  });
  if (!appliance) {
    throw new ApplianceNotFoundError();
  }
  return appliance;
}

export async function updateAppliance(id: string, input: ApplianceUpdate) {
  const owner_id = await getOwnerId();
  const data: Prisma.ApplianceUncheckedUpdateInput = {};

  if (input.name !== undefined) data.name = requiredText(input.name, "Name");
  if (input.category !== undefined) {
    data.category = requiredText(input.category, "Category");
  }
  if (input.location !== undefined) {
    data.location = requiredText(input.location, "Location");
  }
  if (input.brand !== undefined) data.brand = optionalText(input.brand);
  if (input.model !== undefined) data.model = optionalText(input.model);
  if (input.serial_number !== undefined) {
    data.serial_number = optionalText(input.serial_number);
  }
  if (input.purchase_date !== undefined) {
    data.purchase_date = input.purchase_date;
  }
  if (input.warranty_end_date !== undefined) {
    data.warranty_end_date = input.warranty_end_date;
  }
  if (input.notes !== undefined) data.notes = optionalText(input.notes);

  if (Object.keys(data).length === 0) {
    throw new ApplianceValidationError("Provide at least one detail to update.");
  }

  const result = await prisma.appliance.updateMany({
    where: { id, owner_id },
    data,
  });
  if (result.count === 0) {
    throw new ApplianceNotFoundError();
  }
  return getAppliance(id);
}

export async function disposeAppliance(id: string) {
  const owner_id = await getOwnerId();
  const result = await prisma.appliance.updateMany({
    where: { id, owner_id },
    data: { status: "disposed" },
  });
  if (result.count === 0) {
    throw new ApplianceNotFoundError();
  }
  return getAppliance(id);
}
