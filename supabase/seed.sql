-- Fantasy da Tribo — Supabase Seed
-- Limpar tabelas existentes
drop table if exists fantasy_lineups cascade;
drop table if exists ranking_entries cascade;
drop table if exists league_members cascade;
drop table if exists leagues cascade;
drop table if exists events cascade;
drop table if exists players cascade;
drop table if exists teams cascade;

-- TEAMS
create table if not exists teams (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_name text not null,
  country text,
  region text,
  created_at timestamptz default now()
);

-- PLAYERS
create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nickname text not null,
  name text not null,
  team_slug text not null references teams(slug),
  team_name text not null,
  country text,
  role text not null check (role in ('IGL','AWP','RIF','COACH')),
  price integer not null check (price > 0),
  rating numeric(4,2) default 0,
  kd numeric(4,2) default 0,
  hs integer default 0,
  adr numeric(5,1) default 0,
  created_at timestamptz default now()
);

-- EVENTS
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  organizer text,
  start_date date,
  end_date date,
  status text check (status in ('active','upcoming','ended')),
  market_status text check (market_status in ('open','locked','closed')),
  current_round integer default 0,
  total_rounds integer default 4,
  participants integer default 0,
  prize text,
  prize_usd text,
  description text,
  created_at timestamptz default now()
);

-- LEAGUES
create table if not exists leagues (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  creator text,
  is_official boolean default false,
  members integer default 0,
  event_slug text references events(slug),
  is_private boolean default false,
  description text,
  created_at timestamptz default now()
);

-- RANKINGS
create table if not exists ranking_entries (
  id uuid primary key default gen_random_uuid(),
  position integer not null,
  username text not null,
  points integer not null,
  delta integer default 0,
  league_slug text references leagues(slug),
  is_current_user boolean default false,
  created_at timestamptz default now()
);

-- =====================
-- SEED DATA
-- =====================

-- Teams
insert into teams (slug, name, short_name, country, region) values
  ('furia',    'FURIA Esports',  'FURIA', '🇧🇷', 'Americas'),
  ('navi',     'Natus Vincere',  'NaVi',  '🇺🇦', 'Europe'),
  ('vitality', 'Team Vitality',  'VIT',   '🇫🇷', 'Europe'),
  ('g2',       'G2 Esports',     'G2',    '🇪🇸', 'Europe'),
  ('faze',     'FaZe Clan',      'FaZe',  '🌍',  'Europe'),
  ('astralis', 'Astralis',       'AST',   '🇩🇰', 'Europe'),
  ('liquid',   'Team Liquid',    'TL',    '🇺🇸', 'Americas'),
  ('heroic',   'Heroic',         'HER',   '🇩🇰', 'Europe');

-- Players
insert into players (slug, nickname, name, team_slug, team_name, country, role, price, rating, kd, hs, adr) values
  ('fallen',     'FalleN',    'Gabriel Toledo',         'furia',    'FURIA',    '🇧🇷', 'IGL',   9500,  1.12, 1.08, 34, 72.4),
  ('s1mple',     's1mple',    'Oleksandr Kostyliev',    'navi',     'NaVi',     '🇺🇦', 'AWP',  11000,  1.28, 1.35, 38, 81.2),
  ('zywoo',      'ZywOo',     'Mathieu Herbaut',        'vitality', 'Vitality', '🇫🇷', 'AWP',  12500,  1.34, 1.42, 41, 84.7),
  ('niko',       'NiKo',      'Nikola Kovač',           'g2',       'G2',       '🇧🇦', 'RIF',  10000,  1.21, 1.18, 52, 78.9),
  ('kscerato',   'KSCERATO',  'Kaike Cerato',           'furia',    'FURIA',    '🇧🇷', 'RIF',   7500,  1.18, 1.15, 48, 76.3),
  ('art',        'arT',       'Andrei Piovezan',        'furia',    'FURIA',    '🇧🇷', 'RIF',   6500,  1.05, 1.02, 45, 68.1),
  ('karrigan',   'karrigan',  'Finn Andersen',          'faze',     'FaZe',     '🇩🇰', 'IGL',   7000,  0.96, 0.89, 28, 61.5),
  ('device',     'device',    'Nicolai Reedtz',         'astralis', 'Astralis', '🇩🇰', 'AWP',   9000,  1.15, 1.11, 31, 74.8),
  ('broky',      'broky',     'Helvijs Saukants',       'faze',     'FaZe',     '🇱🇻', 'AWP',   8000,  1.09, 1.05, 35, 70.2),
  ('yuurih',     'yuurih',    'Yuri Santos',            'furia',    'FURIA',    '🇧🇷', 'RIF',   6000,  1.15, 1.10, 39, 73.6),
  ('frozen',     'frozen',    'David Rindner',          'vitality', 'Vitality', '🇸🇰', 'RIF',   7000,  1.11, 1.07, 44, 72.1),
  ('jl',         'jL',        'Jean-Loup Quiquerez',   'vitality', 'Vitality', '🇫🇷', 'RIF',   7500,  1.14, 1.09, 46, 74.3),
  ('ropz',       'ropz',      'Robin Kool',             'faze',     'FaZe',     '🇪🇪', 'RIF',   9000,  1.19, 1.16, 43, 76.8),
  ('electronic', 'electronic','Denis Sharipov',         'navi',     'NaVi',     '🇷🇺', 'RIF',   8000,  1.13, 1.08, 41, 73.9),
  ('b1t',        'b1t',       'Valerii Vakhovskyi',     'navi',     'NaVi',     '🇺🇦', 'RIF',   7500,  1.10, 1.06, 47, 71.5),
  ('hooxi',      'HooXi',     'Oscar Statsenko',        'g2',       'G2',       '🇩🇰', 'IGL',   6000,  0.92, 0.87, 32, 59.8),
  ('nexa',       'nexa',      'Nemanja Isaković',       'g2',       'G2',       '🇷🇸', 'IGL',   6500,  0.98, 0.94, 36, 64.2),
  ('apex',       'apEX',      'Dan Madesclaire',        'vitality', 'Vitality', '🇫🇷', 'IGL',   7000,  1.02, 0.98, 37, 66.7),
  ('twistzz',    'Twistzz',   'Russel Van Dulken',      'faze',     'FaZe',     '🇨🇦', 'RIF',   9500,  1.22, 1.19, 54, 79.4),
  ('zews',       'zews',      'Janusz Ogiegło',         'furia',    'FURIA',    '🇵🇱', 'COACH', 4500,  0,    0,    0,  0);

-- Events
insert into events (slug, name, organizer, start_date, end_date, status, market_status, current_round, total_rounds, participants, prize, prize_usd, description) values
  ('iem-rio-2026',           'IEM Rio 2026',           'ESL', '2026-04-14', '2026-04-20', 'active',   'open',   2, 4, 1247, 'R$ 250.000,00', '$50,000',  'O maior torneio de CS2 no Brasil retorna ao Rio de Janeiro.'),
  ('iem-atlanta-2026',       'IEM Atlanta 2026',       'ESL', '2026-05-19', '2026-05-25', 'upcoming', 'locked', 0, 4,    0, 'R$ 125.000,00', '$25,000',  'IEM Atlanta traz as melhores equipes do mundo.'),
  ('pgl-astana-2026',        'PGL Astana 2026',        'PGL', '2026-06-03', '2026-06-09', 'upcoming', 'locked', 0, 4,    0, 'R$ 500.000,00', '$100,000', 'PGL Astana 2026: O Major.'),
  ('iem-cologne-major-2026', 'IEM Cologne Major 2026', 'ESL', '2026-07-12', '2026-07-18', 'upcoming', 'locked', 0, 5,    0, 'R$ 1.000.000,00', '$200,000', 'Cologne. A catedral do CS.'),
  ('iem-rio-2025',           'IEM Rio 2025',           'ESL', '2025-10-14', '2025-10-20', 'ended',    'closed', 4, 4, 3241, 'R$ 250.000,00', '$50,000',  'A edição inaugural do Fantasy da Tribo.');

-- Leagues
insert into leagues (slug, name, creator, is_official, members, event_slug, is_private, description) values
  ('liga-da-tribo',   'Liga da Tribo',    'Gaules',        true,  1847, 'iem-rio-2026', false, 'A liga oficial da Tribo do Gaules.'),
  ('liga-g3x',        'Liga G3X',         'G3X Gaming',    true,   892, 'iem-rio-2026', false, 'Parceria oficial G3X × Fantasy da Tribo.'),
  ('brasil-storm-cs', 'Brasil Storm CS',  'StormKing_BR',  false,  234, 'iem-rio-2026', false, 'Liga competitiva para os fãs hardcore de CS2.'),
  ('furia-nation',    'FURIA Nation',     'FuriaFan2024',  false,  567, 'iem-rio-2026', false, 'Liga exclusiva para torcedores da FURIA.'),
  ('guerreiros-sp',   'Guerreiros SP',    'PaulistaCS',    false,  189, 'iem-rio-2026', false, 'Liga regional de São Paulo.'),
  ('top-fraggers-br', 'Top Fraggers BR',  'FragMaster99',  false,  312, 'iem-rio-2026', false, 'Para quem prioriza os melhores riflers.'),
  ('tribo-nordeste',  'Tribo Nordeste',   'NordestinoPP',  false,  143, 'iem-rio-2026', false, 'O nordeste representa!'),
  ('liga-secreta',    'Liga Secreta 👁',  'MysteryGamer',  false,   24, 'iem-rio-2026', true,  'Liga fechada. Apenas convidados.');

-- Rankings (30 entries)
insert into ranking_entries (position, username, points, delta, league_slug, is_current_user) values
  (1,  'GaulesKing',        847, 2,  'liga-da-tribo', false),
  (2,  'TriboMaster',       821, -1, 'liga-da-tribo', false),
  (3,  'CS2Legend',         798, 3,  'liga-da-tribo', false),
  (4,  'FragGod_BR',        774, -2, 'liga-da-tribo', false),
  (5,  'RioFantasy',        751, 0,  'liga-da-tribo', false),
  (6,  'AcePlayer99',       729, 4,  'liga-da-tribo', false),
  (7,  'TriboPower',        712, -1, 'liga-da-tribo', false),
  (8,  'FuriaFan01',        698, 1,  'liga-da-tribo', false),
  (9,  'GrandeFragger',     681, -3, 'liga-da-tribo', false),
  (10, 'EliteCS2',          665, 2,  'liga-da-tribo', false),
  (11, 'WarriorBR',         648, 0,  'liga-da-tribo', false),
  (12, 'CSProPick',         631, 5,  'liga-da-tribo', false),
  (13, 'BoostMaster',       614, -2, 'liga-da-tribo', false),
  (14, 'NightFrag',         597, 1,  'liga-da-tribo', false),
  (15, 'RankedUp',          581, -1, 'liga-da-tribo', false),
  (16, 'FragKing_SP',       564, 3,  'liga-da-tribo', false),
  (17, 'TriboHero',         548, 0,  'liga-da-tribo', false),
  (18, 'ProPicker',         532, -4, 'liga-da-tribo', false),
  (19, 'CS2Analyst',        517, 2,  'liga-da-tribo', false),
  (20, 'GameChanger',       501, 1,  'liga-da-tribo', false),
  (21, 'StackedTeam',       486, -1, 'liga-da-tribo', false),
  (22, 'AlphaDraft',        471, 0,  'liga-da-tribo', false),
  (23, 'GuerreiroDaTribo',  155, -3, 'liga-da-tribo', true),
  (24, 'NextGenCS',         441, 1,  'liga-da-tribo', false),
  (25, 'HardCarry',         427, 2,  'liga-da-tribo', false),
  (26, 'FragFactory',       412, -2, 'liga-da-tribo', false),
  (27, 'ClutchMaster',      398, 3,  'liga-da-tribo', false),
  (28, 'PickEm2026',        384, 0,  'liga-da-tribo', false),
  (29, 'TopDrafter',        369, -1, 'liga-da-tribo', false),
  (30, 'EsportsNerd',       355, 4,  'liga-da-tribo', false);

-- Row Level Security (permissoes de leitura publica)
alter table teams enable row level security;
alter table players enable row level security;
alter table events enable row level security;
alter table leagues enable row level security;
alter table ranking_entries enable row level security;

create policy "Public read teams" on teams for select using (true);
create policy "Public read players" on players for select using (true);
create policy "Public read events" on events for select using (true);
create policy "Public read leagues" on leagues for select using (true);
create policy "Public read rankings" on ranking_entries for select using (true);
