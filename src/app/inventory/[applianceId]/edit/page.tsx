import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplianceForm } from "@/components/appliance-form";
import { ApplianceNotFoundError } from "@/lib/appliances/errors";
import {
  getAppliance,
} from "@/lib/appliances/repository";

export const dynamic = "force-dynamic";

export default async function EditAppliancePage({
  params,
}: {
  params: Promise<{ applianceId: string }>;
}) {
  const { applianceId } = await params;
  let appliance;
  try {
    appliance = await getAppliance(applianceId);
  } catch (error) {
    if (error instanceof ApplianceNotFoundError) notFound();
    throw error;
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Edit {appliance.name}</h1>
          <p className="muted">Update appliance details.</p>
        </div>
        <Link href={`/inventory/${appliance.id}`}>Cancel</Link>
      </div>
      <ApplianceForm
        applianceId={appliance.id}
        initialValues={{
          name: appliance.name,
          category: appliance.category,
          location: appliance.location,
          brand: appliance.brand,
          model: appliance.model,
          serial_number: appliance.serial_number,
          purchase_date:
            appliance.purchase_date?.toISOString().slice(0, 10) ?? "",
          warranty_end_date:
            appliance.warranty_end_date?.toISOString().slice(0, 10) ?? "",
          notes: appliance.notes,
        }}
      />
    </>
  );
}
