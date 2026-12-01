import { defineConfig } from 'prisma/config';

// Prisma 7 ne charge plus .env automatiquement : on le fait ici pour que
// DATABASE_URL (renseignée dans .env.local) soit disponible aux commandes
// `migrate`, `studio`, `db pull` direct, etc.
for (const file of ['.env', '.env.local']) {
  try {
    process.loadEnvFile(file);
  } catch {
    // Fichier absent : ignoré.
  }
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  // Requis pour les commandes touchant la base (db pull, migrate, studio…).
  datasource: process.env.DATABASE_URL ? { url: process.env.DATABASE_URL } : undefined,
});
