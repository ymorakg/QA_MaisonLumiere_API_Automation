import { defineConfig } from "@playwright/test";
import { config } from "./src/config/config";

export default defineConfig({
  testDir: "./tests",
  timeout: config.timeout,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: config.baseUrl,
    extraHTTPHeaders: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  },
});
