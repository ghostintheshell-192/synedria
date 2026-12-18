Create a session handoff file in `.memory-bank/journal/handoffs/` with format: `YYYY-MM-DD-HHmm-brief-title-slug.md`

Include:
- What was done this session
- Key decisions made
- What's next
- Any blockers or open questions

Then copy Claude's project memory (`~/.claude/projects/-data-repos-synedria/memory/`)
into `.memory-bank/journal/memory/` and commit and push the journal
(`git -C .memory-bank/journal`). See "Session End" in `.claude/rules/workflow.md`.
