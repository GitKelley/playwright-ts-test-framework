export interface RetryOptions {
  retries?: number;
  delayMs?: number;
  /** Return true to retry on a given error. Defaults to always retry. */
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * Retries an async operation with linear backoff. Useful for cold-start demo
 * services (the public restful-booker instance sleeps and 5xx's on first hit).
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> {
  const { retries = 3, delayMs = 1000, shouldRetry = () => true } = options;

  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt === retries || !shouldRetry(error)) break;
      await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
    }
  }
  throw lastError;
}
