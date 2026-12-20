insert into public.game_friendships (id, sender_id, recipient_id, status)
values ('10000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'accepted');
update public.quiz_questions set answer = 0;
set role authenticated;
do $$
declare
  a constant text := '00000000-0000-0000-0000-000000000001';
  b constant text := '00000000-0000-0000-0000-000000000002';
  c constant text := '00000000-0000-0000-0000-000000000003';
  s jsonb;
  r jsonb;
  m uuid;
  i integer;
begin
  if has_table_privilege('authenticated', 'public.quiz_questions', 'select')
    or has_table_privilege('authenticated', 'public.quiz_answers', 'select')
    or has_function_privilege('authenticated', 'public.quiz__snapshot(uuid,uuid,timestamp with time zone)', 'execute') then
    raise exception 'Direct quiz data is accessible';
  end if;
  perform set_config('request.jwt.claim.sub', a, false);
  s := public.quiz_create('10000000-0000-0000-0000-000000000001', 'easy', 10, 'async');
  m := (s->>'match_id')::uuid;
  perform set_config('test.async_match', m::text, false);
  if s->'question'->>'number' <> '1' or s->'question' ? 'answer' then
    raise exception 'Creator question is missing or leaks the answer: %', s;
  end if;
  perform set_config('request.jwt.claim.sub', c, false);
  begin
    perform public.quiz_get(m);
    raise exception 'Unrelated user could access match';
  exception when sqlstate 'P0001' then
    if sqlerrm = 'Unrelated user could access match' then raise; end if;
  end;
  perform set_config('request.jwt.claim.sub', a, false);
  for i in 1..10 loop
    r := public.quiz_submit(m, i, 0);
    if not (r->'submitted'->>'correct')::boolean then raise exception 'Correct answer marked wrong'; end if;
  end loop;
  s := public.quiz_get(m);
  if s->>'my_score' <> '10' or s->'question' <> 'null'::jsonb or s->>'status' <> 'invited' then
    raise exception 'Async creator result incorrect: %', s;
  end if;
  perform set_config('request.jwt.claim.sub', b, false);
  s := public.quiz_get(m);
  if s->'question' <> 'null'::jsonb then raise exception 'Invitee saw question before joining'; end if;
  s := public.quiz_join(m);
  if s->'question'->>'number' <> '1' then raise exception 'Join did not start at question one'; end if;
  for i in 1..10 loop
    r := public.quiz_submit(m, i, 1);
    if (r->'submitted'->>'correct')::boolean then raise exception 'Incorrect answer marked right'; end if;
  end loop;
  s := public.quiz_get(m);
  if s->>'status' <> 'completed' or s->>'my_score' <> '0' or s->'opponent'->>'score' <> '10' then
    raise exception 'Async match result incorrect: %', s;
  end if;
  s := public.quiz_list('10000000-0000-0000-0000-000000000001');
  if s->'history'->0->>'result' <> 'loss' or s->'history'->0->'match'->'question' <> 'null'::jsonb then
    raise exception 'Async history incorrect: %', s;
  end if;
  perform set_config('request.jwt.claim.sub', a, false);
  s := public.quiz_list('10000000-0000-0000-0000-000000000001');
  if s->'history'->0->>'result' <> 'win' then raise exception 'Winner history incorrect'; end if;

  s := public.quiz_create('10000000-0000-0000-0000-000000000001', 'medium', 10, 'live');
  m := (s->>'match_id')::uuid;
  perform set_config('test.live_match', m::text, false);
  if s->'question' <> 'null'::jsonb then raise exception 'Live match started too early'; end if;
  perform set_config('request.jwt.claim.sub', b, false);
  s := public.quiz_join(m);
  if s->'question'->>'number' <> '1' or s->'question'->>'deadline' is null then
    raise exception 'Live match failed to start: %', s;
  end if;
  perform public.quiz_submit(m, 1, 0);
  begin
    perform public.quiz_submit(m, 1, 0);
    raise exception 'Duplicate response was accepted';
  exception when sqlstate 'P0001' then
    if sqlerrm = 'Duplicate response was accepted' then raise; end if;
  end;
  s := public.quiz_get(m);
  if not (s->'question'->>'answered')::boolean then raise exception 'Live answer was not saved'; end if;
end $$;
reset role;

update public.quiz_matches set starts_at = clock_timestamp() - interval '31 seconds'
where id = current_setting('test.live_match')::uuid;
set role authenticated;
do $$
declare s jsonb; m uuid := current_setting('test.live_match')::uuid;
begin
  s := public.quiz_get(m);
  if s->'question'->>'number' <> '2' then raise exception 'Live did not advance: %', s; end if;
  begin
    perform public.quiz_submit(m, 1, 0);
    raise exception 'Expired round was accepted';
  exception when sqlstate 'P0001' then
    if sqlerrm = 'Expired round was accepted' then raise; end if;
  end;
  perform public.quiz_submit(m, 2, 1);
end $$;
reset role;
update public.quiz_matches set starts_at = clock_timestamp() - interval '301 seconds'
where id = current_setting('test.live_match')::uuid;
set role authenticated;
do $$
declare s jsonb; m uuid := current_setting('test.live_match')::uuid;
begin
  s := public.quiz_get(m);
  if s->>'status' <> 'completed' or s->>'my_score' <> '1' or s->'opponent'->>'score' <> '0' then
    raise exception 'Live completion or missed-round scoring incorrect: %', s;
  end if;
end $$;
reset role;
