import { createIsomorphicFn } from "@tanstack/react-start";
import { migrate } from "@/db/migrate";
import { seed } from "@/db/seed";

export const setupPGlite = createIsomorphicFn().client(async () => {
	await migrate();
	await seed();
});
