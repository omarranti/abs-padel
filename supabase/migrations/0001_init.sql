-- ABS Padel — production schema (runnable later; the mock adapter mirrors these types).
create extension if not exists pgcrypto;
create extension if not exists btree_gist;       -- for the no-double-booking exclusion constraint

create type user_role     as enum ('player','venue_owner','coach','admin');
create type rank_level     as enum ('open','d_minus','d','d_plus','c_minus','c','c_plus','b_minus','b','b_plus','a_minus','a','a_plus');
create type room_type      as enum ('match','tournament','venue_support','coaching','direct','group');
create type booking_status as enum ('confirmed','cancelled','completed','no_show');

create or replace function set_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end; $$ language plpgsql;

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'player',
  full_name text, full_name_ar text, avatar_url text, nationality text,
  city text default 'Dubai', preferred_lang text default 'en',
  level rank_level default 'c', ranking_points int not null default 0,
  peer_rating numeric(3,2), peer_rating_count int default 0,
  created_at timestamptz default now(), updated_at timestamptz default now()
);

create table venues (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id),
  name text not null, area text, lat numeric, lng numeric,
  cover_url text, rating numeric(3,2), rating_count int default 0,
  amenities jsonb default '[]', currency text default 'AED', timezone text default 'Asia/Dubai',
  created_at timestamptz default now(), updated_at timestamptz default now()
);

create table courts (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references venues(id) on delete cascade,
  name text not null, surface text, is_indoor bool default false,
  price_per_hour_fils int not null
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  court_id uuid not null references courts(id) on delete cascade,
  booked_by uuid not null references profiles(id),
  during tstzrange not null,
  status booking_status not null default 'confirmed',
  total_fils int not null, split_with uuid[] default '{}',
  qr_token text unique default encode(gen_random_bytes(8),'hex'),
  created_at timestamptz default now(),
  constraint no_double_booking
    exclude using gist (court_id with =, during with &&) where (status <> 'cancelled')
);

create table open_matches (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid references venues(id), host_id uuid references profiles(id),
  during tstzrange, level_min rank_level, level_max rank_level,
  slots_total int default 4, entry_fee_fils int default 0, status text default 'open',
  created_at timestamptz default now()
);
create table match_players (
  match_id uuid references open_matches(id) on delete cascade,
  player_id uuid references profiles(id), primary key (match_id, player_id)
);

create table tournaments (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid references venues(id), name text not null, level rank_level not null,
  status text default 'upcoming', starts_at timestamptz, registration_closes_at timestamptz,
  entry_fee_fils int, prize_pool_fils int, max_players int, featured bool default false,
  created_at timestamptz default now()
);
create table tournament_registrations (
  tournament_id uuid references tournaments(id) on delete cascade,
  player_id uuid references profiles(id), primary key (tournament_id, player_id)
);
create table bracket_matches (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid references tournaments(id) on delete cascade,
  round int not null, position int not null,
  player_a uuid, player_b uuid, winner uuid, score jsonb
);

-- Points-based ranking audit (NOT Elo). 52-week rolling expiry.
create table ranking_history (
  id uuid primary key default gen_random_uuid(),
  player_id uuid references profiles(id), tournament_id uuid,
  tournament_name text, round_reached int, points_awarded int not null,
  awarded_at timestamptz default now(),
  expires_at timestamptz default (now() + interval '52 weeks')
);

-- Effective ranking = sum of non-expired points.
create view current_rankings as
  select player_id, coalesce(sum(points_awarded),0) as points
  from ranking_history where expires_at > now() group by player_id;

create table peer_ratings (
  id uuid primary key default gen_random_uuid(),
  match_id uuid references open_matches(id), rater_id uuid references profiles(id),
  rated_id uuid references profiles(id), rating numeric(3,2) not null check (rating between 1 and 5),
  created_at timestamptz default now(), unique (match_id, rater_id, rated_id)
);

create table chat_rooms (
  id uuid primary key default gen_random_uuid(),
  type room_type not null, ref_id uuid, name text, created_at timestamptz default now()
);
create table chat_messages (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references chat_rooms(id) on delete cascade,
  sender_id uuid references profiles(id), body text not null, created_at timestamptz default now()
);
create table room_members ( room_id uuid references chat_rooms(id) on delete cascade, user_id uuid references profiles(id), primary key (room_id, user_id) );

create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id), kind text, title text, body text,
  read bool default false, created_at timestamptz default now()
);

create trigger trg_profiles_updated before update on profiles for each row execute function set_updated_at();
create trigger trg_venues_updated   before update on venues   for each row execute function set_updated_at();

-- RLS intent (policies in 0002_rls.sql): owner-scoped writes; ranking_history/bracket_matches
-- writable by service role only so points cannot be forged from the client; money reconciled
-- server-side via the Stripe webhook. Enable RLS on every table.
