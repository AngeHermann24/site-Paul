/**
 * Génère `prisma/schema.prisma` par introspection de la VRAIE base :
 * PGlite + migrations SQL (shim + supabase/migrations) exposés en protocole
 * Postgres via @electric-sql/pglite-socket, puis `prisma db pull`.
 *
 * Usage : npm run db:pull
 *
 * Le schéma généré reflète exactement l'état des migrations — aucune donnée
 * n'est lue (seed ignoré). Les policies RLS ne sont pas modélisées par Prisma
 * (gérées par les migrations SQL, qui restent la source de vérité du DDL).
 */
import { PGlite } from '@electric-sql/pglite';
import { PGLiteSocketServer } from '@electric-sql/pglite-socket';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');

const db = new PGlite();

// Même séquence que db-test.mjs : shim Supabase puis migrations dans l'ordre.
await db.exec(read('supabase/tests/supabase_shim.sql'));
const migrations = readdirSync(join(root, 'supabase/migrations'))
  .filter((f) => f.endsWith('.sql'))
  .sort();
for (const file of migrations) {
  await db.exec(read(`supabase/migrations/${file}`));
  console.log(`ok   migration ${file}`);
}

// Port TCP libre pour le socket Postgres.
const port = await new Promise((resolve, reject) => {
  const probe = createServer();
  probe.once('error', reject);
  probe.listen(0, '127.0.0.1', () => {
    const { port: p } = probe.address();
    probe.close(() => resolve(p));
  });
});

const server = new PGLiteSocketServer({ db, port, host: '127.0.0.1' });
await server.start();
console.log(`socket Postgres éphémère sur 127.0.0.1:${port}`);

try {
  const url = `postgresql://postgres:postgres@127.0.0.1:${port}/postgres`;
  // spawn asynchrone : l'event loop doit rester libre pour servir le socket PGlite.
  const status = await new Promise((resolve) => {
    const child = spawn('npx', ['prisma', 'db', 'pull'], {
      cwd: root,
      env: { ...process.env, DATABASE_URL: url },
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
    child.on('exit', (code) => resolve(code ?? 1));
    child.on('error', () => resolve(1));
  });
  if (status !== 0) {
    console.error(`prisma db pull a échoué (code ${status})`);
    process.exitCode = status;
  }
} finally {
  await server.stop();
  await db.close();
}
