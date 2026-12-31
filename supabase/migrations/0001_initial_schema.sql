-- =============================================================================
-- PURANAH (पुराण) — Initial Supabase / PostgreSQL Schema
-- Includes Row Level Security (RLS), Realtime, Storage Buckets, and Indexes
-- =============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. User Profiles & Preferences
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Seeker',
  avatar_url text,
  audience_mode text not null default 'student' check (audience_mode in ('explorer', 'student', 'family', 'scholar')),
  xp integer not null default 0,
  streak_days integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  theme_mode text not null default 'dark' check (theme_mode in ('dark', 'light', 'system')),
  intro_sound_enabled boolean not null default true,
  always_show_intro boolean not null default false,
  show_sanskrit boolean not null default true,
  show_transliteration boolean not null default true,
  show_english boolean not null default true,
  show_hindi boolean not null default true,
  reader_font_scale numeric(3,2) not null default 1.00,
  updated_at timestamptz not null default now()
);

-- Auto-create profile & preferences on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', 'Seeker'))
  on conflict (id) do nothing;

  insert into public.user_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- 2. Public Scripture & Knowledge Catalog
-- ---------------------------------------------------------------------------
create table if not exists public.scriptures (
  id text primary key,
  title text not null,
  sanskrit_title text not null,
  category text not null,
  subtitle text not null,
  description text not null,
  tradition text not null,
  accent_color text not null default '#D5A441',
  total_chapters integer not null default 1,
  featured_in_intro boolean not null default false,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.chapters (
  id text primary key,
  scripture_id text not null references public.scriptures (id) on delete cascade,
  chapter_number integer not null,
  title text not null,
  sanskrit_title text not null,
  summary text not null default '',
  reading_minutes integer not null default 5
);
create index if not exists idx_chapters_scripture on public.chapters (scripture_id);

create table if not exists public.verses (
  id text primary key,
  chapter_id text not null references public.chapters (id) on delete cascade,
  verse_number text not null,
  sanskrit text not null,
  transliteration text not null,
  english text not null,
  hindi text not null default '',
  commentary text not null default '',
  glossary jsonb not null default '[]'::jsonb
);
create index if not exists idx_verses_chapter on public.verses (chapter_id);

create table if not exists public.characters (
  id text primary key,
  name text not null,
  sanskrit_name text not null,
  epithet text not null,
  char_group text not null,
  summary text not null,
  teachings text not null default '',
  attributes text[] not null default '{}',
  symbols text[] not null default '{}',
  scripture_ids text[] not null default '{}'
);

create table if not exists public.stories (
  id text primary key,
  title text not null,
  sanskrit_title text not null,
  source_scripture_id text references public.scriptures (id) on delete set null,
  age_group text not null default 'All Ages',
  duration_minutes integer not null default 5,
  summary text not null,
  scenes jsonb not null default '[]'::jsonb
);

create table if not exists public.audio_tracks (
  id text primary key,
  title text not null,
  sanskrit_title text not null,
  category text not null,
  duration_seconds integer not null,
  storage_path text,
  verification_status text not null check (verification_status in ('original-instrumental', 'awaiting-reviewed-recording', 'verified-recording')),
  source_attribution text not null,
  reviewed_by text
);

-- ---------------------------------------------------------------------------
-- 3. Private User Study, Sync & Practice Tables (Strict RLS)
-- ---------------------------------------------------------------------------
create table if not exists public.reading_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  scripture_id text not null references public.scriptures (id) on delete cascade,
  chapter_id text not null,
  last_verse_id text not null,
  percent_complete integer not null default 0 check (percent_complete between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key (user_id, scripture_id)
);

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_id text not null,
  kind text not null check (kind in ('verse', 'story', 'character', 'scripture')),
  ref_id text not null,
  scripture_id text,
  chapter_id text,
  title text not null,
  subtitle text not null default '',
  snippet text,
  created_at timestamptz not null default now(),
  unique (user_id, client_id)
);
create index if not exists idx_bookmarks_user on public.bookmarks (user_id);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_id text not null,
  scripture_id text not null,
  chapter_id text not null,
  verse_id text not null,
  verse_number text not null,
  content text not null,
  updated_at timestamptz not null default now(),
  unique (user_id, client_id)
);

create table if not exists public.japa_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  beads_completed integer not null default 108,
  mantra_text text not null default 'ॐ गं गणपतये नमः॥',
  completed_at timestamptz not null default now()
);

create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'Study Session',
  created_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  citations jsonb not null default '[]'::jsonb,
  provider_used text not null default 'demo',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 4. Row Level Security (RLS)
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.scriptures enable row level security;
alter table public.chapters enable row level security;
alter table public.verses enable row level security;
alter table public.characters enable row level security;
alter table public.stories enable row level security;
alter table public.audio_tracks enable row level security;
alter table public.reading_progress enable row level security;
alter table public.bookmarks enable row level security;
alter table public.notes enable row level security;
alter table public.japa_sessions enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;

-- Public read access for sacred catalog
create policy "Public read scriptures" on public.scriptures for select using (true);
create policy "Public read chapters" on public.chapters for select using (true);
create policy "Public read verses" on public.verses for select using (true);
create policy "Public read characters" on public.characters for select using (true);
create policy "Public read stories" on public.stories for select using (true);
create policy "Public read audio_tracks" on public.audio_tracks for select using (true);

-- Owner-only policies for user data
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own preferences" on public.user_preferences
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own progress" on public.reading_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own bookmarks" on public.bookmarks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own notes" on public.notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own japa" on public.japa_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own ai_conversations" on public.ai_conversations
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own ai_messages" on public.ai_messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- 5. Supabase Storage Buckets
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public) values
  ('scripture-media', 'scripture-media', true),
  ('audio-tracks', 'audio-tracks', true),
  ('brand-assets', 'brand-assets', true),
  ('user-avatars', 'user-avatars', false)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- 6. Realtime Publication
-- ---------------------------------------------------------------------------
alter publication supabase_realtime add table public.reading_progress;
alter publication supabase_realtime add table public.bookmarks;
alter publication supabase_realtime add table public.japa_sessions;
