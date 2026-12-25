-- Apply once after schema.sql. All game-data operations are service-only.
begin;

create table public.ht_lobbies (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-F0-9]{12}$'),
  name text not null check (char_length(name) between 1 and 64),
  host uuid not null references auth.users(id) on delete cascade,
  world_id uuid unique references public.ht_worlds(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table public.ht_lobby_members (
  lobby_id uuid not null references public.ht_lobbies(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  profile jsonb not null,
  joined_at timestamptz not null default now(),
  primary key(lobby_id,user_id)
);
create index ht_lobby_user on public.ht_lobby_members(user_id);
alter table public.ht_lobbies enable row level security;
alter table public.ht_lobby_members enable row level security;
revoke all on public.ht_lobbies, public.ht_lobby_members from public, anon, authenticated;
grant select,insert,update,delete on public.ht_lobbies, public.ht_lobby_members to service_role;

-- All membership views exclude Auth IDs.
create function public.ht_rooms(p_user uuid) returns jsonb language sql stable
security invoker set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id',l.id,'name',l.name,'code',l.code,'host',l.host=p_user,'world',l.world_id,
    'players',(select jsonb_agg(m.profile order by (m.user_id=l.host) desc,m.joined_at,m.user_id)
               from public.ht_lobby_members m where m.lobby_id=l.id))
    order by l.created_at desc),'[]'::jsonb)
  from public.ht_lobbies l join public.ht_lobby_members own on own.lobby_id=l.id
  where own.user_id=p_user
$$;

create function public.ht_room_create(p_user uuid,p_code text,p_name text,p_profile jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare lid uuid;
begin
  -- Serialize room creation, with a small project-wide cap for free hosting.
  perform pg_catalog.pg_advisory_xact_lock(91382410);
  if (select count(*) from public.ht_lobbies where host=p_user)>=3
    or (select count(*) from public.ht_lobbies)>=24 then
    raise exception 'Room limit reached';
  end if;
  insert into public.ht_lobbies (code,name,host) values (p_code,p_name,p_user) returning id into lid;
  insert into public.ht_lobby_members (lobby_id,user_id,profile) values (lid,p_user,p_profile);
  return lid;
end $$;

create function public.ht_room_join(p_user uuid,p_code text,p_profile jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare l public.ht_lobbies%rowtype;
begin
  select * into strict l from public.ht_lobbies where code=p_code for update;
  if exists (select 1 from public.ht_lobby_members where lobby_id=l.id and user_id=p_user) then return l.id; end if;
  if l.world_id is not null or (select count(*) from public.ht_lobby_members where lobby_id=l.id)>=8 then
    raise exception 'Room closed or full';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_user::text)::bigint);
  if (select count(*) from public.ht_lobby_members where user_id=p_user)>=8 then raise exception 'Room limit reached'; end if;
  insert into public.ht_lobby_members (lobby_id,user_id,profile) values (l.id,p_user,p_profile);
  return l.id;
end $$;

create function public.ht_room_start_data(p_user uuid,p_lobby uuid)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare l public.ht_lobbies%rowtype;
begin
  select * into strict l from public.ht_lobbies where id=p_lobby and host=p_user;
  if l.world_id is not null then return jsonb_build_object('world',l.world_id); end if;
  return jsonb_build_object('name',l.name,'members',
    (select jsonb_agg(jsonb_build_object('user',m.user_id,'profile',m.profile)
       order by (m.user_id=l.host) desc,m.joined_at,m.user_id)
     from public.ht_lobby_members m where lobby_id=l.id));
end $$;

create function public.ht_room_start(p_user uuid,p_lobby uuid,p_members jsonb,p_state jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare l public.ht_lobbies%rowtype; actual jsonb; wid uuid;
begin
  select * into strict l from public.ht_lobbies where id=p_lobby and host=p_user for update;
  if l.world_id is not null then return l.world_id; end if;
  select jsonb_agg(jsonb_build_object('user',m.user_id,'profile',m.profile)
     order by (m.user_id=l.host) desc,m.joined_at,m.user_id) into actual
     from public.ht_lobby_members m where lobby_id=l.id;
  if actual is distinct from p_members or jsonb_array_length(actual) not between 2 and 8 then
    raise exception 'Room changed or needs two players';
  end if;
  wid:=public.ht_provision(l.name,
    (select jsonb_agg(x->'user' order by ord) from jsonb_array_elements(actual) with ordinality as j(x,ord)),
    p_state,true);
  update public.ht_lobbies set world_id=wid where id=l.id;
  return wid;
end $$;

-- Waitlist rooms can be left; owners can cancel a waiting room.
create function public.ht_room_leave(p_user uuid,p_lobby uuid)
returns void language plpgsql security invoker set search_path = '' as $$
declare l public.ht_lobbies%rowtype;
begin
  select * into strict l from public.ht_lobbies where id=p_lobby for update;
  if l.world_id is not null then raise exception 'Started worlds are persistent'; end if;
  if l.host=p_user then
    delete from public.ht_lobbies where id=l.id;
  else
    delete from public.ht_lobby_members where lobby_id=l.id and user_id=p_user;
  end if;
end $$;

-- A returning player resets the shared clock if nobody has been active.
-- Called under a row lock before the server advances elapsed days. No scheduler
-- or client-supplied time is needed. 60 real seconds = one simulated day.
create function public.ht_touch(p_world uuid,p_user uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare w public.ht_worlds%rowtype; stamp bigint := (extract(epoch from clock_timestamp())*1000)::bigint;
begin
  select * into strict w from public.ht_worlds where id=p_world for update;
  if not exists(select 1 from public.ht_members where world_id=p_world and user_id=p_user) then
    raise exception 'World membership required';
  end if;
  if w.pause_when_empty and not exists(select 1 from public.ht_members where world_id=p_world and seen_at>now()-interval '60 seconds') then
    update public.ht_worlds set clock_ms=stamp where id=p_world;
    w.clock_ms:=stamp;
  end if;
  update public.ht_members set seen_at=now() where world_id=p_world and user_id=p_user;
  return not w.paused and stamp-w.clock_ms>=60000;
end $$;

revoke execute on function public.ht_rooms(uuid),public.ht_room_create(uuid,text,text,jsonb),
  public.ht_room_join(uuid,text,jsonb),public.ht_room_start_data(uuid,uuid),
  public.ht_room_start(uuid,uuid,jsonb,jsonb),public.ht_room_leave(uuid,uuid),public.ht_touch(uuid,uuid)
  from public, anon, authenticated;
grant execute on function public.ht_rooms(uuid),public.ht_room_create(uuid,text,text,jsonb),
  public.ht_room_join(uuid,text,jsonb),public.ht_room_start_data(uuid,uuid),
  public.ht_room_start(uuid,uuid,jsonb,jsonb),public.ht_room_leave(uuid,uuid),public.ht_touch(uuid,uuid)
  to service_role;
commit;
