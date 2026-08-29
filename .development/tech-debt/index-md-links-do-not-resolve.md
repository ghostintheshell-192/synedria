---
type: bug
priority: low
status: open
discovered: 2026-08-29
related: []
related_decision: null
---

# INDEX.md links do not resolve, and will break harder on Windows

## Problem

One link in the generated `.development/INDEX.md` points at a file that does not
exist (`docs/README.md`), and a second failure mode is latent: the generator
emits Windows path separators when run on Windows, which breaks every link it
writes.

## Analysis

Two independent defects in `.development/scripts/generate-index.py`.

**1. Platform path separator.** `scan_directory()` stores `str(rel_path)` and
`str(rel_path.parent)`. `str()` on a `Path` renders the *platform* separator, so
a run on Windows writes link targets like `specs\implemented\x.md` — broken as
markdown, and also breaking the folder ordering in `generate_index()`, which
splits the key on `"/"`.

This has not bitten this repo: every index here was generated on Linux, so the
file currently holds zero backslashes. Dormant, not absent. In `government-feed`
an index regenerated from Windows on 2026-08-05 left 80 of its 87 links
unresolvable, and the breakage is invisible until someone clicks through.

**2. The `docs/` section is relative to the wrong root.** `generate_index()`
calls `scan_directory(DOCS_DIR, PROJECT_ROOT)`, so those entries are relative to
the project root — but `INDEX.md` lives in `.development/`, so `docs/README.md`
resolves to `.development/docs/README.md`, which does not exist. This is the one
broken link above.

## Possible Solutions

- **Option A**: Port the patch already applied in the sibling repos —
  `as_posix()` for both stored path strings, and a `prefix="../"` argument on
  `format_file_entry()` applied to the `docs/` section only.
- **Option B**: Compute every path relative to `INDEX.md`'s own directory with
  `os.path.relpath(...).replace(os.sep, "/")`, dropping the prefix argument.
  Conceptually tidier, but a larger change to the scan signature and it
  re-introduces a separator conversion to get wrong.

## Recommended Approach

Option A. The identical patch is already committed in three sibling repos and in
the scaffold itself, so porting it keeps every copy of this generator converging
rather than diverging:

| repo | commit |
| ---- | ------ |
| `government-feed` | `0564046` |
| `dev-dash` + `rsrc/project-scaffold/` | `2196d6f` |
| `raid-sandbox` | `bbff2ca` |

The scaffold copy is fixed, so new projects no longer inherit either defect —
this repo predates that fix.

## Notes

Deferred on 2026-08-29 only because `develop` had a feature in flight at the
time (group edit form, migration `00013`, RLS tests) and this was not worth
interleaving with it. The change itself is a few lines in one file and touches
nothing that feature touches.

Verify by regenerating and then walking every link target to confirm it exists:
all 38 unique targets should resolve, and the file should contain no
backslashes.

## Related Documentation

- **Code Locations**: `.development/scripts/generate-index.py` —
  `scan_directory()` (the two `str()` calls) and `generate_index()` (the
  `DOCS_DIR.exists()` block)
