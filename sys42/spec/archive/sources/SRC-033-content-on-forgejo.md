---
id: SRC-033
type: source
title: Content on Forgejo
status: captured
created: 2026-12-17
updated: 2026-12-17
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/content-on-forgejo.md"
captured: 2026-12-17
sha256: 2996cba420cd56d13613e3cc26de157bc7be0c1a26e372513c071c6337dff5b1
captured-pages: ["[[DT-039-site-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]"]
---

# Content on Forgejo

One-line note that the repository holding the isaqb.org content is on iSAQB's Forgejo.

## Closing round
No questions remained after the opening round.

## Decisions in the opening round
- The note means the same repository as [[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]; it restates it in the old wording.
- The site repository is at https://forgejo.isaqb.org/atrium/isaqb.org-site, in the `atrium` organization: the move away from the personal account is done.
- The data captured from the current isaqb.org with wget and curl lives in a separate, temporary repository, https://forgejo.isaqb.org/atrium/isaqb-org-site-content-for-migration. The capture scripts run again before the final migration; afterwards the repository is kept for history only. It is tracked in [GitHub issue #35](https://github.com/isaqb-org/atrium/issues/35), not in the wiki.
- The term stays "site repository", used consistently; "content repository" remains only a former name.
- Access is unchanged after the move: anyone with an account on forgejo.isaqb.org can read the site repository, only the site maintainers can write.
