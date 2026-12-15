-- Early Access signups table
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql/new

-- Create the early_access table in api schema
create table if not exists api.early_access (
  id bigint primary key generated always as identity,
  email text not null unique,
  created_at timestamp with time zone default now(),
  confirmed boolean default false,
  source text default 'website'
);

-- Enable Row Level Security
alter table api.early_access enable row level security;

-- Allow anyone to insert (for public signup)
create policy "Anyone can insert to early_access"
on api.early_access
for insert to anon
with check (true);

-- Create index on email for faster lookups
create index if not exists early_access_email_idx on api.early_access(email);

-- Create index on created_at for sorting
create index if not exists early_access_created_at_idx on api.early_access(created_at desc);
