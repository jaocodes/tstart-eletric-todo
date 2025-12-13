import { date, integer, pgEnum, pgTable, text } from "drizzle-orm/pg-core";

const createdAt = date("created_at", { mode: "date" }).notNull();

export const usersTable = pgTable("projects", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull().unique(),
	description: text().notNull(),
	createdAt,
});

export type UserRecord = typeof usersTable.$inferSelect;

export const statesEnum = pgEnum("states", [
	"completed",
	"in_progress",
	"failed",
]);

export const seedTable = pgTable("seed_script_runs", {
	id: text().primaryKey(),
	createdAt,
	state: statesEnum().notNull(),
	// NOTE: pgEnum doesn't seem to work with pglite
	// state: text("state"),
});

export type SeedRecord = typeof seedTable.$inferSelect;
