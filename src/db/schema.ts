import { date, integer, pgEnum, pgTable, text } from "drizzle-orm/pg-core";
import { createSchemaFactory } from "drizzle-zod";
import z from "zod/v4";

const createdAt = date("created_at", { mode: "date" }).notNull();

const { createInsertSchema, createSelectSchema, createUpdateSchema } =
	createSchemaFactory({ zodInstance: z });

export const projectsTable = pgTable("projects", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull().unique(),
	description: text().notNull(),
	createdAt,
});

export const selectProjectSchema = createSelectSchema(projectsTable);

export const createProjectSchema = createInsertSchema(projectsTable).omit({
	createdAt: true,
});

export const updateProjectSchema = createUpdateSchema(projectsTable);

export const statesEnum = pgEnum("states", [
	"completed",
	"in_progress",
	"failed",
]);

export const seedTable = pgTable("seed_script_runs", {
	id: text().primaryKey(),
	createdAt,
	state: statesEnum().notNull(),
});

export type Project = z.infer<typeof selectProjectSchema>;
export type UpdateProject = z.infer<typeof updateProjectSchema>;
