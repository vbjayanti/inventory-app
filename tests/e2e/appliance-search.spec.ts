import { expect, test, type Page } from "@playwright/test";

async function addAppliance(
  page: Page,
  appliance: {
    name: string;
    category: string;
    location: string;
    warrantyEndDate: string;
  },
) {
  await page.goto("/inventory/new");
  await page.getByLabel("Name").fill(appliance.name);
  await page.getByLabel("Category").fill(appliance.category);
  await page.getByLabel("Room or location").fill(appliance.location);
  await page.getByLabel("Warranty end date").fill(appliance.warrantyEndDate);
  await page.getByRole("button", { name: "Add appliance" }).click();
  await expect(page).toHaveURL(/\/inventory$/);
}

test("owner can search and filter current appliances", async ({ page }) => {
  const suffix = Date.now().toString();
  const dishwasher = `Dishwasher ${suffix}`;
  const washer = `Washer ${suffix}`;

  await addAppliance(page, {
    name: dishwasher,
    category: "Dishwasher",
    location: "Kitchen",
    warrantyEndDate: "2030-01-01",
  });
  await addAppliance(page, {
    name: washer,
    category: "Laundry",
    location: "Basement",
    warrantyEndDate: "2020-01-01",
  });

  await page.getByLabel("Search appliances").fill(dishwasher.toLowerCase());
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(
    page.getByRole("heading", { name: dishwasher, exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: washer, exact: true }),
  ).toHaveCount(0);

  await page.getByLabel("Search appliances").fill("");
  await page.getByLabel("Category").selectOption("Dishwasher");
  await page.getByLabel("Room").selectOption("Kitchen");
  await page.getByLabel("Warranty status").selectOption("active");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(
    page.getByRole("heading", { name: dishwasher, exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: washer, exact: true }),
  ).toHaveCount(0);
});
