-- Run in Supabase SQL editor. Then create your admin user under Authentication > Users
-- and disable public sign-ups (Auth settings). Create public storage buckets: media, audio.
create table categories(id text primary key, label text not null, color text not null, icon text not null, sort int default 0);
create table notes(id uuid primary key default gen_random_uuid(), category_id text references categories(id) on delete cascade, body text not null, created_at timestamptz default now());
create table letters(id uuid primary key default gen_random_uuid(), occasion text not null, title text, body text not null, sort int default 0);
create table memories(id uuid primary key default gen_random_uuid(), title text, caption text, story text, date date, photo_url text);
create table wishlist(id uuid primary key default gen_random_uuid(), title text not null, description text, photo_url text, done boolean default false);
create table settings(key text primary key, value text);  -- intro_message, final_letter, music_url, chibi_him, chibi_her
insert into categories values
('reasons','Reasons Why I Love You','#A8D8F0','Heart',1),('memories','Remember When...','#B9E4CC','Camera',2),
('quotes','Quotes & Lyrics','#DCD5F5','Music',3),('future','We Have to Do This!','#087F52','MapPin',4),('misc','Miscellaneous','#DDF3FC','Sparkles',5);
-- Visitors: read-only. Admin (any authenticated user): full access. Sign-ups must stay disabled.
do $$ declare t text; begin
 foreach t in array array['categories','notes','letters','memories','wishlist','settings'] loop
  execute format('alter table %I enable row level security',t);
  execute format('create policy "public read" on %I for select using (true)',t);
  execute format('create policy "admin write" on %I for all to authenticated using (true) with check (true)',t);
 end loop; end $$;
-- Favorites and daily-surprise tracking live in her browser (localStorage).
-- Storage: add policies so the public can read the media/audio buckets and authenticated users can write.
