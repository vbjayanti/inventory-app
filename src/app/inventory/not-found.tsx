import Link from "next/link";

export default function InventoryNotFound() {
  return (
    <section className="detail-card">
      <div>
        <h1>Appliance not found</h1>
        <p className="muted">
          This record may no longer be available in your inventory.
        </p>
        <Link href="/inventory">Return to inventory</Link>
      </div>
    </section>
  );
}
