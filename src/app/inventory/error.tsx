"use client";

import { useEffect } from "react";

export default function InventoryError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="detail-card" role="alert">
      <div>
        <h1>Inventory could not be loaded</h1>
        <p className="muted">
          The request failed. Your saved appliance records have not been removed.
        </p>
        <button onClick={reset} type="button">
          Try again
        </button>
      </div>
    </section>
  );
}
