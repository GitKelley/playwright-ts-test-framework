import { APIRequestContext } from "@playwright/test";
import { BaseClient } from "./base-client";
import { config } from "../../config/environment";
import { withRetry } from "../utils/retry";
import { AuthResponse } from "../types/booking";

/**
 * Obtains a session token from the demo API. In a production engagement this
 * mirrors an OAuth2 client-credentials exchange; here it uses the demo's
 * token endpoint. Tokens are cached for the lifetime of the client instance.
 */
export class AuthClient extends BaseClient {
  private cachedToken: string | undefined;

  constructor(request: APIRequestContext) {
    super(request);
  }

  async getToken(): Promise<string> {
    if (this.cachedToken) return this.cachedToken;

    const response = await withRetry(
      () =>
        this.request.post(this.url("/auth"), {
          data: { username: config.apiUsername, password: config.apiPassword },
          headers: this.defaultHeaders(),
        }),
      { shouldRetry: () => true },
    );

    if (!response.ok()) {
      throw new Error(`Auth failed with status ${response.status()}`);
    }

    const body = await this.asJson<AuthResponse>(response);
    if (!body.token) {
      throw new Error("Auth response did not contain a token");
    }

    this.cachedToken = body.token;
    return this.cachedToken;
  }
}
