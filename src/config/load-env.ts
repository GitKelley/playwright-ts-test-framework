import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { config as loadDotenv } from "dotenv";

/**
 * Loads environment variables from a local `.env` file when present.
 *
 * Skipped in CI, where variables are injected by the pipeline. Designed to be
 * safe to call multiple times (dotenv will not override already-set values).
 */
let loaded = false;

export function loadEnv(): void {
  if (loaded || process.env["CI"] === "true") {
    loaded = true;
    return;
  }

  const envPath = resolve(process.cwd(), ".env");
  if (existsSync(envPath)) {
    loadDotenv({ path: envPath });
  }

  loaded = true;
}
