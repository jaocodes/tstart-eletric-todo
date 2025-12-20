import { useLiveQuery } from "@tanstack/react-db";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { projectCollections } from "@/collections/projects";

export const Route = createFileRoute("/")({
	ssr: false,
	component: App,
});

function App() {
	<Outlet />;
}
