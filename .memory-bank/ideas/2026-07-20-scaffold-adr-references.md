---
captured: 2026-07-20
status: parked
context: "sessione tech-debt; emerso mentre si documentava db-check.sh nei commenti che citano ADR-012"
tags: [scaffold, dev-dash, adr, documentation]
---

# I file dello scaffold citano la numerazione ADR di dev-dash

Gli entry point in `.development/automation/`, gli hook e i due workflow CI di
synedria citano "ADR-012" come fonte del loro contratto. Quell'ADR non esiste
qui — synedria è ferma a 005. Vive in dev-dash
(`012-codebase-agnostic-automation.md`) ed è arrivato col commit `787e31b`
(2026-07-05) che ha importato lo scaffold.

Il gap 006-011 **non è un problema**: quei numeri non sono citati da nessuna
parte. Il dangling è uno solo, ripetuto in 12 file.

## Perché merita attenzione

Non è una svista di synedria ma una proprietà dello scaffold. dev-dash è la
fonte di verità formalizzata (suo ADR-013, `Impact: critical`), quindi **ogni
progetto generato da quello scaffold nasce con lo stesso riferimento rotto**.
Correggerlo in synedria curerebbe il sintomo nel posto sbagliato e lascerebbe il
prossimo progetto a ereditarlo identico.

C'è anche un aspetto di leggibilità per terzi: un collaboratore che clona
synedria legge "ADR-012" nei commenti, cerca la decisione, non la trova, e non
ha modo di capire che appartiene a un altro repo.

## Prossimo passo minimo

In `dev-dash`, in `rsrc/project-scaffold/`, sostituire nei commenti il
riferimento numerico con il nome del contratto (es. "standard automation entry
point contract"), tenendo il rimando ad ADR-012 solo nei file che restano dentro
dev-dash. Poi propagare ai progetti già scaffoldati, synedria inclusa.

Da valutare insieme: se ADR-015 (scaffold templating) e ADR-016 (versioning
git-managed dello scaffold) prevedano già un meccanismo di sostituzione, nel
qual caso il rimando corretto potrebbe diventare una variabile di template
invece di una stringa fissa.
