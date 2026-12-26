-- Run once in a new Supabase project's SQL Editor.
-- Owner accounts are provisioned separately by a trusted administrator.
begin;

create schema if not exists church_private;
revoke all on schema church_private from public, anon, authenticated;
grant usage on schema church_private to authenticated;

create table public.school_classes (
  id text primary key,
  name text not null unique
);
insert into public.school_classes (id, name) values
  ('dagis', 'Dagis'), ('lagstadiet', 'Lågstadiet'),
  ('mellanstadiet', 'Mellanstadiet'), ('hogstadiet', 'Högstadiet'),
  ('gymnasium', 'Gymnasium');

create table public.member_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 80),
  class_id text not null references public.school_classes(id),
  created_at timestamptz not null default now(),
  unique (user_id, class_id)
);
create index member_profiles_class_name on public.member_profiles (class_id, display_name);
create table church_private.owners (
  user_id uuid primary key references public.member_profiles(user_id) on delete cascade
);
create table church_private.leaders (
  user_id uuid not null references public.member_profiles(user_id) on delete cascade,
  class_id text not null references public.school_classes(id),
  primary key (user_id, class_id)
);

create function church_private.is_owner() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from church_private.owners where user_id = auth.uid()); $$;

create function church_private.leads_class(target_class text) returns boolean
language sql stable security definer set search_path = ''
as $$
  select church_private.is_owner() or exists (
    select 1 from church_private.leaders where user_id = auth.uid() and class_id = target_class
  );
$$;

create function church_private.can_read_class(target_class text) returns boolean
language sql stable security definer set search_path = ''
as $$
  select church_private.leads_class(target_class) or exists (
    select 1 from public.member_profiles where user_id = auth.uid() and class_id = target_class
  );
$$;

revoke all on all functions in schema church_private from public, anon, authenticated;
grant execute on function church_private.is_owner(),
  church_private.leads_class(text), church_private.can_read_class(text) to authenticated;

create function church_private.create_profile() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.member_profiles (user_id, display_name, class_id)
  values (new.id, btrim(new.raw_user_meta_data ->> 'display_name'), new.raw_user_meta_data ->> 'class_id');
  return new;
end;
$$;
create trigger create_member_profile after insert on auth.users
for each row execute function church_private.create_profile();

create table public.class_posts (
  id bigint generated always as identity primary key,
  class_id text not null references public.school_classes(id),
  category text not null check (category in ('sunday_school', 'youth', 'choir', 'bible', 'children', 'outings', 'taraneem', 'games', 'praise')),
  author_id uuid not null default auth.uid() references public.member_profiles(user_id) on delete cascade,
  author_name text not null,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  body text not null check (char_length(btrim(body)) between 1 and 10000),
  created_at timestamptz not null default now()
);
create index class_posts_class_category_date on public.class_posts (class_id, category, created_at desc);

create table public.class_comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.class_posts(id) on delete cascade,
  author_id uuid not null default auth.uid() references public.member_profiles(user_id) on delete cascade,
  author_name text not null,
  body text not null check (char_length(btrim(body)) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index class_comments_post_date on public.class_comments (post_id, created_at);

create function church_private.set_author_name() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  select display_name into strict new.author_name
  from public.member_profiles where user_id = new.author_id;
  return new;
end;
$$;
create trigger set_post_author_name before insert on public.class_posts
for each row execute function church_private.set_author_name();
create trigger set_comment_author_name before insert on public.class_comments
for each row execute function church_private.set_author_name();

create table public.class_attendance (
  class_id text not null references public.school_classes(id),
  member_id uuid not null,
  session_date date not null,
  present boolean not null,
  updated_at timestamptz not null default now(),
  primary key (class_id, member_id, session_date),
  foreign key (member_id, class_id) references public.member_profiles(user_id, class_id) on delete cascade
);

alter table public.school_classes enable row level security;
alter table public.member_profiles enable row level security;
alter table public.class_posts enable row level security;
alter table public.class_comments enable row level security;
alter table public.class_attendance enable row level security;
alter table church_private.owners enable row level security;
alter table church_private.leaders enable row level security;

revoke all on public.school_classes, public.member_profiles, public.class_posts,
  public.class_comments, public.class_attendance from public, anon, authenticated;
revoke all on church_private.owners, church_private.leaders from public, anon, authenticated;
grant select on public.school_classes to anon, authenticated;
grant select on public.member_profiles, public.class_posts, public.class_comments, public.class_attendance to authenticated;
grant update (display_name) on public.member_profiles to authenticated;
grant insert (class_id, category, title, body) on public.class_posts to authenticated;
grant insert (post_id, body) on public.class_comments to authenticated;
grant usage on sequence public.class_posts_id_seq, public.class_comments_id_seq to authenticated;

create policy classes_are_visible on public.school_classes for select using (true);
create policy profiles_visible_to_self_or_class_leaders on public.member_profiles
  for select to authenticated using (user_id = auth.uid() or church_private.leads_class(class_id));
create policy profile_name_update on public.member_profiles
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy posts_visible_to_class on public.class_posts
  for select to authenticated using (church_private.can_read_class(class_id));
create policy posts_created_by_class_leaders on public.class_posts
  for insert to authenticated with check (author_id = auth.uid() and church_private.leads_class(class_id));
create policy comments_visible_to_class on public.class_comments
  for select to authenticated using (exists (
    select 1 from public.class_posts p where p.id = post_id and church_private.can_read_class(p.class_id)
  ));
create policy comments_created_by_class on public.class_comments
  for insert to authenticated with check (author_id = auth.uid() and exists (
    select 1 from public.class_posts p where p.id = post_id and church_private.can_read_class(p.class_id)
  ));
create policy attendance_visible_to_leaders on public.class_attendance
  for select to authenticated using (church_private.leads_class(class_id));
create policy attendance_created_by_leaders on public.class_attendance
  for insert to authenticated with check (church_private.leads_class(class_id));
create policy attendance_updated_by_leaders on public.class_attendance
  for update to authenticated using (church_private.leads_class(class_id))
  with check (church_private.leads_class(class_id));

create function public.my_leadership() returns table (class_id text)
language sql stable security definer set search_path = ''
as $$
  select c.id from public.school_classes c
  where auth.uid() is not null and church_private.leads_class(c.id)
  order by c.name;
$$;
create function public.am_i_owner() returns boolean
language sql stable security definer set search_path = ''
as $$ select auth.uid() is not null and church_private.is_owner(); $$;
create function public.owner_leaders() returns table (user_id uuid, class_id text)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not church_private.is_owner() then
    raise exception 'Endast ägaren kan visa ledartilldelningar.' using errcode = '42501';
  end if;
  return query select l.user_id, l.class_id from church_private.leaders l;
end;
$$;
create function public.set_class_leader(target_user uuid, target_class text, enabled boolean) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not church_private.is_owner() then
    raise exception 'Endast ägaren kan utse ledare.' using errcode = '42501';
  end if;
  if enabled then
    insert into church_private.leaders (user_id, class_id) values (target_user, target_class)
    on conflict do nothing;
  else
    delete from church_private.leaders where user_id = target_user and class_id = target_class;
  end if;
end;
$$;
create function public.save_class_attendance(target_class text, target_date date, records jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  item jsonb;
  target_member uuid;
begin
  if auth.uid() is null or not church_private.leads_class(target_class) then
    raise exception 'Du är inte ledare för denna klass.' using errcode = '42501';
  end if;
  if target_date is null or jsonb_typeof(records) is distinct from 'array' or jsonb_array_length(records) > 1000 then
    raise exception 'Ogiltig närvarolista.' using errcode = '22023';
  end if;
  for item in select value from pg_catalog.jsonb_array_elements(records) loop
    if jsonb_typeof(item -> 'member_id') is distinct from 'string'
      or jsonb_typeof(item -> 'present') is distinct from 'boolean' then
      raise exception 'Ogiltig närvaropost.' using errcode = '22023';
    end if;
    target_member := (item ->> 'member_id')::uuid;
    if not exists (
      select 1 from public.member_profiles p where p.user_id = target_member and p.class_id = target_class
    ) then
      raise exception 'Medlemmen tillhör inte klassen.' using errcode = '22023';
    end if;
    insert into public.class_attendance (class_id, member_id, session_date, present)
    values (target_class, target_member, target_date, (item ->> 'present')::boolean)
    on conflict (class_id, member_id, session_date)
    do update set present = excluded.present, updated_at = now();
  end loop;
end;
$$;
revoke all on function church_private.create_profile(), church_private.set_author_name()
  from public, anon, authenticated;
revoke all on function public.my_leadership(), public.am_i_owner(),
  public.owner_leaders(), public.set_class_leader(uuid, text, boolean),
  public.save_class_attendance(text, date, jsonb) from public, anon, authenticated;
grant execute on function public.my_leadership(), public.am_i_owner(),
  public.owner_leaders(), public.set_class_leader(uuid, text, boolean),
  public.save_class_attendance(text, date, jsonb) to authenticated;

commit;
notify pgrst, 'reload schema';
