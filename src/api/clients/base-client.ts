import { APIRequestContext, APIResponse } from "@playwright/test";
import { config } from "../../config/environment";

/**
 * Thin base class for typed API clients. Wraps a Playwright APIRequestContext,
 * centralises the base URL / default headers, and exposes small helpers so the
 * concrete clients stay focused on endpoints rather than transport.
 */
export abstract class BaseClient {
  protected readonly baseUrl = config.apiBaseUrl;

  constructor(protected readonly request: APIRequestContext) {}

  protected url(path: string): string {
    return `${this.baseUrl}${path}`;
  }

  protected defaultHeaders(token?: string): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (token) headers["Cookie"] = `token=${token}`;
    return headers;
  }

  /** Parses JSON only when the response declares a JSON content type. */
  protected async asJson<T>(response: APIResponse): Promise<T> {
    const contentType = response.headers()["content-type"] || "";
    if (!contentType.includes("application/json")) {
      throw new Error(
        `Expected JSON but received "${contentType}" (status ${response.status()})`,
      );
    }
    return (await response.json()) as T;
  }
}
