import { electricCollectionOptions } from "@tanstack/electric-db-collection";
import { createCollection } from "@tanstack/react-db";
import { selectProjectSchema } from "@/db/schema";

export const projectCollections = createCollection(
	electricCollectionOptions({
		id: "projects",
		schema: selectProjectSchema,
		shapeOptions: {
			url: "http://localhost:4000/v1/shape",
			params: { table: "projects" },
		},
		getKey: (item) => item.id,
	}),
);
