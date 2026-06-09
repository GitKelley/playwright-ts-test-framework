import { Page } from "@playwright/test";
import { config } from "../config/environment";

/**
 * Base page object. Holds the Page handle and shared navigation/helpers so the
 * concrete page objects only describe locators and intent.
 */
export abstract class BasePage {
  protected readonly baseUrl = config.uiBaseUrl;

  constructor(protected readonly page: Page) {}

  protected async goto(path = "/"): Promise<void> {
    await this.page.goto(`${this.baseUrl}${path}`);
  }
}
