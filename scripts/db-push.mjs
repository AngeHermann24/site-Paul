/**
 * Applique les migrations SQL sur la VRAIE base Supabase (connexion Postgres
 * via DATABASE_URL — Session pooler). Usage : npm run db:push
 *
 * - Nécessite DATABASE_URL dans .env.local (voir docs/SETUP.md § 8).
 * - Suit les migrations déjà appliquées dans `supabase_migrations.schema_migrations`
 *   (même table que `supabase db push` → compatible avec le CLI ensuite).
 * - Jamais de shim ni de seed sur la vraie base.
 */
import { Client } from 'pg';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
for (const file of ['.env', '.env.local']) {
  try { process.loadEnvFile(join(root, file)); } catch { /* absent */ }
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL absente — voir docs/SETUP.md § 8 (Session pooler, pas Transaction).');
  process.exit(1);
}

const client = new Client({ connectionString: url, connectionTimeoutMillis: 10000 });
await client.connect();
console.log(`connecté à ${new URL(url).hostname}`);

// Table de suivi identique à `supabase db push` (CLI compatible).
await client.query(`
  create schema if not exists supabase_migrations;
  create table if not exists supabase_migrations.schema_migrations (
    version text not null primary key,
    name text,
    statements text[]
  );
`);

const applied = new Set(
  (await client.query('select version from supabase_migrations.schema_migrations')).rows.map((r) => r.version),
);

const migrations = readdirSync(join(root, 'supabase/migrations'))
  .filter((f) => f.endsWith('.sql'))
  .sort();

let done = 0;
for (const file of migrations) {
  const [version, ...rest] = file.replace('.sql', '').split('_');
  if (applied.has(version)) {
    console.log(`skip ${file} (déjà appliquée)`);
    continue;
  }
  const sql = readFileSync(join(root, 'supabase/migrations', file), 'utf8');
  try {
    await client.query(sql);
    await client.query('insert into supabase_migrations.schema_migrations (version, name) values ($1, $2)', [
      version,
      rest.join('_'),
    ]);
    done += 1;
    console.log(`ok   ${file}`);
  } catch (e) {
    console.error(`FAIL ${file} → ${e.message}`);
    process.exitCode = 1;
    break;
  }
}

await client.end();
console.log(`\n${done} migration(s) appliquée(s)`);
