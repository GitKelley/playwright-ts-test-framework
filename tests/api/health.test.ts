import { test, expect } from "@playwright/test";
import { BookingClient } from "../../src/api/clients/booking-client";

test.describe("API health", () => {
  test("GET /ping returns 201 Created", async ({ request }) => {
    const client = new BookingClient(request);
    const response = await client.health();
    expect(response.status()).toBe(201);
  });
});
