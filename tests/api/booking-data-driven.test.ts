import { test, expect } from "@playwright/test";
import { BookingClient } from "../../src/api/clients/booking-client";
import { buildBooking } from "../../src/api/factories/booking-factory";

/**
 * Data-driven coverage: the same create-then-read assertion is exercised across
 * a table of representative inputs (boundary prices, deposit flags, optional
 * fields). One test definition, many cases.
 */
const cases = [
  { name: "minimum price, no deposit", price: 0, depositpaid: false },
  { name: "typical price with deposit", price: 150, depositpaid: true },
  { name: "high price, no additional needs", price: 5000, depositpaid: false, drop: true },
] as const;

test.describe("Booking creation (data-driven)", () => {
  for (const c of cases) {
    test(`creates a booking: ${c.name}`, async ({ request }) => {
      const bookings = new BookingClient(request);
      const payload = buildBooking({
        totalprice: c.price,
        depositpaid: c.depositpaid,
        ...(c.drop ? { additionalneeds: undefined } : {}),
      });

      const created = await bookings.create(payload);
      expect(created.bookingid).toEqual(expect.any(Number));

      const fetched = await bookings.get(created.bookingid);
      expect(fetched.totalprice).toBe(c.price);
      expect(fetched.depositpaid).toBe(c.depositpaid);
    });
  }
});
