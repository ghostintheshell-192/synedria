# Workflow

## Session Start

At the beginning of every session, before starting any work:

0. **Make sure the journal is there.** Handoffs and Claude's project memory live
   in a private repository of their own, `ghostintheshell-192/synedria-memory`,
   cloned at `.memory-bank/journal/` and ignored by synedria. On a local clone it
   is set up once per machine. In a **cloud session** it is not: attach the
   repository (push access) and clone the handoffs and the memory:

   ```bash
   git clone --filter=blob:none --sparse \
       https://github.com/ghostintheshell-192/synedria-memory .memory-bank/journal
   git -C .memory-bank/journal sparse-checkout set handoffs memory
   ```

1. **Read the latest handoff** in `.memory-bank/journal/handoffs/` (the most recent `.md` file by date in the filename)
2. **Read any linked files** referenced in the handoff
3. **Cross-reference** with `memory/MEMORY.md` for stable project facts. Locally it
   is Claude's own memory directory; in a cloud session it is the copy in
   `.memory-bank/journal/memory/`, refreshed at the end of every local session.

This ensures continuity between sessions.

## Session End

Write the handoff in `.memory-bank/journal/handoffs/` with filename
`YYYY-MM-DD-HHmm-<slug>.md`, then **commit and push the journal**
(`git -C .memory-bank/journal add -A && git -C .memory-bank/journal commit -m "..." && git -C .memory-bank/journal push`).
In a cloud session this is the only way the handoff survives. Locally, also copy
Claude's memory directory into `.memory-bank/journal/memory/` before committing.
Session transcripts are not part of the journal; they stay in
`.memory-bank/sessions/`, local and ignored.

---

## Git Workflow

**Quick reference:**

- `main`: production-ready releases only
- `develop`: default branch for development
- `feature/*`, `fix/*`, `docs/*`, `experiment/*`: task branches

**NEVER work on main directly.**

**Typical workflow:**

```bash
# Start new feature
git checkout develop
git pull origin develop
git checkout -b feature/task-name

# Work and commit
git add <files>
git commit -m "feat: descriptive message"

# Merge when complete
git checkout develop
git merge feature/task-name
git push origin develop
```

## Quick Commands

```bash
# Development server
npm run dev

# Build
npm run build

# Lint
npm run lint

# Type check
npx tsc --noEmit

# Supabase local
npx supabase start
npx supabase db reset
npx supabase test db     # run pgTAP database tests (supabase/tests/)
```

## Investigation & Analysis Workflow

When analyzing tech-debt, bugs, or investigating issues:

1. **Read the issue description** in `tech-debt/`
2. **Read `.development/ARCHITECTURE.md`** for project structure
3. **Read files in logical order** following the architecture
4. **Report findings** with summary and location
