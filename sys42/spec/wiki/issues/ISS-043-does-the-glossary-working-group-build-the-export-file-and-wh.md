---
id: ISS-043
type: issue
title: Does the glossary working group build the export file, and where is it published?
status: open
created: 2026-12-28
updated: 2026-12-28
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[EIF-010-glossary-repository]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[RDM-008-glossary-pages-and-glossary-graph]]", "[[BB-001-glossary]]", "[[STK-015-glossary-working-group]]", "[[DT-049-glossary-topic]]", "[[EIF-009-curriculum-repositories]]", "[[EIF-001-public-isaqb-org]]"]
tags: [issue]
severity: major
kind: question
category: architecture
raised-by: agent
owner: "[[STK-015-glossary-working-group]]"
resolved: null
---

# Does the glossary working group build the export file, and where is it published?

**What's unresolved.** Two points that the [[STK-015-glossary-working-group|glossary working group]] decides:

1. Does it build the export file `glossary.json` with every release of the glossary?
2. Where does a release publish the file?

**Affects.** [[EIF-010-glossary-repository|EIF-010]], [[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo|DR-010]], [[FR-049-glossary-of-software-architecture-terms-on-the-site|FR-049]] and its stories, [[BB-001-glossary|BB-001]], [[RDM-008-glossary-pages-and-glossary-graph|RDM-008]]

**Context / evidence.** From [[SRC-047-glossary-and-glossary-graph-on-isaqb-org|SRC-047]]:
- atrium reads the export file at every build. Without the file, no page of the glossary can be built.
- The glossary repository has no script yet that builds the file.
- The file names a [[DT-049-glossary-topic|glossary topic]] for every term. The eight topics are a proposal that the working group has not decided.
- atrium reads the curricula from the releases of their repositories on GitHub ([[EIF-009-curriculum-repositories|EIF-009]]).

**Options.** For the second point:
1. A file of the release on GitHub: the way atrium already reads the curricula. [[EIF-001-public-isaqb-org|public.isaqb.org]] stays the place for files that atrium only links to. Recommended in the closing round of SRC-047.
2. Next to the HTML file on public.isaqb.org: one place for everything a release publishes, but a second way of reading for the site build.

**Resolution.**
