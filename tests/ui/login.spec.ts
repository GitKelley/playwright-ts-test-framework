import { test, expect } from "@playwright/test";
import { LoginPage } from "../../src/pages/login-page";
import { InventoryPage } from "../../src/pages/inventory-page";
import { config } from "../../src/config/environment";

test.describe("Login", () => {
  test("standard user logs in successfully", async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.open();
    await login.login(config.uiUsername, config.uiPassword);
    await inventory.expectLoaded();
  });

  const negativeCases = [
    {
      name: "locked-out user",
      user: "locked_out_user",
      pass: "secret_sauce",
      error: "Sorry, this user has been locked out.",
    },
    {
      name: "invalid password",
      user: "standard_user",
      pass: "wrong_password",
      error: "Username and password do not match any user in this service",
    },
    {
      name: "empty username",
      user: "",
      pass: "secret_sauce",
      error: "Username is required",
    },
  ];

  for (const c of negativeCases) {
    test(`shows an error for ${c.name}`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.open();
      await login.login(c.user, c.pass);
      expect(await login.getError()).toContain(c.error);
    });
  }
});
