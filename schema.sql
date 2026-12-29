-- Create a Supabase Storage bucket named lesson-images and set it to PUBLIC.
create extension if not exists pgcrypto;
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source_name text not null,
  image_url text,
  extracted_text text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.vocabulary (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  korean text not null,
  meaning text not null default 'Cần bổ sung nghĩa',
  pronunciation text,
  example text,
  status text not null default 'new' check (status in ('new','known','learning')),
  interval_days integer not null default 0,
  due_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index if not exists vocabulary_due_at_idx on public.vocabulary(due_at);
-- This starter uses the server-only service role key. Never expose it in NEXT_PUBLIC variables.
-- For a public multi-user product, add Supabase Auth + per-user ownership/RLS before launch.
