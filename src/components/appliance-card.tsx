import Link from "next/link";
import { getWarrantyStatus } from "@/lib/appliances/warranty";

type ApplianceCardProps = {
  appliance: {
    id: string;
    name: string;
    category: string;
    location: string;
    brand: string | null;
    model: string | null;
    serial_number: string | null;
    warranty_end_date: Date | null;
    status: string;
  };
};

export function ApplianceCard({ appliance }: ApplianceCardProps) {
  const identifier = [appliance.brand, appliance.model]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="appliance-card">
      <div>
        <h2>
          <Link href={`/inventory/${appliance.id}`}>{appliance.name}</Link>
        </h2>
        <p className="muted">
          {appliance.category} · {appliance.location}
          {identifier ? ` · ${identifier}` : ""}
        </p>
        {appliance.serial_number ? (
          <p className="muted">Serial: {appliance.serial_number}</p>
        ) : null}
      </div>
      <span className="status">
        {appliance.status === "disposed"
          ? "Disposed"
          : `Warranty ${getWarrantyStatus(appliance.warranty_end_date)}`}
      </span>
    </article>
  );
}
