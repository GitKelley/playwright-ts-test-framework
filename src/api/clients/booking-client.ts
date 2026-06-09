import { APIRequestContext, APIResponse } from "@playwright/test";
import { BaseClient } from "./base-client";
import { withRetry } from "../utils/retry";
import { Booking, BookingId, CreatedBooking } from "../types/booking";

/**
 * Typed client for the /booking resource. Returns raw APIResponse for the
 * status-code-focused tests and parsed objects for the data-focused tests, so
 * each test can assert at the level it cares about.
 */
export class BookingClient extends BaseClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async health(): Promise<APIResponse> {
    return withRetry(() => this.request.get(this.url("/ping")));
  }

  async list(): Promise<BookingId[]> {
    const response = await withRetry(() => this.request.get(this.url("/booking")));
    return this.asJson<BookingId[]>(response);
  }

  async getRaw(id: number): Promise<APIResponse> {
    return this.request.get(this.url(`/booking/${id}`));
  }

  async get(id: number): Promise<Booking> {
    const response = await this.getRaw(id);
    return this.asJson<Booking>(response);
  }

  async create(booking: Booking): Promise<CreatedBooking> {
    const response = await withRetry(() =>
      this.request.post(this.url("/booking"), {
        data: booking,
        headers: this.defaultHeaders(),
      }),
    );
    if (!response.ok()) {
      throw new Error(`Create booking failed with status ${response.status()}`);
    }
    return this.asJson<CreatedBooking>(response);
  }

  async update(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(this.url(`/booking/${id}`), {
      data: booking,
      headers: this.defaultHeaders(token),
    });
  }

  async delete(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(this.url(`/booking/${id}`), {
      headers: this.defaultHeaders(token),
    });
  }
}
