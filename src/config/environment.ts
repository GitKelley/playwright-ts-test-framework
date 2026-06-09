import { loadEnv } from "./load-env";

loadEnv();

export interface EnvironmentConfig {
  /** Base URL for the API under test (restful-booker demo). */
  apiBaseUrl: string;
  /** Base URL for the UI under test (saucedemo demo). */
  uiBaseUrl: string;

  /** Demo API credentials used to obtain an auth token. */
  apiUsername: string;
  apiPassword: string;

  /** Demo UI credentials used by the login page object. */
  uiUsername: string;
  uiPassword: string;

  /** API request timeout in milliseconds. */
  apiRequestTimeout: number;
  /** Number of retries for flaky-prone specs. */
  retries: number;
}

type EnvName = "local" | "staging" | "prod";

/**
 * Per-environment URL definitions. In a real engagement these point at TST /
 * PPD / PROD tiers; here they target public demo services so the framework can
 * be run by anyone with zero setup.
 */
const environments: Record<EnvName, Pick<EnvironmentConfig, "apiBaseUrl" | "uiBaseUrl">> = {
  local: {
    apiBaseUrl: "http://localhost:3001",
    uiBaseUrl: "http://localhost:3000",
  },
  staging: {
    apiBaseUrl: "https://restful-booker.herokuapp.com",
    uiBaseUrl: "https://www.saucedemo.com",
  },
  prod: {
    apiBaseUrl: "https://restful-booker.herokuapp.com",
    uiBaseUrl: "https://www.saucedemo.com",
  },
};

/** Resolves the active environment from `ENVIRONMENT`, defaulting to `staging`. */
export function getCurrentEnvironment(): EnvName {
  const input = (process.env["ENVIRONMENT"] || "staging").toLowerCase();
  return (input in environments ? input : "staging") as EnvName;
}

const env = environments[getCurrentEnvironment()];

export const config: EnvironmentConfig = {
  apiBaseUrl: process.env["API_BASE_URL"] || env.apiBaseUrl,
  uiBaseUrl: process.env["UI_BASE_URL"] || env.uiBaseUrl,

  apiUsername: process.env["API_USERNAME"] || "admin",
  apiPassword: process.env["API_PASSWORD"] || "password123",

  uiUsername: process.env["UI_USERNAME"] || "standard_user",
  uiPassword: process.env["UI_PASSWORD"] || "secret_sauce",

  apiRequestTimeout: parseInt(process.env["API_REQUEST_TIMEOUT"] || "30000", 10),
  retries: parseInt(process.env["RETRIES"] || "2", 10),
};

export default config;
