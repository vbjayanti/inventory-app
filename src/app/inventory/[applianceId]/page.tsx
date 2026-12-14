import Link from "next/link";
import { notFound } from "next/navigation";
import { disposeApplianceAction } from "@/app/actions/appliances";
import { ApplianceNotFoundError } from "@/lib/appliances/errors";
import {
  getAppliance,
} from "@/lib/appliances/repository";
import { getWarrantyStatus } from "@/lib/appliances/warranty";

export const dynamic = "force-dynamic";

export default async function ApplianceDetailsPage({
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

  const details = [
    ["Category", appliance.category],
    ["Room or location", appliance.location],
    ["Brand", appliance.brand],
    ["Model", appliance.model],
    ["Serial number", appliance.serial_number],
    [
      "Purchase date",
      appliance.purchase_date?.toISOString().slice(0, 10) ?? null,
    ],
    [
      "Warranty end date",
      appliance.warranty_end_date?.toISOString().slice(0, 10) ?? null,
    ],
    ["Warranty status", getWarrantyStatus(appliance.warranty_end_date)],
    ["Notes", appliance.notes],
  ] as const;

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>{appliance.name}</h1>
          <p className="muted">
            {appliance.status === "disposed" ? "Disposed" : "Current"}
          </p>
        </div>
        <Link href="/inventory">Back to inventory</Link>
      </div>
      <section className="detail-card">
        <dl>
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value || "Not recorded"}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p>
        <Link className="button secondary" href={`/inventory/${appliance.id}/edit`}>
          Edit appliance
        </Link>
      </p>
      {appliance.status === "current" ? (
        <form action={disposeApplianceAction}>
          <input name="id" type="hidden" value={appliance.id} />
          <button className="secondary" type="submit">
            Mark disposed
          </button>
        </form>
      ) : null}
    </>
  );
}
