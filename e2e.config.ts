import type { E2EConfig } from "e2e"
import { web } from "@e2e-dev/web"

export default {
  tests: "tests/**/*.e2e.ts",
  targets: [
    {
      engine: web(),
      app: {
        url: "http://localhost:3000",
        command: {
          executable: "pnpm",
          args: ["dev"],
          env: { USE_MOCK_DATA: "true", NEXT_PUBLIC_BUILD_LOCALES: "en,es,ar" },
          startupTimeout: 600_000,
          log: ".e2e/logs/app.log",
          reuseExisting: true,
        },
      },
    },
  ],
  // Next dev compiles each route on first visit
  actionTimeout: 60_000,
  assertionTimeout: 15_000,
} satisfies E2EConfig
