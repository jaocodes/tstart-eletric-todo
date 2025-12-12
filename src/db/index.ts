import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";

const dbName = import.meta.env.VITE_IDB_NAME;

export const client = new PGlite(dbName);

export const db = drizzle({ client, casing: "snake_case" });

export type DB = typeof db;
