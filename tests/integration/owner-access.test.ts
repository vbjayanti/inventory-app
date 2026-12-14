import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { ApplianceNotFoundError } from "@/lib/appliances/errors";
import { createAppliance, getAppliance } from "@/lib/appliances/repository";
import { getCurrentOwnerSubject } from "@/lib/auth/owner";
import { prisma } from "@/lib/db/prisma";

const originalOwnerId = process.env.LOCAL_OWNER_ID;
const originalNodeEnv = process.env.NODE_ENV;

beforeEach(async () => {
  process.env.LOCAL_OWNER_ID = "vitest-owner";
  Reflect.set(process.env, "NODE_ENV", "test");
  await prisma.appliance.deleteMany();
  await prisma.owner.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
  if (originalOwnerId === undefined) delete process.env.LOCAL_OWNER_ID;
  else process.env.LOCAL_OWNER_ID = originalOwnerId;
  if (originalNodeEnv === undefined) Reflect.deleteProperty(process.env, "NODE_ENV");
  else Reflect.set(process.env, "NODE_ENV", originalNodeEnv);
});

describe("owner access", () => {
  it("fails closed when the local owner is not configured", () => {
    delete process.env.LOCAL_OWNER_ID;
    expect(() => getCurrentOwnerSubject()).toThrow(
      "LOCAL_OWNER_ID is required",
    );
  });

  it("refuses the local owner context in production", () => {
    Reflect.set(process.env, "NODE_ENV", "production");
    expect(() => getCurrentOwnerSubject()).toThrow(
      "Production owner authentication is not configured",
    );
  });

  it("does not expose one owner's appliance to another identity", async () => {
    const appliance = await createAppliance({
      name: "Freezer",
      category: "Kitchen",
      location: "Garage",
    });

    process.env.LOCAL_OWNER_ID = "different-owner";
    await expect(getAppliance(appliance.id)).rejects.toBeInstanceOf(
      ApplianceNotFoundError,
    );
  });
});
