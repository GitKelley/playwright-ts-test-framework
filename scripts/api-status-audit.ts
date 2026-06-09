/**
 * Standalone API status audit.
 *
 * Pings each tracked endpoint and prints an actual-vs-expected status report.
 * On a real engagement this surfaced endpoints returning non-standard codes
 * (e.g. 200 on error paths); here it demonstrates the same diagnostic pattern
 * against the demo API. Run with: `npm run audit:api`.
 */
import { request as playwrightRequest } from "@playwright/test";
import { config } from "../src/config/environment";

interface Check {
  name: string;
  method: "GET" | "POST";
  path: string;
  expected: number;
  body?: unknown;
}

const checks: Check[] = [
  { name: "Health ping", method: "GET", path: "/ping", expected: 201 },
  { name: "List bookings", method: "GET", path: "/booking", expected: 200 },
  { name: "Missing booking", method: "GET", path: "/booking/0", expected: 404 },
  {
    name: "Auth (valid)",
    method: "POST",
    path: "/auth",
    expected: 200,
    body: { username: config.apiUsername, password: config.apiPassword },
  },
];

async function main(): Promise<void> {
  const ctx = await playwrightRequest.newContext({ baseURL: config.apiBaseUrl });
  const rows: Array<{ name: string; expected: number; actual: number; ok: boolean }> = [];

  for (const check of checks) {
    const response =
      check.method === "GET"
        ? await ctx.get(check.path)
        : await ctx.post(check.path, { data: check.body });
    const actual = response.status();
    rows.push({ name: check.name, expected: check.expected, actual, ok: actual === check.expected });
  }

  await ctx.dispose();

  console.log("\nAPI Status Audit");
  console.log("=".repeat(56));
  for (const r of rows) {
    const mark = r.ok ? "PASS" : "FAIL";
    console.log(
      `[${mark}] ${r.name.padEnd(24)} expected ${r.expected}  actual ${r.actual}`,
    );
  }

  const failures = rows.filter((r) => !r.ok).length;
  console.log("=".repeat(56));
  console.log(`${rows.length - failures}/${rows.length} endpoints returned the expected status\n`);
  process.exit(failures > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
