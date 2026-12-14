import "server-only";

export function getCurrentOwnerSubject(): string {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Production owner authentication is not configured. Local owner mode is development-only.",
    );
  }

  const ownerSubject = process.env.LOCAL_OWNER_ID?.trim();
  if (!ownerSubject) {
    throw new Error(
      "LOCAL_OWNER_ID is required for local development and testing.",
    );
  }

  return ownerSubject;
}
