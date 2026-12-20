-- Run after supabase-attendance.sql in the Supabase SQL Editor.
-- Access to these tables is exclusively through the authenticated functions below.
create table if not exists public.game_player_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique check (code ~ '^[0-9A-F]{12}$')
);

create table if not exists public.game_friendships (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  check (sender_id <> recipient_id)
);

create unique index if not exists game_friendships_pair_idx
  on public.game_friendships (least(sender_id, recipient_id), greatest(sender_id, recipient_id));
create index if not exists game_friendships_recipient_idx
  on public.game_friendships (recipient_id, status);

alter table public.game_player_codes enable row level security;
alter table public.game_friendships enable row level security;
revoke all on public.game_player_codes, public.game_friendships from public, anon, authenticated;

create or replace function public.game_friends_snapshot()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  player_code text;
  attempts integer := 0;
  result jsonb;
begin
  if current_user_id is null then
    raise exception 'Logga in för att använda vänner.';
  end if;

  select code into player_code from public.game_player_codes where user_id = current_user_id;
  while player_code is null loop
    attempts := attempts + 1;
    if attempts > 10 then
      raise exception 'Kunde inte skapa en spelarkod. Försök igen.';
    end if;
    begin
      insert into public.game_player_codes (user_id, code)
      values (current_user_id, pg_catalog.upper(pg_catalog.substr(pg_catalog.replace(pg_catalog.gen_random_uuid()::text, '-', ''), 1, 12)))
      on conflict (user_id) do nothing;
    exception when unique_violation then
      null;
    end;
    select code into player_code from public.game_player_codes where user_id = current_user_id;
  end loop;

  select pg_catalog.jsonb_build_object(
    'code', player_code,
    'friends', coalesce(pg_catalog.jsonb_agg(
      pg_catalog.jsonb_build_object('id', f.id, 'name', coalesce(nullif(pg_catalog.btrim(p.display_name), ''), 'Medlem'))
      order by f.created_at desc
    ) filter (where f.status = 'accepted'), '[]'::jsonb),
    'incoming', coalesce(pg_catalog.jsonb_agg(
      pg_catalog.jsonb_build_object('id', f.id, 'name', coalesce(nullif(pg_catalog.btrim(p.display_name), ''), 'Medlem'))
      order by f.created_at desc
    ) filter (where f.status = 'pending' and f.recipient_id = current_user_id), '[]'::jsonb),
    'outgoing', coalesce(pg_catalog.jsonb_agg(
      pg_catalog.jsonb_build_object('id', f.id, 'name', coalesce(nullif(pg_catalog.btrim(p.display_name), ''), 'Medlem'))
      order by f.created_at desc
    ) filter (where f.status = 'pending' and f.sender_id = current_user_id), '[]'::jsonb)
  ) into result
  from public.game_friendships f
  left join public.member_profiles p on p.user_id =
    case when f.sender_id = current_user_id then f.recipient_id else f.sender_id end
  where current_user_id in (f.sender_id, f.recipient_id);
  return result;
end;
$$;

create or replace function public.game_send_friend_request(player_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  target_user_id uuid;
  normalized_code text := pg_catalog.upper(pg_catalog.regexp_replace(coalesce(player_code, ''), '[[:space:]-]', '', 'g'));
begin
  if current_user_id is null then
    raise exception 'Logga in för att skicka en vänförfrågan.';
  end if;
  if normalized_code !~ '^[0-9A-F]{12}$' then
    raise exception 'Ange en giltig spelarkod.';
  end if;
  select user_id into target_user_id from public.game_player_codes where code = normalized_code;
  if target_user_id is null then
    raise exception 'Ingen spelare hittades med den koden.';
  end if;
  if target_user_id = current_user_id then
    raise exception 'Du kan inte lägga till dig själv.';
  end if;
  insert into public.game_friendships (sender_id, recipient_id)
  values (current_user_id, target_user_id)
  on conflict do nothing;
  if not found then
    raise exception 'Ni är redan vänner eller har en öppen vänförfrågan.';
  end if;
end;
$$;

create or replace function public.game_respond_friend_request(request_id uuid, accept_request boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Logga in för att svara på en vänförfrågan.';
  end if;
  if accept_request is null then
    raise exception 'Välj om du vill godkänna eller neka.';
  end if;
  if accept_request then
    update public.game_friendships set status = 'accepted'
    where id = request_id and recipient_id = auth.uid() and status = 'pending';
  else
    delete from public.game_friendships
    where id = request_id and recipient_id = auth.uid() and status = 'pending';
  end if;
  if not found then
    raise exception 'Vänförfrågan finns inte längre.';
  end if;
end;
$$;

create or replace function public.game_remove_friendship(request_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Logga in för att hantera vänner.';
  end if;
  delete from public.game_friendships
  where id = request_id
    and ((status = 'accepted' and auth.uid() in (sender_id, recipient_id))
      or (status = 'pending' and sender_id = auth.uid()));
  if not found then
    raise exception 'Vänskap eller skickad förfrågan finns inte längre.';
  end if;
end;
$$;

revoke all on function public.game_friends_snapshot() from public, anon;
revoke all on function public.game_send_friend_request(text) from public, anon;
revoke all on function public.game_respond_friend_request(uuid, boolean) from public, anon;
revoke all on function public.game_remove_friendship(uuid) from public, anon;
grant execute on function public.game_friends_snapshot() to authenticated;
grant execute on function public.game_send_friend_request(text) to authenticated;
grant execute on function public.game_respond_friend_request(uuid, boolean) to authenticated;
grant execute on function public.game_remove_friendship(uuid) to authenticated;
