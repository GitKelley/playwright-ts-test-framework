import { test, expect } from "@playwright/test";
import { LoginPage } from "../../src/pages/login-page";
import { InventoryPage } from "../../src/pages/inventory-page";
import { isSortedAsc, sortedAsc } from "../../src/utils/test-helpers";

test.describe("Inventory", () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login();
    await new InventoryPage(page).expectLoaded();
  });

  test("displays the full product catalog", async ({ page }) => {
    const inventory = new InventoryPage(page);
    expect(await inventory.itemCount()).toBe(6);
  });

  test("adds items to the cart and updates the badge", async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItemToCart("Sauce Labs Backpack");
    await inventory.addItemToCart("Sauce Labs Bike Light");
    expect(await inventory.cartCount()).toBe(2);
  });

  test("sorts products by name A-Z", async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy("az");
    const names = await inventory.productNames();
    expect(isSortedAsc(names)).toBe(true);
    expect(names).toEqual(sortedAsc(names));
  });
});
