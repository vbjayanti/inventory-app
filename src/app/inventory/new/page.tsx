import Link from "next/link";
import { ApplianceForm } from "@/components/appliance-form";
import { getCurrentOwnerSubject } from "@/lib/auth/owner";

export const dynamic = "force-dynamic";

export default function NewAppliancePage() {
  getCurrentOwnerSubject();

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Add an appliance</h1>
          <p className="muted">Required fields are marked by the browser.</p>
        </div>
        <Link href="/inventory">Back to inventory</Link>
      </div>
      <ApplianceForm />
    </>
  );
}
