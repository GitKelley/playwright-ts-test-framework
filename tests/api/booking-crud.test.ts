import { test, expect } from "@playwright/test";
import { AuthClient } from "../../src/api/clients/auth-client";
import { BookingClient } from "../../src/api/clients/booking-client";
import { buildBooking } from "../../src/api/factories/booking-factory";

test.describe("Booking CRUD lifecycle", () => {
  test("create, read, update, and delete a booking", async ({ request }) => {
    const bookings = new BookingClient(request);
    const auth = new AuthClient(request);

    // CREATE
    const payload = buildBooking({ firstname: "Grace", lastname: "Hopper" });
    const created = await bookings.create(payload);
    expect(created.bookingid).toEqual(expect.any(Number));
    expect(created.booking.firstname).toBe("Grace");

    // READ
    const fetched = await bookings.get(created.bookingid);
    expect(fetched).toMatchObject({
      firstname: "Grace",
      lastname: "Hopper",
      totalprice: payload.totalprice,
    });

    // UPDATE (requires auth token)
    const token = await auth.getToken();
    const updatedPayload = buildBooking({
      firstname: "Grace",
      lastname: "Hopper",
      totalprice: 999,
    });
    const updateResponse = await bookings.update(created.bookingid, updatedPayload, token);
    expect(updateResponse.status()).toBe(200);
    const updated = await updateResponse.json();
    expect(updated.totalprice).toBe(999);

    // DELETE
    const deleteResponse = await bookings.delete(created.bookingid, token);
    expect(deleteResponse.status()).toBe(201);

    // VERIFY removal
    const afterDelete = await bookings.getRaw(created.bookingid);
    expect(afterDelete.status()).toBe(404);
  });

  test("rejects update without an auth token (403)", async ({ request }) => {
    const bookings = new BookingClient(request);
    const created = await bookings.create(buildBooking());
    const response = await bookings.update(created.bookingid, buildBooking(), "invalid-token");
    expect(response.status()).toBe(403);
  });
});
