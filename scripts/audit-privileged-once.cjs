// One-off, read-only pre-rollout audit. Prints counts and booleans only: never addresses, ids or names.
const { Client } = require('pg');
const dns = require('node:dns/promises');

async function main() {
  if (process.env.VERCEL_ENV !== 'production') return;
  const admins = (process.env.ADMIN_EMAILS || '').split(',').map((v) => v.trim().toLowerCase()).filter(Boolean);
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  console.log(`[audit] admin_entries=${admins.length}`);
  for (const [index, email] of admins.entries()) {
    const { rows } = await client.query(
      'select u."emailVerified" is not null v, u."passwordHash" is not null pw, coalesce(string_agg(a.provider, \'+\'), \'none\') p from "User" u left join "Account" a on a."userId" = u.id where lower(u.email) = $1 group by u.id',
      [email],
    );
    const mx = await dns.resolveMx(email.split('@')[1] || '').then((r) => r.length > 0, () => false);
    const u = rows[0];
    console.log(`[audit] admin#${index + 1} mail_domain_receives=${mx} ${u ? `account=true verified=${u.v} password=${u.pw} providers=${u.p}` : 'account=false'}`);
  }
  const sent = await client.query('select type, status, "externalId" id from "EmailLog" where type in (\'password_reset\', \'email_verification\') order by "createdAt" desc limit 8');
  await client.end();
  for (const row of sent.rows) {
    const info = row.id ? await fetch(`https://api.resend.com/emails/${row.id}`, { headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}` } }).then((r) => r.json(), () => ({})) : {};
    console.log(`[audit] mail type=${row.type} status=${row.status} last_event=${info.last_event || 'n/a'}`);
  }
  const key = process.env.RESEND_API_KEY || '';
  const res = await fetch('https://api.resend.com/domains', { headers: { authorization: `Bearer ${key}` } });
  const body = await res.json().catch(() => ({}));
  console.log(`[audit] resend_key_set=${Boolean(key)} resend_status=${res.status} ${body.name || ''} domains=${(body.data || []).map((d) => `${d.name}:${d.status}`).join(',') || 'n/a'}`);
  console.log(`[audit] from_domain=${(process.env.EMAIL_FROM || 'default').replace(/^.*@/, '').replace('>', '')} app_url=${process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || 'unset'}`);
}

main().catch((error) => console.log(`[audit] failed ${error.name}`));
