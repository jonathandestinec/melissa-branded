-- Melissa Branded database. Run once in the Neon SQL editor, then run seed.sql.
-- Owner: Destine. Changes go through a PR.

create table if not exists packages (
  slug            text primary key check (slug in ('starter', 'growth', 'premium')),
  name            text not null,
  summary         text not null,
  includes        text[] not null default '{}',
  starting_price  integer not null check (starting_price > 0), -- naira
  sort_order      integer not null unique,
  updated_at      timestamptz not null default now()
);

create table if not exists enquiries (
  id            serial primary key,
  name          text not null,
  contact       text not null,
  business      text not null,
  package_slug  text not null references packages(slug),
  budget        integer not null check (budget >= 0), -- naira
  budget_flag   text not null check (budget_flag in ('below', 'within', 'above')),
  message       text not null default '',
  status        text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost')),
  readiness     text not null default 'enquiry' check (readiness in ('ready', 'needs_advice', 'enquiry')),
  created_at    timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on enquiries (created_at desc);

-- Added Wed 2 Dec. For a database created before then, run once:
-- alter table enquiries add column if not exists readiness text not null default 'enquiry'
--   check (readiness in ('ready', 'needs_advice', 'enquiry'));
