import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["./tests/helpers/setup.ts"],
    globals: true,
    testTimeout: 10000,
    hookTimeout: 10000,

    sequence: {
      concurrent: false,
    },

    coverage: {
      enabled: true,
      provider: "v8",
      reporter: ["text", "html", "json"],
      reportsDirectory: "./coverage",
      clean: true,
      include: ["src/**/*.ts"],
      exclude: [
        "src/generated/prisma/**",
        "src/**/*.d.ts",
      ],
    },
  },
});