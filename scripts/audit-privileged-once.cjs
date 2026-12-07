// One-off, read-only: prints the opaque account id behind each allow-listed address so access can be bound to it.
const { Client } = require('pg');

async function main() {
  if (process.env.VERCEL_ENV !== 'production') return;
  const admins = (process.env.ADMIN_EMAILS || '').split(',').map((v) => v.trim().toLowerCase()).filter(Boolean);
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  for (const [index, email] of admins.entries()) {
    const { rows } = await client.query('select id, "emailVerified" is not null v from "User" where lower(email) = $1', [email]);
    console.log(`[audit] admin#${index + 1} user_id=${rows[0]?.id ?? 'none'} verified=${rows[0]?.v ?? false}`);
  }
  await client.end();
}

main().catch((error) => console.log(`[audit] failed ${error.name}`));
