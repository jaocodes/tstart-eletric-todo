import { eq } from "drizzle-orm";
import { db } from ".";
import { seedTable, usersTable } from "./schema";

export async function seed() {
	try {
		const existingSeed = await db
			.select()
			.from(seedTable)
			.where(eq(seedTable.id, "users_seed_001"))
			.limit(1);

		if (existingSeed.length > 0) {
			console.log("✅ Seed já foi executado anteriormente");
			return;
		}
		const users = [
			{
				name: "EcoTech Solutions",
				description:
					"Plataforma de monitoramento ambiental com IA para análise de dados climáticos em tempo real.",
				createdAt: new Date("2023-05-15"),
			},
			{
				name: "HealthSync Pro",
				description:
					"Sistema de integração de prontuários eletrônicos para hospitais e clínicas.",
				createdAt: new Date("2023-08-22"),
			},
			{
				name: "EduPlay Interactive",
				description:
					"Aplicativo educacional com jogos interativos para crianças em idade pré-escolar.",
				createdAt: new Date("2024-01-10"),
			},
		];

		await db.insert(seedTable).values({
			id: "users_seed_001",
			createdAt: new Date(),
			state: "in_progress",
		});

		const insertedUsers = await db.insert(usersTable).values(users).returning();
		console.log(`✅ ${insertedUsers.length} usuários inseridos com sucesso!`);

		await db
			.update(seedTable)
			.set({ state: "completed" })
			.where(eq(seedTable.id, "users_seed_001"));
		console.log("🎉 Seed concluído com sucesso!");
	} catch (error) {
		console.error("❌ Erro durante o seed:", error);
	}
}

seed();
