import { useLiveQuery } from "@tanstack/react-db";
import { createFileRoute } from "@tanstack/react-router";
import { projectCollections } from "@/collections/projects";

export const Route = createFileRoute("/projects")({
	component: RouteComponent,
	ssr: false,
	loader: async () => {
		await projectCollections.preload();

		return null;
	},
});

function RouteComponent() {
	const { data, isLoading, status } = useLiveQuery((q) =>
		q.from({ project: projectCollections }),
	);

	if (isLoading || !data) {
		return <div>Sincronizando dados com o servidor...</div>;
	}

	if (status === "error") return <div>Error loading users</div>;

	return (
		<div>
			{data?.map((u) => (
				<li key={u.id}>
					<h3>{u.name}</h3>
					<p>{u.description}</p>
					<small>Criado em: {u.createdAt.toString()}</small>
				</li>
			))}
		</div>
	);
}
