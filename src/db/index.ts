import { SQL } from "bun";
import { drizzle } from "drizzle-orm/bun-sql";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
	conn: SQL | undefined;
};

const client = globalForDb.conn ?? new SQL(process.env.DATABASE_URL!);

if (process.env.NODE_ENV !== "production") globalForDb.conn = client;

export const db = drizzle({ client, casing: "snake_case", schema });
