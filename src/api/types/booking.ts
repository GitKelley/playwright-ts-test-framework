/** Shapes returned by the restful-booker demo API. */

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

/** Response from POST /booking. */
export interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

/** Item in the GET /booking list response. */
export interface BookingId {
  bookingid: number;
}

/** Response from POST /auth. */
export interface AuthResponse {
  token: string;
}
