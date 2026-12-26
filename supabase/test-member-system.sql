-- Run only against the disposable fixture database, after member-system.sql.
insert into auth.users (id, raw_user_meta_data) values
  ('00000000-0000-0000-0000-000000000001', '{"display_name":"Member A","class_id":"dagis"}'),
  ('00000000-0000-0000-0000-000000000002', '{"display_name":"Leader A","class_id":"dagis"}'),
  ('00000000-0000-0000-0000-000000000003', '{"display_name":"Member B","class_id":"gymnasium"}'),
  ('00000000-0000-0000-0000-000000000004', '{"display_name":"Owner","class_id":"gymnasium"}');
insert into church_private.owners values ('00000000-0000-0000-0000-000000000004');
insert into church_private.leaders values ('00000000-0000-0000-0000-000000000002', 'dagis');

set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000002';
insert into public.class_posts (class_id, category, title, body)
values ('dagis', 'youth', 'Test', 'Class A only');
select public.save_class_attendance('dagis', '2026-12-27',
  '[{"member_id":"00000000-0000-0000-0000-000000000001","present":true}]');
select public.save_class_attendance('dagis', '2026-12-27',
  '[{"member_id":"00000000-0000-0000-0000-000000000001","present":false}]');
do $$
begin
  if (select count(*) from public.class_attendance where not present) <> 1 then
    raise exception 'Leader could not update attendance';
  end if;
  begin
    perform public.save_class_attendance('gymnasium', '2026-12-27', '[]');
    raise exception 'Leader could edit another class';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.class_posts (class_id, category, title, body)
    values ('gymnasium', 'youth', 'Wrong', 'Wrong');
    raise exception 'Leader could post to another class';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.class_posts (class_id, category, title, body, author_name)
    values ('dagis', 'youth', 'Wrong', 'Wrong', 'Forged');
    raise exception 'Leader could forge the author name';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.save_class_attendance('dagis', '2026-12-27',
      '[{"member_id":"00000000-0000-0000-0000-000000000003","present":true}]');
    raise exception 'Leader could mark a member of another class';
  exception when invalid_parameter_value then null;
  end;
end;
$$;

set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';
insert into public.class_comments (post_id, body)
select id, 'Comment from a class member' from public.class_posts limit 1;
do $$
begin
  if (select count(*) from public.class_posts) <> 1 or (select count(*) from public.class_comments) <> 1 then
    raise exception 'Member cannot view their class discussion';
  end if;
  if (select count(*) from public.member_profiles) <> 1 or (select count(*) from public.class_attendance) <> 0 then
    raise exception 'Member can see private roster or attendance';
  end if;
  begin
    update public.member_profiles set class_id = 'gymnasium';
    raise exception 'Member could switch classes directly';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.set_class_leader('00000000-0000-0000-0000-000000000001', 'dagis', true);
    raise exception 'Member could appoint a leader';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.class_posts (class_id, category, title, body)
    values ('dagis', 'youth', 'Wrong', 'Wrong');
    raise exception 'Member could create a post';
  exception when insufficient_privilege then null;
  end;
end;
$$;

set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000003';
do $$
begin
  if exists (select 1 from public.class_posts) or exists (select 1 from public.class_comments) then
    raise exception 'Other class can see class A discussions';
  end if;
  begin
    insert into public.class_comments (post_id, body) values (1, 'Wrong class');
    raise exception 'Other class could comment';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.save_class_attendance('dagis', '2026-12-27', '[]');
    raise exception 'Member could alter attendance';
  exception when insufficient_privilege then null;
  end;
end;
$$;

set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000004';
select public.set_class_leader('00000000-0000-0000-0000-000000000003', 'gymnasium', true);
do $$
begin
  if not exists (select 1 from public.owner_leaders() where user_id = '00000000-0000-0000-0000-000000000003' and class_id = 'gymnasium') then
    raise exception 'Owner could not appoint leader';
  end if;
end;
$$;
reset role;
delete from auth.users where id = '00000000-0000-0000-0000-000000000001';
do $$
begin
  if exists (select 1 from public.class_attendance where member_id = '00000000-0000-0000-0000-000000000001')
    or exists (select 1 from public.class_comments where author_id = '00000000-0000-0000-0000-000000000001') then
    raise exception 'Deleting a member left personal data behind';
  end if;
end;
$$;
delete from auth.users where id = '00000000-0000-0000-0000-000000000002';
do $$
begin
  if exists (select 1 from public.class_posts) then
    raise exception 'Deleting a post author left their posts behind';
  end if;
end;
$$;
