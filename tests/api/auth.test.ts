import { test, expect } from "@playwright/test";
import { AuthClient } from "../../src/api/clients/auth-client";
import { config } from "../../src/config/environment";

test.describe("Authentication", () => {
  test("valid credentials return a token", async ({ request }) => {
    const auth = new AuthClient(request);
    const token = await auth.getToken();
    expect(token).toBeTruthy();
    expect(typeof token).toBe("string");
  });

  test("invalid credentials are rejected (no token issued)", async ({ request }) => {
    const response = await request.post(`${config.apiBaseUrl}/auth`, {
      data: { username: "wrong", password: "wrong" },
      headers: { "Content-Type": "application/json" },
    });
    // The demo API returns 200 with a "reason" instead of a token for bad creds.
    const body = await response.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe("Bad credentials");
  });
});
