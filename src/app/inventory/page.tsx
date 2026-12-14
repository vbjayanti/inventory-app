import Link from "next/link";
import { ApplianceCard } from "@/components/appliance-card";
import { InventoryFilters } from "@/components/inventory-filters";
import {
  listAppliances,
  searchAppliances,
} from "@/lib/appliances/repository";

export const dynamic = "force-dynamic";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = firstValue(params.q);
  const category = firstValue(params.category);
  const location = firstValue(params.location);
  const warranty = firstValue(params.warranty);
  const warrantyStatus =
    warranty === "active" || warranty === "expired" || warranty === "unknown"
      ? warranty
      : undefined;
  const [appliances, allAppliances] = await Promise.all([
    searchAppliances({ query, category, location, warrantyStatus }),
    listAppliances(),
  ]);
  const categories = [...new Set(allAppliances.map((item) => item.category))];
  const locations = [...new Set(allAppliances.map((item) => item.location))];

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>My appliances</h1>
          <p className="muted">Keep your household appliance details in one place.</p>
        </div>
        <Link className="button" href="/inventory/new">
          Add appliance
        </Link>
      </div>
      <InventoryFilters
        categories={categories}
        category={category}
        location={location}
        locations={locations}
        query={query}
        warrantyStatus={warranty}
      />
      {appliances.length === 0 ? (
        <section className="detail-card">
          <div>
            <h2>{allAppliances.length ? "No matching appliances" : "No appliances yet"}</h2>
            <p className="muted">
              {allAppliances.length
                ? "Try changing or clearing the search and filters."
                : "Add an appliance to start your personal inventory."}
            </p>
          </div>
        </section>
      ) : (
        <div className="appliance-list">
          {appliances.map((appliance) => (
            <ApplianceCard appliance={appliance} key={appliance.id} />
          ))}
        </div>
      )}
      <p>
        <Link href="/inventory/disposed">View disposed appliances</Link>
      </p>
    </>
  );
}
