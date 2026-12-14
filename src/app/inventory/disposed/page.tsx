import Link from "next/link";
import { ApplianceCard } from "@/components/appliance-card";
import { listAppliances } from "@/lib/appliances/repository";

export const dynamic = "force-dynamic";

export default async function DisposedAppliancesPage() {
  const appliances = await listAppliances("disposed");

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Disposed appliances</h1>
          <p className="muted">Records are kept for reference.</p>
        </div>
        <Link href="/inventory">Back to inventory</Link>
      </div>
      {appliances.length === 0 ? (
        <p className="muted">No disposed appliances.</p>
      ) : (
        <div className="appliance-list">
          {appliances.map((appliance) => (
            <ApplianceCard appliance={appliance} key={appliance.id} />
          ))}
        </div>
      )}
    </>
  );
}
