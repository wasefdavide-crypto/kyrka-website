create role anon nologin;
create role authenticated nologin;
create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
create table public.member_profiles (user_id uuid primary key references auth.users(id), display_name text);
insert into auth.users (id) values
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002'),
  ('00000000-0000-0000-0000-000000000003');
insert into public.member_profiles values
  ('00000000-0000-0000-0000-000000000001', 'Anna'),
  ('00000000-0000-0000-0000-000000000002', 'Markus'),
  ('00000000-0000-0000-0000-000000000003', 'Annan');
