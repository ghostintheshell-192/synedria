-- Regression for migration 00013_restrict_group_updates.
--
-- Before 00013, "Referent can update group" gated UPDATE on the referent role
-- and stopped there. Since Postgres has no column-level RLS for UPDATE, a
-- referent hitting PostgREST directly could rewrite slug (breaking every public
-- link ever shared for that group) or created_by (forging provenance), no
-- matter what the edit form rendered.
--
-- This pins the boundary from both sides: the edit flow the referent is
-- supposed to have still works, the two escalation paths are closed, and the
-- one exemption the freeze needs in order not to break account deletion is
-- exercised rather than assumed.

begin;
select plan(7);

-- ---------------------------------------------------------------------------
-- Fixtures (superuser role here => RLS bypassed while we set the stage)
-- ---------------------------------------------------------------------------

-- Inserting into auth.users fires handle_new_user(), which creates the matching
-- profiles row, so the groups.created_by FK is satisfied for free.
insert into auth.users (id, aud, role, email, raw_user_meta_data)
values
  ('11111111-1111-1111-1111-111111111111', 'authenticated', 'authenticated',
   'referent@test.local', '{"full_name":"Referent"}'),
  ('22222222-2222-2222-2222-222222222222', 'authenticated', 'authenticated',
   'member@test.local', '{"full_name":"Member"}');

insert into groups (id, name, slug, skill_tag, objective, city, preferred_format,
                    entry_mode, status, created_by)
values
  ('33333333-3333-3333-3333-333333333333', 'Study Group', 'study-group',
   'rust', 'Learn Rust', 'Milano', 'in_person',
   'approval', 'open', '11111111-1111-1111-1111-111111111111');

insert into group_members (group_id, user_id, role)
values
  ('33333333-3333-3333-3333-333333333333',
   '11111111-1111-1111-1111-111111111111', 'referent'),
  ('33333333-3333-3333-3333-333333333333',
   '22222222-2222-2222-2222-222222222222', 'member');

-- ---------------------------------------------------------------------------
-- Become the referent: the person the edit flow exists for.
-- ---------------------------------------------------------------------------
set local role authenticated;
set local request.jwt.claims to '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';

select is(
  auth.uid(),
  '11111111-1111-1111-1111-111111111111'::uuid,
  'auth.uid() reflects the impersonated referent'
);

-- (1) The legitimate edit still works. Doubles as a grant check: if the
--     authenticated role lacked UPDATE on groups, this would fail loudly.
select lives_ok(
  $$ update groups set objective = 'Learn Rust properly', city = 'Torino'
     where id = '33333333-3333-3333-3333-333333333333' $$,
  'referent may edit their own group'
);

select is(
  (select city from groups where id = '33333333-3333-3333-3333-333333333333'),
  'Torino',
  'the edit actually landed (not an RLS-filtered no-op)'
);

-- (2) slug is frozen: renaming a group must never break links shared off-platform.
select throws_like(
  $$ update groups set slug = 'renamed-group'
     where id = '33333333-3333-3333-3333-333333333333' $$,
  '%slug is immutable%',
  'referent cannot change the slug'
);

-- (3) created_by cannot be reassigned to someone else.
select throws_like(
  $$ update groups set created_by = '22222222-2222-2222-2222-222222222222'
     where id = '33333333-3333-3333-3333-333333333333' $$,
  '%created_by is immutable%',
  'referent cannot reassign created_by'
);

-- (4) A plain member is filtered out by the UPDATE policy. RLS makes this a
--     silent no-op rather than an error — which is precisely why the assertion
--     reads the row back instead of trusting the statement to complain.
set local request.jwt.claims to '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}';

update groups set objective = 'Hijacked'
where id = '33333333-3333-3333-3333-333333333333';

select is(
  (select objective from groups where id = '33333333-3333-3333-3333-333333333333'),
  'Learn Rust properly',
  'non-referent member cannot edit the group'
);

-- (5) The one exemption: clearing created_by must stay allowed. The FK is
--     ON DELETE SET NULL (00002), so deleting an account issues exactly this
--     update against every group they created. A freeze without this carve-out
--     would make account deletion fail — GDPR erasure blocked by a guard rail.
set local request.jwt.claims to '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';

select lives_ok(
  $$ update groups set created_by = null
     where id = '33333333-3333-3333-3333-333333333333' $$,
  'created_by may be cleared, so ON DELETE SET NULL still works'
);

reset role;  -- pgTAP bookkeeping runs as superuser again
select * from finish();
rollback;
