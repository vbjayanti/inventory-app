"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
  ApplianceNotFoundError,
  ApplianceValidationError,
} from "@/lib/appliances/errors";
import {
  createAppliance,
  disposeAppliance,
  updateAppliance,
} from "@/lib/appliances/repository";
import { validateWarrantyDates } from "@/lib/appliances/warranty";

export type ApplianceFormState = {
  error?: string;
};

function textValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function optionalValue(formData: FormData, key: string): string | null {
  const value = textValue(formData, key);
  return value.trim() ? value : null;
}

function applianceValues(formData: FormData) {
  const dates = validateWarrantyDates(
    textValue(formData, "purchase_date"),
    textValue(formData, "warranty_end_date"),
  );
  return {
    name: textValue(formData, "name"),
    category: textValue(formData, "category"),
    location: textValue(formData, "location"),
    brand: optionalValue(formData, "brand"),
    model: optionalValue(formData, "model"),
    serial_number: optionalValue(formData, "serial_number"),
    ...dates,
    notes: optionalValue(formData, "notes"),
  };
}

export async function createApplianceAction(
  _previousState: ApplianceFormState,
  formData: FormData,
): Promise<ApplianceFormState> {
  try {
    await createAppliance(applianceValues(formData));
  } catch (error) {
    if (error instanceof ApplianceValidationError) {
      return { error: error.message };
    }
    throw error;
  }

  revalidatePath("/inventory");
  redirect("/inventory");
}

export async function updateApplianceAction(
  _previousState: ApplianceFormState,
  formData: FormData,
): Promise<ApplianceFormState> {
  const id = textValue(formData, "id");
  if (!id) {
    return { error: "Appliance ID is required." };
  }

  try {
    await updateAppliance(id, applianceValues(formData));
  } catch (error) {
    if (error instanceof ApplianceValidationError) {
      return { error: error.message };
    }
    if (error instanceof ApplianceNotFoundError) {
      notFound();
    }
    throw error;
  }

  revalidatePath("/inventory");
  revalidatePath(`/inventory/${id}`);
  redirect(`/inventory/${id}`);
}

export async function disposeApplianceAction(formData: FormData): Promise<void> {
  const id = textValue(formData, "id");
  if (!id) {
    throw new Error("Appliance ID is required.");
  }

  try {
    await disposeAppliance(id);
  } catch (error) {
    if (error instanceof ApplianceNotFoundError) {
      notFound();
    }
    throw error;
  }

  revalidatePath("/inventory");
  revalidatePath("/inventory/disposed");
  redirect("/inventory");
}
