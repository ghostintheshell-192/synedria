-- Narrow what a referent may change on their own group.
--
-- "Referent can update group" (00001) gates UPDATE on holding a referent row in
-- group_members, and that part is right. What it does not do is bound the
-- update: it has no explicit WITH CHECK, and Postgres has no column-level RLS
-- for UPDATE at all. A referent calling PostgREST directly can therefore write
-- slug, created_by, status and is_indexable regardless of which fields the edit
-- form chooses to render. Whitelisting in the client would put the guarantee in
-- the one place this project's own rules say it must never live.
--
-- Two changes, addressing two different halves of that:
--   1. an explicit WITH CHECK, so the post-update row must still satisfy the
--      same referent test — a referent cannot hand the group to someone else
--   2. a BEFORE UPDATE trigger freezing the columns that establish identity

-- ---------------------------------------------------------------------------
-- 1. Explicit WITH CHECK
-- ---------------------------------------------------------------------------
-- Postgres falls back to USING when WITH CHECK is absent, so this is not a
-- behaviour change today. It is stated outright because relying on the fallback
-- means the next person to edit USING silently changes what is *writable*, not
-- just what is *visible* — the two should be separately legible.
DROP POLICY IF EXISTS "Referent can update group" ON groups;

CREATE POLICY "Referent can update group"
  ON groups FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_id = groups.id AND user_id = auth.uid() AND role = 'referent'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_id = groups.id AND user_id = auth.uid() AND role = 'referent'
    )
  );

-- ---------------------------------------------------------------------------
-- 2. Freeze identity columns
-- ---------------------------------------------------------------------------
-- slug is frozen because group pages are public and indexable, and because this
-- platform deliberately keeps conversation off-platform: a group link lives in
-- someone's WhatsApp history for months. Renaming a group must not break it.
-- The title can change freely; the URL it was created under is permanent.
--
-- created_by is frozen because rewriting it would let a referent forge the
-- provenance of a group — with one deliberate exception. The FK is
-- ON DELETE SET NULL (00002), and that clause performs a real UPDATE on this
-- table when an account is deleted, firing this very trigger. Rejecting it
-- would make account deletion fail. So a transition *to NULL* is permitted and
-- anything else is not. A referent can therefore erase the creator reference on
-- their own group but never claim it or reassign it, and created_by confers no
-- rights of its own anyway (ADR-005: the referent role lives in group_members).
CREATE OR REPLACE FUNCTION freeze_group_identity()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS DISTINCT FROM OLD.slug THEN
    RAISE EXCEPTION 'group slug is immutable (attempted % -> %)', OLD.slug, NEW.slug
      USING ERRCODE = 'check_violation';
  END IF;

  IF NEW.created_by IS DISTINCT FROM OLD.created_by AND NEW.created_by IS NOT NULL THEN
    RAISE EXCEPTION 'group created_by is immutable except when cleared by account deletion'
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = '';

CREATE TRIGGER freeze_group_identity
  BEFORE UPDATE ON groups
  FOR EACH ROW EXECUTE FUNCTION freeze_group_identity();
