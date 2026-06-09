import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./base-page";

export class InventoryPage extends BasePage {
  private readonly title: Locator;
  private readonly items: Locator;
  private readonly cartBadge: Locator;
  private readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator(".title");
    this.items = page.locator(".inventory_item");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText("Products");
  }

  async itemCount(): Promise<number> {
    return this.items.count();
  }

  async addItemToCart(name: string): Promise<void> {
    const item = this.items.filter({ hasText: name });
    await item.getByRole("button", { name: "Add to cart" }).click();
  }

  async cartCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) return 0;
    return parseInt((await this.cartBadge.textContent()) || "0", 10);
  }

  async sortBy(option: "az" | "za" | "lohi" | "hilo"): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async productNames(): Promise<string[]> {
    return this.page.locator(".inventory_item_name").allTextContents();
  }
}
