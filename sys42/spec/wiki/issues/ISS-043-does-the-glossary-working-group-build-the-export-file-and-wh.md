---
id: ISS-043
type: issue
title: Does the glossary working group build the export file, and where is it published?
status: open
created: 2026-12-28
updated: 2027-01-02
sources: ["[[SRC-047-glossary-and-glossary-graph-on-isaqb-org]]"]
related: ["[[EIF-010-glossary-repository]]", "[[DR-010-build-the-glossary-pages-from-an-export-of-the-glossary-repo]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]", "[[RDM-008-glossary-pages-and-glossary-graph]]", "[[BB-001-glossary]]", "[[STK-015-glossary-working-group]]", "[[DT-049-glossary-topic]]", "[[EIF-009-curriculum-repositories]]", "[[EIF-001-public-isaqb-org]]", "[[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its]]"]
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

From the build of the glossary repository, read on 2026-12-28 ([glossary issue 275](https://github.com/isaqb-org/glossary/issues/275)):
- The glossary is built by iSAQB's shared curriculum builder and a shared workflow. Its one hook of its own is a script that reads all term files before every build.
- On a release, the shared workflow publishes the whole build folder on public.isaqb.org and packs it into the zip file of the release. A file that the hook writes into the build folder is published at `https://public.isaqb.org/glossary/glossary.json`, without a change to the shared workflow.
- A file of its own on the GitHub release needs a change to the shared workflow, which names the files of a release.

[Pull request 285 of the glossary repository](https://github.com/isaqb-org/glossary/pull/285) lets the build hook write the export file. The file also holds the pictures of the definitions ([[DR-015-serve-the-pictures-of-glossary-definitions-from-the-site-its|DR-015]]). The pull request was open on 2027-01-02.

**Options.** For the second point:
1. A file of the release on GitHub: the way atrium already reads the curricula. [[EIF-001-public-isaqb-org|public.isaqb.org]] stays the place for files that atrium only links to. Recommended in the closing round of SRC-047, before the build was read. It needs a change to the shared workflow of all curricula.
2. Next to the HTML file on public.isaqb.org: one place for everything a release publishes, and an address that stays the same from release to release. The site build reads it without the GitHub API. It needs no change outside the glossary repository.

**Proposal.** The glossary's own build hook writes the export file with every release, and the release publishes it on public.isaqb.org (option 2). Glossary issue 275 puts this to the working group, with the structure of the file. If the group agrees, [[EIF-001-public-isaqb-org|EIF-001]] and [[EIF-010-glossary-repository|EIF-010]] say that atrium reads this one file from public.isaqb.org at build time.

**Resolution.**
