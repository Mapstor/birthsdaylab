# dossiers/

One filled dossier per page, created from `_DOSSIER-TEMPLATE.md` BEFORE that page's build prompt is written. This is the mechanism that enforces "verified or omitted" at the page level: the research (with citations) happens first, the dossier captures it, and the build prompt embeds it so CC builds from sourced facts rather than its own training guesses.

Naming: `rarity-hero.md`, `birth-month.md`, `birthday-paradox.md`, `zodiac-aries.md`, etc.

Workflow: research + fill dossier → write build prompt embedding it → CC plans + suggests → review/approve/edit → CC builds → QA Gate → commit.
