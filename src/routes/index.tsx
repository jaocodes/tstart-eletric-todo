import { createFileRoute } from "@tanstack/react-router";
import { desc } from "drizzle-orm";
import { setupPGlite } from "@/client/pgliteInitHelper";
import { db } from "@/db";
import { usersTable } from "@/db/schema";

export const Route = createFileRoute("/")({
	ssr: false,
	beforeLoad: async () => {
		await setupPGlite();
	},
	loader: async () => {
		const users = await db
			.select()
			.from(usersTable)
			.orderBy(desc(usersTable.createdAt));
		return { users };
	},
	component: App,
});

function App() {
	const { users } = Route.useLoaderData();

	return (
		<div>
			{users.map((u) => (
				<li key={u.id}>
					<h3>{u.name}</h3>
					<p>{u.description}</p>
					<small>Criado em: {u.createdAt.toString()}</small>
				</li>
			))}
		</div>
	);
}
