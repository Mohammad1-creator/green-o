-- Per-user permissions: a new account holds none until the developer grants
-- them; the role is the most a person may hold.
begin;
select plan(24);

-- Fixtures: developer 1501 · GM without permissions 1502
-- maintenance manager without permissions 1503 (d1) · technician 1504 (d1)
-- safety supervisor without permissions 1505 (d1)
insert into public.departments (id, name) values
  ('00000000-0000-4000-8000-0000000015d1', 'اختبار: قسم الصلاحيات');

do $$
begin
  perform tests.create_user('00000000-0000-4000-8000-000000001501', 'developer', null);
  perform tests.create_user('00000000-0000-4000-8000-000000001502', 'general_manager', null, true, false);
  perform tests.create_user('00000000-0000-4000-8000-000000001503', 'maintenance_manager', '00000000-0000-4000-8000-0000000015d1', true, false);
  perform tests.create_user('00000000-0000-4000-8000-000000001504', 'employee', '00000000-0000-4000-8000-0000000015d1');
  perform tests.create_user('00000000-0000-4000-8000-000000001505', 'hse_supervisor', '00000000-0000-4000-8000-0000000015d1', true, false);
end $$;

-- 1-6: a general manager without permissions can do none of the GM's work
select tests.authenticate_as('00000000-0000-4000-8000-000000001502');
select ok(not private.has_permission('departments'), 'a new general manager starts without permissions');
select throws_ok(
  $$ insert into public.departments (name) values ('اختبار: قسم ممنوع') $$,
  '42501', null,
  'without "departments" they cannot add a department'
);
select throws_ok(
  $$ select public.create_task('اختبار: مهمة ممنوعة', null, null, '00000000-0000-4000-8000-0000000015d1',
       array['00000000-0000-4000-8000-000000001504']::uuid[]) $$,
  '42501', null,
  'without "tasks" they cannot create tasks'
);
select throws_ok(
  $$ select * from public.audit_tables() $$,
  '42501', null,
  'without "audit" they cannot open the audit trail'
);
select is(
  (select count(*)::int from public.employee_details where user_id = '00000000-0000-4000-8000-000000001504'),
  0,
  'without "users" they cannot read staff details'
);
select throws_ok(
  $$ select public.set_user_role('00000000-0000-4000-8000-000000001504', 'maintenance_manager') $$,
  '42501', null,
  'without "roles" they cannot change roles'
);

-- 7-8: only the developer grants, and never to themselves
select throws_ok(
  $$ select public.set_user_permission('00000000-0000-4000-8000-000000001503', 'maintenance', true) $$,
  '42501', 'منح الصلاحيات وسحبها للمبرمج فقط',
  'a general manager cannot grant permissions'
);
reset role; select tests.clear_claims();
select tests.authenticate_as('00000000-0000-4000-8000-000000001501');
select throws_ok(
  $$ select public.set_user_permission('00000000-0000-4000-8000-000000001501', 'audit', false) $$,
  '42501', null,
  'the developer cannot change their own permissions'
);

-- 9-10: the role is the limit
select throws_ok(
  $$ select public.set_user_permission('00000000-0000-4000-8000-000000001502', 'repairs', true) $$,
  'P0001', 'هذه الصلاحية لا تناسب دور المستخدم',
  'a permission the role does not allow cannot be granted'
);
select ok(private.has_permission('repairs'), 'the developer always holds every permission');

-- 11-14: granting takes effect at once
select lives_ok(
  $$ select public.set_user_permission('00000000-0000-4000-8000-000000001502', 'departments', true) $$,
  'the developer grants "departments"'
);
select lives_ok(
  $$ select public.set_user_permission('00000000-0000-4000-8000-000000001502', 'tasks', true) $$,
  'the developer grants "tasks"'
);
reset role; select tests.clear_claims();
select tests.authenticate_as('00000000-0000-4000-8000-000000001502');
select lives_ok(
  $$ insert into public.departments (name) values ('اختبار: قسم مسموح') $$,
  'with "departments" they add a department'
);
select lives_ok(
  $$ select public.create_task('اختبار: مهمة مسموحة', null, null, '00000000-0000-4000-8000-0000000015d1',
       array['00000000-0000-4000-8000-000000001504']::uuid[]) $$,
  'with "tasks" they create a task'
);
reset role; select tests.clear_claims();

-- 15-16: and withdrawing too
select tests.authenticate_as('00000000-0000-4000-8000-000000001501');
select lives_ok(
  $$ select public.set_user_permission('00000000-0000-4000-8000-000000001502', 'tasks', false) $$,
  'the developer withdraws "tasks"'
);
reset role; select tests.clear_claims();
select tests.authenticate_as('00000000-0000-4000-8000-000000001502');
select is(
  (select count(*)::int from public.tasks where title = 'اختبار: مهمة مسموحة'),
  0,
  'without "tasks" they no longer see the department''s tasks'
);
reset role; select tests.clear_claims();

-- 17-19: department managers and supervisors
select tests.authenticate_as('00000000-0000-4000-8000-000000001503');
select throws_ok(
  $$ insert into public.machines (code, name) values ('T15-M', 'اختبار: آلة ممنوعة') $$,
  '42501', null,
  'a maintenance manager without "maintenance" cannot add machines'
);
reset role; select tests.clear_claims();
select tests.authenticate_as('00000000-0000-4000-8000-000000001505');
select ok(not private.can_record_violations(), 'a supervisor without "record_violations" cannot record violations');
reset role; select tests.clear_claims();
select tests.authenticate_as('00000000-0000-4000-8000-000000001501');
select public.set_user_permission('00000000-0000-4000-8000-000000001505', 'record_violations', true);
reset role; select tests.clear_claims();
select tests.authenticate_as('00000000-0000-4000-8000-000000001505');
select ok(private.can_record_violations(), 'once granted, the supervisor records violations');
reset role; select tests.clear_claims();

-- 20-21: a role change drops what the new role does not allow
select tests.authenticate_as('00000000-0000-4000-8000-000000001501');
select public.set_user_permission('00000000-0000-4000-8000-000000001503', 'repairs', true);
select public.set_user_permission('00000000-0000-4000-8000-000000001503', 'users', true);
select public.set_user_role('00000000-0000-4000-8000-000000001503', 'production_manager');
reset role; select tests.clear_claims();
select is(
  (select array_agg(permission::text order by permission) from public.user_permissions
    where user_id = '00000000-0000-4000-8000-000000001503'),
  array['users'],
  'a new role keeps only the permissions it allows'
);
select is(
  (select count(*)::int from public.user_permissions where user_id = '00000000-0000-4000-8000-000000001504'),
  0,
  'employees hold no permissions'
);

-- 22: people see their own permissions, not others'
select tests.authenticate_as('00000000-0000-4000-8000-000000001502');
select is(
  (select count(*)::int from public.user_permissions where user_id <> '00000000-0000-4000-8000-000000001502'),
  0,
  'a general manager does not read other people''s permissions'
);
reset role; select tests.clear_claims();

-- 23: nobody writes the table directly
select tests.authenticate_as('00000000-0000-4000-8000-000000001501');
select throws_ok(
  $$ insert into public.user_permissions (user_id, permission)
     values ('00000000-0000-4000-8000-000000001502', 'settings') $$,
  '42501', null,
  'permissions change only through set_user_permission'
);
reset role; select tests.clear_claims();

-- 24: every grant and withdrawal is audited
select ok(
  (select count(*) from audit.log
    where table_name = 'public.user_permissions'
      and record_id like '00000000-0000-4000-8000-000000001502%') >= 3,
  'grants and withdrawals are in the audit trail'
);

select * from finish();
rollback;
