// Creates the tables. Safe to run again. Usage: npm run db:setup
import { getMigrations } from "better-auth/db/migration";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL });
const { runMigrations } = await getMigrations({
  database: pool,
  emailAndPassword: { enabled: true },
  rateLimit: { storage: "database" },
});
await runMigrations();
await pool.query(`
  create table if not exists content (
    key text primary key,
    data jsonb not null,
    updated_at timestamptz not null default now()
  );
  create table if not exists posts (
    id serial primary key,
    slug text not null unique,
    title text not null,
    excerpt text not null default '',
    body text not null default '',
    image text not null default '',
    seo_title text not null default '',
    seo_description text not null default '',
    published boolean not null default false,
    published_at timestamptz,
    updated_at timestamptz not null default now()
  );
  create table if not exists leads (
    id serial primary key,
    created_at timestamptz not null default now(),
    first_name text not null,
    last_name text not null,
    email text not null default '',
    phone text not null default '',
    message text not null,
    status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
    notes text not null default '',
    source text not null default '',
    medium text not null default '',
    campaign text not null default '',
    landing_page text not null default ''
  );
  create table if not exists referrals (
    id serial primary key,
    name text not null,
    kind text not null default 'other',
    town text not null default '',
    contact_name text not null default '',
    phone text not null default '',
    email text not null default '',
    website text not null default '',
    status text not null default 'to_contact' check (status in ('to_contact', 'contacted', 'partner', 'not_now')),
    last_contact date,
    next_follow_up date,
    notes text not null default '',
    created_at timestamptz not null default now()
  );
  create table if not exists assist_requests (
    id serial primary key,
    user_id text not null,
    created_at timestamptz not null default now()
  );
  create table if not exists image_requests (
    id serial primary key,
    user_id text not null,
    created_at timestamptz not null default now()
  );
  alter table leads add column if not exists heard_about text not null default '';
  alter table leads add column if not exists referral_id int references referrals (id) on delete set null;
`);
await pool.end();
console.log("Database ready.");
