import { afterAll, beforeEach, describe, expect, it } from "vitest";
import {
  createAppliance,
  disposeAppliance,
  searchAppliances,
} from "@/lib/appliances/repository";
import { prisma } from "@/lib/db/prisma";

beforeEach(async () => {
  process.env.LOCAL_OWNER_ID = "search-test-owner";
  await prisma.appliance.deleteMany();
  await prisma.owner.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("appliance search", () => {
  it("searches case-insensitively and combines category, location, and warranty filters", async () => {
    await createAppliance({
      name: "Bosch Dishwasher",
      category: "Dishwasher",
      location: "Kitchen",
      brand: "Bosch",
      model: "S-100",
      warranty_end_date: new Date("2030-01-01T00:00:00.000Z"),
    });
    await createAppliance({
      name: "Bosch Washer",
      category: "Laundry",
      location: "Basement",
      brand: "Bosch",
      warranty_end_date: new Date("2020-01-01T00:00:00.000Z"),
    });

    const results = await searchAppliances({
      query: "BOSCH",
      category: "Dishwasher",
      location: "Kitchen",
      warrantyStatus: "active",
      today: "2026-12-11",
    });

    expect(results).toHaveLength(1);
    expect(results[0].name).toBe("Bosch Dishwasher");
  });

  it("excludes disposed records from current inventory search", async () => {
    const appliance = await createAppliance({
      name: "Old Oven",
      category: "Oven",
      location: "Kitchen",
    });
    await disposeAppliance(appliance.id);

    await expect(searchAppliances({ query: "oven" })).resolves.toHaveLength(0);
    await expect(
      searchAppliances({ query: "oven", status: "disposed" }),
    ).resolves.toHaveLength(1);
  });
});
