import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  driver: "pglite",
  dbCredentials: {
    // NOTE: we'll never use this
    url: "file://main.db",
  },
});