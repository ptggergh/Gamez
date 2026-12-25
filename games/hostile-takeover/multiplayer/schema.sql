-- Optional server migration. The local game never executes this file.
begin;

create table public.ht_worlds (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  state jsonb not null check (state ? 'revision' and (state->>'revision')::bigint >= 0),
  visibility text not null default 'private' check (visibility in ('private','public')),
  paused boolean not null default false,
  pause_when_empty boolean not null default false,
  clock_ms bigint not null default (extract(epoch from now()) * 1000)::bigint,
  saved_ms bigint not null default (extract(epoch from now()) * 1000)::bigint
);
create table public.ht_members (
  world_id uuid not null references public.ht_worlds(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  actor smallint not null check (actor between 0 and 19),
  seen_at timestamptz,
  primary key(world_id,user_id),
  unique(world_id,actor)
);
create index ht_user_worlds on public.ht_members(user_id);
create table public.ht_receipts (
  world_id uuid not null,
  user_id uuid not null,
  request_id varchar(128) not null,
  action jsonb not null,
  revision bigint not null,
  primary key(world_id,user_id,request_id),
  foreign key(world_id,user_id) references public.ht_members(world_id,user_id) on delete cascade
);
create table public.ht_revisions (
  world_id uuid primary key references public.ht_worlds(id) on delete cascade,
  revision bigint not null
);

alter table public.ht_worlds enable row level security;
alter table public.ht_members enable row level security;
alter table public.ht_receipts enable row level security;
alter table public.ht_revisions enable row level security;
revoke all on public.ht_worlds, public.ht_members, public.ht_receipts, public.ht_revisions
  from public, anon, authenticated;
grant select, insert, update, delete on public.ht_worlds, public.ht_members,
  public.ht_receipts, public.ht_revisions to service_role;
grant select (world_id,user_id) on public.ht_members to authenticated;
grant select on public.ht_revisions to authenticated;
create policy ht_own_membership on public.ht_members for select to authenticated
  using (user_id = (select auth.uid()));
create policy ht_member_notices on public.ht_revisions for select to authenticated
  using (exists (select 1 from public.ht_members m where m.world_id = ht_revisions.world_id
    and m.user_id = (select auth.uid())));

-- All RPCs use the invoker's permissions and are callable only by the
-- private service. The browser has no write policy or function grant.
create function public.ht_provision(p_name text,p_users jsonb,p_state jsonb,p_pause_when_empty boolean)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  wid uuid;
  members integer;
begin
  if coalesce(length(trim(p_name)),0) not between 1 and 64 or
     jsonb_typeof(p_users) is distinct from 'array' or
     jsonb_typeof(p_state->'companies') is distinct from 'array' or
     not coalesce(p_state @> '{"version":1,"revision":0,"day":1}'::jsonb,false) then
    raise exception 'Expected a fresh world and a list of accounts';
  end if;
  members := jsonb_array_length(p_users);
  if members not between 2 and 20 or
     (select count(distinct account::uuid) from jsonb_array_elements_text(p_users) u(account)) <> members or
     jsonb_array_length(p_state->'companies') not between members and 20 or
     exists (select 1 from jsonb_array_elements(p_state->'companies') with ordinality c(profile,pos)
       where profile->'id' is distinct from to_jsonb(pos-1)
          or profile->'ai' is distinct from to_jsonb(pos > members)) then
    raise exception 'Each human company needs exactly one distinct member';
  end if;
  insert into public.ht_worlds(name,state,visibility,pause_when_empty)
    values (trim(p_name),p_state,'private',p_pause_when_empty) returning id into wid;
  -- A missing Auth account fails the foreign key and rolls back the entire RPC.
  insert into public.ht_members(world_id,user_id,actor)
    select wid,account::uuid,(pos-1)::smallint
    from jsonb_array_elements_text(p_users) with ordinality u(account,pos);
  insert into public.ht_revisions(world_id,revision) values (wid,0);
  return wid;
end $$;

create function public.ht_list(p_user uuid) returns jsonb language sql stable
security invoker set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('slot',w.id,'name',w.name,
    'day',w.state->'day','cash',w.state->'companies'->(m.actor::int)->'cash',
    'savedAt',w.saved_ms,'backup',false) order by w.saved_ms desc), '[]'::jsonb)
  from public.ht_members m join public.ht_worlds w on w.id = m.world_id
  where m.user_id = p_user
$$;

create function public.ht_read(p_world uuid,p_user uuid,p_request text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  w public.ht_worlds%rowtype;
  a smallint;
  prior jsonb;
begin
  if p_user is not null then
    update public.ht_members set seen_at = now() where world_id = p_world and user_id = p_user
      returning actor into a;
    if not found then raise exception 'World membership required'; end if;
    if p_request is not null then
      select action into prior from public.ht_receipts
        where world_id = p_world and user_id = p_user and request_id = p_request;
    end if;
  end if;
  select * into strict w from public.ht_worlds where id = p_world;
  return jsonb_build_object('state',w.state,'actor',a,'savedAt',w.saved_ms,
    'paused',w.paused,'receipt',prior,'clockAt',w.clock_ms,
    'now',(extract(epoch from now())*1000)::bigint,
    'empty',w.pause_when_empty and not exists (select 1 from public.ht_members
      where world_id = p_world and seen_at > now() - interval '60 seconds'));
end $$;

create function public.ht_commit(
  p_world uuid,p_user uuid,p_actor smallint,p_request text,p_action jsonb,
  p_revision bigint,p_state jsonb,p_clock bigint,p_prior_clock bigint
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  w public.ht_worlds%rowtype;
  prior jsonb;
  stamp bigint := (extract(epoch from clock_timestamp()) * 1000)::bigint;
begin
  select * into strict w from public.ht_worlds where id = p_world for update;
  if p_user is not null then
    perform 1 from public.ht_members where world_id = p_world and user_id = p_user
      and actor = p_actor for share;
    if not found or p_request is null or p_action is null or p_clock is not null then
      raise exception 'Invalid membership or command';
    end if;
    select action into prior from public.ht_receipts where world_id = p_world
      and user_id = p_user and request_id = p_request;
    if found then
      if p_action is distinct from prior then raise exception 'Duplicate reference'; end if;
      return jsonb_build_object('status','duplicate');
    end if;
  elsif p_clock is null or p_clock <= w.clock_ms or p_clock > stamp or
        p_prior_clock is distinct from w.clock_ms then
    return jsonb_build_object('status','conflict');
  end if;
  if (w.state->>'revision')::bigint is distinct from p_revision then
    return jsonb_build_object('status','conflict');
  end if;
  if p_user is null and p_state is null then
    update public.ht_worlds set clock_ms = p_clock where id = p_world;
    return jsonb_build_object('status','idle');
  end if;
  if (p_state->>'revision')::bigint is distinct from p_revision + 1 then
    raise exception 'Invalid next revision';
  end if;
  if p_user is not null then
    insert into public.ht_receipts values (p_world,p_user,p_request,p_action,p_revision+1);
  end if;
  update public.ht_worlds set state = p_state, saved_ms = stamp,
    clock_ms = coalesce(p_clock,clock_ms) where id = p_world;
  insert into public.ht_revisions values (p_world,p_revision+1)
    on conflict(world_id) do update set revision = excluded.revision;
  return jsonb_build_object('status','committed','savedAt',stamp);
end $$;

revoke execute on function public.ht_list(uuid), public.ht_read(uuid,uuid,text),
  public.ht_provision(text,jsonb,jsonb,boolean),
  public.ht_commit(uuid,uuid,smallint,text,jsonb,bigint,jsonb,bigint,bigint)
  from public, anon, authenticated;
grant execute on function public.ht_list(uuid), public.ht_read(uuid,uuid,text),
  public.ht_provision(text,jsonb,jsonb,boolean),
  public.ht_commit(uuid,uuid,smallint,text,jsonb,bigint,jsonb,bigint,bigint)
  to service_role;
commit;
