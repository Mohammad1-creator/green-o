-- Per-user permissions ("الصلاحيات"). The role still sets the scope (which
-- department, admin panel or phone) and the most a person may hold; on top
-- of it each area of work is a separate permission that the developer
-- grants or withdraws, one person at a time.
--
--   * A new account starts with no permissions until the developer grants
--     them. Accounts that existed before this migration keep what their role
--     allowed, so nobody loses access on the day it ships.
--   * The developer always holds every permission; nobody can withdraw them.
--   * A permission counts only while the person's role allows it. Changing
--     someone's role drops the permissions the new role does not allow.
--   * Enforced in the database: the role helpers the policies and functions
--     already use now also check the permission of their area.

create type public.app_permission as enum (
  'users',             -- employees of their scope: create, edit, deactivate, passwords
  'roles',             -- change roles and move people between departments
  'departments',       -- departments
  'settings',          -- factory settings
  'teams',             -- teams and their members
  'tasks',             -- create, assign, approve, return, cancel tasks; points
  'maintenance',       -- machines and preventive maintenance
  'repairs',           -- assign repairs and reject fault reports
  'production',        -- products, specifications, stages, production orders
  'safety',            -- violation types, objections, cancelling violations
  'record_violations', -- record safety violations
  'reports',           -- reports and exports
  'audit'              -- audit trail and backup status
);

-- The roles that may hold each permission.
create function private.permission_roles(p_permission public.app_permission)
returns public.app_role[]
language sql
immutable
set search_path = ''
as $$
  select case p_permission
    when 'users' then array['developer', 'general_manager', 'maintenance_manager', 'production_manager', 'hse_manager']
    when 'roles' then array['developer', 'general_manager']
    when 'departments' then array['developer', 'general_manager']
    when 'settings' then array['developer', 'general_manager']
    when 'teams' then array['developer', 'general_manager', 'maintenance_manager', 'production_manager', 'hse_manager']
    when 'tasks' then array['developer', 'general_manager', 'maintenance_manager', 'production_manager', 'hse_manager']
    when 'maintenance' then array['developer', 'general_manager', 'maintenance_manager']
    when 'repairs' then array['developer', 'maintenance_manager']
    when 'production' then array['developer', 'general_manager', 'production_manager']
    when 'safety' then array['developer', 'general_manager', 'hse_manager']
    when 'record_violations' then array['developer', 'general_manager', 'hse_manager', 'hse_supervisor']
    when 'reports' then array['developer', 'general_manager', 'maintenance_manager', 'production_manager', 'hse_manager']
    when 'audit' then array['developer', 'general_manager']
  end::public.app_role[];
$$;

create table public.user_permissions (
  user_id uuid not null references public.profiles (id) on delete cascade,
  permission public.app_permission not null,
  granted_by uuid references public.profiles (id),
  granted_at timestamptz not null default now(),
  primary key (user_id, permission)
);

-- Only permissions the person's role allows can be stored.
create function private.check_user_permission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role public.app_role;
begin
  select role into v_role from public.profiles where id = new.user_id;
  if v_role is null or not (v_role = any (private.permission_roles(new.permission))) then
    raise exception 'هذه الصلاحية لا تناسب دور المستخدم' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger user_permissions_check
  before insert or update on public.user_permissions
  for each row execute function private.check_user_permission();

create trigger audit_user_permissions
  after insert or update or delete on public.user_permissions
  for each row execute function audit.log_change('user_id,permission', '');

-- -----------------------------------------------------------------------------
-- The check every policy and function uses.
-- -----------------------------------------------------------------------------
create function private.has_permission(p_permission public.app_permission)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when private.my_role() is null then false
    when private.my_role() = 'developer' then true
    else private.my_role() = any (private.permission_roles(p_permission))
     and exists (
       select 1 from public.user_permissions
        where user_id = (select auth.uid()) and permission = p_permission
     )
  end;
$$;

alter table public.user_permissions enable row level security;
grant select on public.user_permissions to authenticated;
grant select, insert, delete on public.user_permissions to service_role;

-- Everyone sees their own; the developer sees everyone's.
create policy user_permissions_read on public.user_permissions
  for select to authenticated
  using (
    (select private.is_active_user())
    and (user_id = (select auth.uid()) or (select private.my_role()) = 'developer')
  );

-- Existing accounts keep what their role allowed until now.
insert into public.user_permissions (user_id, permission)
select p.id, perm
  from public.profiles p
 cross join unnest(enum_range(null::public.app_permission)) as perm
 where p.role <> 'developer'
   and p.role = any (private.permission_roles(perm));

-- -----------------------------------------------------------------------------
-- Granting and withdrawing: the developer only, never on themselves.
-- -----------------------------------------------------------------------------
create function public.set_user_permission(
  p_user_id uuid,
  p_permission public.app_permission,
  p_granted boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role public.app_role;
begin
  if not private.is_active_user() or private.my_role() is distinct from 'developer' then
    raise exception 'منح الصلاحيات وسحبها للمبرمج فقط' using errcode = '42501';
  end if;
  if p_user_id = (select auth.uid()) then
    raise exception 'لا يمكنك تغيير صلاحياتك بنفسك' using errcode = '42501';
  end if;
  if p_permission is null or p_granted is null then
    raise exception 'اختر الصلاحية' using errcode = 'P0001';
  end if;

  select role into v_role from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'المستخدم غير موجود' using errcode = 'P0002';
  end if;
  if v_role = 'developer' then
    raise exception 'المبرمج يملك كل الصلاحيات دائماً' using errcode = 'P0001';
  end if;

  if p_granted then
    insert into public.user_permissions (user_id, permission, granted_by)
    values (p_user_id, p_permission, (select auth.uid()))
    on conflict (user_id, permission) do nothing;
  else
    delete from public.user_permissions
     where user_id = p_user_id and permission = p_permission;
  end if;
end;
$$;

grant execute on function public.set_user_permission(uuid, public.app_permission, boolean)
  to authenticated;

-- -----------------------------------------------------------------------------
-- Roles: changing a role or department needs the "roles" permission, and a
-- new role drops the permissions it does not allow. A trigger, so it covers
-- every path (the user form and the permissions page). Scripts that run
-- without a signed-in user (bootstrap) are not checked.
-- -----------------------------------------------------------------------------
create function private.guard_role_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (new.role is distinct from old.role or new.department_id is distinct from old.department_id)
     and (select auth.uid()) is not null
     and not (private.is_gm() and private.has_permission('roles')) then
    raise exception 'تغيير الدور أو القسم يحتاج صلاحية «تغيير الأدوار»' using errcode = '42501';
  end if;
  -- The developer hands out permissions, so only a developer makes or
  -- unmakes one.
  if new.role is distinct from old.role
     and 'developer' in (new.role, old.role)
     and (select auth.uid()) is not null
     and private.my_role() is distinct from 'developer' then
    raise exception 'دور المبرمج يمنحه أو يسحبه المبرمج فقط' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger profiles_guard_role_change
  before update of role, department_id on public.profiles
  for each row execute function private.guard_role_change();

create function private.drop_disallowed_permissions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.user_permissions
   where user_id = new.id
     and not (new.role = any (private.permission_roles(permission)));
  return null;
end;
$$;

create trigger profiles_drop_disallowed_permissions
  after update of role on public.profiles
  for each row when (new.role is distinct from old.role)
  execute function private.drop_disallowed_permissions();

-- -----------------------------------------------------------------------------
-- Users: managing accounts needs "users".
-- -----------------------------------------------------------------------------
create or replace function private.can_manage_account(p_department uuid, p_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.has_permission('users') and case
    when private.is_gm() then true
    when private.is_department_manager()
      then p_department is not distinct from private.my_department()
       and (p_role = 'employee' or (p_role = 'hse_supervisor' and private.my_role() = 'hse_manager'))
    else false
  end;
$$;

drop policy employee_details_read on public.employee_details;
create policy employee_details_read on public.employee_details
  for select to authenticated
  using (
    (select private.is_active_user())
    and (
      user_id = (select auth.uid())
      or ((select private.has_permission('users'))
          and private.manages_department(private.user_department(user_id)))
    )
  );

-- The first general manager of a new environment gets every permission
-- their role allows (there is nobody yet to grant them).
create or replace function public.bootstrap_general_manager(
  p_user_id uuid,
  p_full_name text,
  p_employee_no text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if exists (select 1 from public.profiles where role = 'general_manager' and is_active) then
    raise exception 'يوجد مدير عام نشط بالفعل' using errcode = 'P0001';
  end if;

  insert into public.profiles (id, full_name, role)
  values (p_user_id, btrim(p_full_name), 'general_manager');

  insert into public.employee_details (user_id, employee_no)
  values (p_user_id, p_employee_no);

  insert into public.user_permissions (user_id, permission)
  select p_user_id, perm
    from unnest(enum_range(null::public.app_permission)) as perm
   where 'general_manager' = any (private.permission_roles(perm));
end;
$$;

-- -----------------------------------------------------------------------------
-- Departments and settings.
-- -----------------------------------------------------------------------------
drop policy app_settings_update on public.app_settings;
create policy app_settings_update on public.app_settings
  for update to authenticated
  using ((select private.is_gm()) and (select private.has_permission('settings')))
  with check ((select private.is_gm()) and (select private.has_permission('settings')));

drop policy departments_insert on public.departments;
create policy departments_insert on public.departments
  for insert to authenticated
  with check ((select private.is_gm()) and (select private.has_permission('departments')));

drop policy departments_update on public.departments;
create policy departments_update on public.departments
  for update to authenticated
  using ((select private.is_gm()) and (select private.has_permission('departments')))
  with check ((select private.is_gm()) and (select private.has_permission('departments')));

-- -----------------------------------------------------------------------------
-- Teams.
-- -----------------------------------------------------------------------------
create function private.manages_teams_of(p_department uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.has_permission('teams') and private.manages_department(p_department);
$$;

drop policy teams_read on public.teams;
create policy teams_read on public.teams
  for select to authenticated
  using (
    (select private.is_active_user())
    and (private.manages_teams_of(department_id) or private.is_team_member(id))
  );

drop policy teams_insert on public.teams;
create policy teams_insert on public.teams
  for insert to authenticated
  with check ((select private.is_active_user()) and private.manages_teams_of(department_id));

drop policy teams_update on public.teams;
create policy teams_update on public.teams
  for update to authenticated
  using ((select private.is_active_user()) and private.manages_teams_of(department_id))
  with check (private.manages_teams_of(department_id));

drop policy team_members_read on public.team_members;
create policy team_members_read on public.team_members
  for select to authenticated
  using (
    (select private.is_active_user())
    and (
      private.manages_teams_of(private.team_department(team_id))
      or private.is_team_member(team_id)
    )
  );

drop policy team_members_insert on public.team_members;
create policy team_members_insert on public.team_members
  for insert to authenticated
  with check (
    (select private.is_active_user())
    and private.manages_teams_of(private.team_department(team_id))
  );

drop policy team_members_delete on public.team_members;
create policy team_members_delete on public.team_members
  for delete to authenticated
  using (
    (select private.is_active_user())
    and private.manages_teams_of(private.team_department(team_id))
  );

-- -----------------------------------------------------------------------------
-- Tasks: managing them needs "tasks". can_manage_task() is behind every
-- manager step (approve, return, cancel, edit, reminders, points...).
-- -----------------------------------------------------------------------------
create or replace function private.can_manage_task(p_task uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.is_active_user() and private.has_permission('tasks') and exists (
    select 1 from public.tasks t where t.id = p_task and private.manages_department(t.department_id)
  );
$$;

drop policy tasks_read on public.tasks;
create policy tasks_read on public.tasks
  for select to authenticated
  using (
    (select private.is_active_user())
    and (
      ((select private.has_permission('tasks')) and private.manages_department(department_id))
      or private.is_task_assignee(id)
    )
  );

-- New general tasks (repair tasks are covered by "repairs", preventive ones
-- are created by the schedule or by a maintenance manager).
create function private.guard_task_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.kind = 'general'
     and (select auth.uid()) is not null
     and not private.has_permission('tasks') then
    raise exception 'إنشاء المهام يحتاج صلاحية «المهام»' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger tasks_guard_insert
  before insert on public.tasks
  for each row execute function private.guard_task_insert();

-- -----------------------------------------------------------------------------
-- Maintenance: machines and preventive plans need "maintenance"; assigning
-- repairs and rejecting reports need "repairs".
-- -----------------------------------------------------------------------------
create or replace function private.manages_maintenance()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.has_permission('maintenance')
     and (private.is_gm() or coalesce(private.my_role() = 'maintenance_manager', false));
$$;

create or replace function private.is_maintenance_manager()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(private.my_role() in ('maintenance_manager', 'developer'), false)
     and private.has_permission('repairs');
$$;

-- Whoever decides on repairs sees the reports too.
create or replace function private.can_view_fault(p_fault uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.is_active_user() and exists (
    select 1
      from public.fault_reports f
     where f.id = p_fault
       and (
         f.reported_by = (select auth.uid())
         or private.manages_maintenance()
         or private.is_maintenance_manager()
         or private.manages_department(f.reporter_department_id)
         or exists (
           select 1
             from public.tasks t
             join public.task_assignees a on a.task_id = t.id
            where t.fault_report_id = f.id and a.user_id = (select auth.uid())
         )
       )
  );
$$;

-- -----------------------------------------------------------------------------
-- Production: "production".
-- -----------------------------------------------------------------------------
create or replace function private.manages_production()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.has_permission('production')
     and (private.is_gm() or private.is_production_manager());
$$;

create or replace function private.manages_order(p_order uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.has_permission('production') and exists (
    select 1 from public.production_orders o
     where o.id = p_order
       and (private.is_gm()
            or (private.is_production_manager() and private.manages_department(o.department_id)))
  );
$$;

create function private.guard_order_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is not null and not private.manages_production() then
    raise exception 'أوامر الإنتاج تحتاج صلاحية «الإنتاج»' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger production_orders_guard_insert
  before insert on public.production_orders
  for each row execute function private.guard_order_insert();

-- -----------------------------------------------------------------------------
-- Safety: "safety" for types and objections, "record_violations" to record.
-- -----------------------------------------------------------------------------
create or replace function private.is_safety_manager()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.is_active_user()
     and (private.is_gm() or coalesce(private.my_role() = 'hse_manager', false))
     and private.has_permission('safety');
$$;

create or replace function private.can_record_violations()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.is_active_user() and private.has_permission('record_violations');
$$;

-- -----------------------------------------------------------------------------
-- Audit trail and backups: "audit".
-- -----------------------------------------------------------------------------
create or replace function private.require_gm()
returns void
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not private.is_active_user() or not private.is_gm() or not private.has_permission('audit') then
    raise exception 'سجل التدقيق يحتاج صلاحية «سجل التدقيق»' using errcode = '42501';
  end if;
end;
$$;

drop policy backup_runs_read on public.backup_runs;
create policy backup_runs_read on public.backup_runs
  for select to authenticated
  using (
    (select private.is_active_user())
    and (select private.is_gm())
    and (select private.has_permission('audit'))
  );

grant execute on function
  private.permission_roles(public.app_permission),
  private.has_permission(public.app_permission),
  private.manages_teams_of(uuid)
to authenticated;
