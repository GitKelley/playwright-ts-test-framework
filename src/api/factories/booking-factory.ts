import { Booking } from "../types/booking";

let counter = 0;

/**
 * Builds valid Booking payloads with sensible, overridable defaults. Keeping
 * test data construction in a factory keeps the specs readable and makes it
 * trivial to vary a single field for negative / boundary cases.
 */
export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  counter += 1;
  return {
    firstname: `Test${counter}`,
    lastname: "Automation",
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: "2025-01-01",
      checkout: "2025-01-05",
    },
    additionalneeds: "Breakfast",
    ...overrides,
  };
}
