CREATE TYPE "public"."states" AS ENUM('completed', 'in_progress', 'failed');--> statement-breakpoint
CREATE TABLE "seed_script_runs" (
	"id" text PRIMARY KEY NOT NULL,
	"created_at" date NOT NULL,
	"state" "states" NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "projects_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	"description" text NOT NULL,
	"created_at" date NOT NULL,
	CONSTRAINT "projects_name_unique" UNIQUE("name")
);
