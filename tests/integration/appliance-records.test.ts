import { afterAll, beforeEach, describe, expect, it } from "vitest";
import {
  createAppliance,
  disposeAppliance,
  getAppliance,
  listAppliances,
  updateAppliance,
} from "@/lib/appliances/repository";
import { prisma } from "@/lib/db/prisma";

afterAll(async () => {
  await prisma.$disconnect();
});

beforeEach(async () => {
  await prisma.appliance.deleteMany();
  await prisma.owner.deleteMany();
});

describe("appliance records", () => {
  it("creates and preserves a record across later reads", async () => {
    const appliance = await createAppliance({
      name: "Refrigerator",
      category: "Refrigerator",
      location: "Kitchen",
    });

    expect(appliance.name).toBe("Refrigerator");
    await expect(getAppliance(appliance.id)).resolves.toMatchObject({
      id: appliance.id,
      location: "Kitchen",
    });
  });

  it("rejects appliance records with blank required values", async () => {
    await expect(
      createAppliance({
        name: "   ",
        category: "Kitchen",
        location: "Counter",
      }),
    ).rejects.toThrow("Name is required.");
  });

  it("updates appliance details without creating another record", async () => {
    const appliance = await createAppliance({
      name: "Washer",
      category: "Laundry",
      location: "Utility room",
    });

    await updateAppliance(appliance.id, {
      brand: "Example",
      model: "W-100",
    });

    await expect(listAppliances()).resolves.toHaveLength(1);
    await expect(getAppliance(appliance.id)).resolves.toMatchObject({
      brand: "Example",
      model: "W-100",
    });
  });

  it("disposes an appliance without deleting its record", async () => {
    const appliance = await createAppliance({
      name: "Microwave",
      category: "Kitchen",
      location: "Counter",
    });

    await disposeAppliance(appliance.id);

    await expect(listAppliances()).resolves.toHaveLength(0);
    await expect(getAppliance(appliance.id)).resolves.toMatchObject({
      status: "disposed",
    });
  });
});
