---
id: SRC-053
type: source
title: Check training dates by rules
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/training-finder/05-check-training-dates-by-rules.md"
captured: 2026-12-31
sha256: cafc2d910039917434d4a5d2228d596043ddabaceaae84b189e26d02346abf6b
captured-pages: ["[[FR-057-check-training-dates-by-rules]]", "[[DT-051-cooperating-provider]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]", "[[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
---

# Check training dates by rules

Story and rule list: atrium checks training dates while providers enter them.

## Closing round
1. What does rule R8 check? → Open, see [[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]].

## Decisions in the opening round
- Certain duplicates are refused, suspicious dates only cause a warning.
- The rules are those of the training dates self-service, R1 to R9. R8 (accreditation) stays open.
- No warning for a provider that lists the same training on the same first day in another format, language or city, and none for two providers with the same online date.
- Rules and warnings are part of the first release.
