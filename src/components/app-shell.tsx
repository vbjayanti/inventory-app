import Link from "next/link";
import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="app-header">
        <Link href="/inventory">Home Appliance Inventory</Link>
        <p className="local-disclaimer">
          Local testing only — do not deploy this development build to production.
        </p>
      </header>
      <main>{children}</main>
    </>
  );
}
