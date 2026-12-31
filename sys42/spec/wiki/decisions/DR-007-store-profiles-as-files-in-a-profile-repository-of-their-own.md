---
id: DR-007
type: decision-record
title: Store profiles as files in a profile repository of their own
status: deprecated
created: 2026-12-17
updated: 2026-12-31
sources: ["[[SRC-034-provider-and-academic-partner-profile-self-service]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[DT-044-profile-repository]]", "[[DT-039-site-repository]]", "[[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[DT-029-admin-apps]]", "[[FR-026-copy-ldap-data-into-the-profiles]]", "[[ISS-040-where-are-member-profiles-stored]]"]
tags: [decision-record]
aliases: []
kind: architecture
decided: 2026-12-17
decision-makers: ["product owner"]
consulted: []
informed: []
drivers: ["[[FR-011-provider-profile-maintenance]]", "[[FR-024-academic-partner-profile-maintenance]]", "[[QR-005-the-public-site-works-without-the-admin-app]]", "[[QR-008-profile-data-never-breaks-the-site-build]]", "[[QR-009-every-profile-change-is-traceable]]", "[[GOAL-008-low-cost-of-ownership]]"]
amends: []
superseded-by: ["[[DR-012-keep-organisation-profiles-in-sqlite]]"]
---

# Store profiles as files in a profile repository of their own

> follows [[MADR]]

> [!note] Replaced by [[DR-012-keep-organisation-profiles-in-sqlite|DR-012]].

## Context and Problem Statement

atrium keeps the profiles of 100 to 500 training providers and academic partners. Each changes its profile about once a year. The site is built with Astro from the [[DT-039-site-repository|site repository]] on iSAQB's Forgejo ([[DR-002-build-the-isaqb-org-site-with-astro|DR-002]], [[CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo|CON-002]]). Where are the profiles stored?

## Decision Drivers

- Few records and very rare changes: a database server would be overkill ([[GOAL-008-low-cost-of-ownership|GOAL-008]]).
- Every change must be traceable and revertible ([[QR-009-every-profile-change-is-traceable|QR-009]]).
- The public site must not depend on the admin app ([[QR-005-the-public-site-works-without-the-admin-app|QR-005]]).
- The admin app should be able to write profiles and nothing else.

## Considered Options

1. A database behind the admin app.
2. Files in the [[DT-039-site-repository|site repository]], as an Astro content collection.
3. Files in a [[DT-044-profile-repository|profile repository]] of their own on iSAQB's Forgejo, read by the site build.

## Decision Outcome

Chosen option: **3, a profile repository of its own**, because write access, read access and the deletion of a profile from history can then be set for profiles alone, without touching the site.

### Consequences

- Good: the admin app can write profiles, but not the site's templates or build.
- Good: read access to profiles can differ from the site repository's: only the members of the atrium organisation on Forgejo, the operators, the site build and invited collaborators read it.
- Good: a profile deleted on request can be removed from the history without rewriting the site's history.
- Good: Git provides the history, the backup and the revert of every change; no database to run.
- Bad: the site build checks out a second repository, and a change there must start a site build.
- Bad: the rules for profile data must be shared between the admin app, the profile repository and the site build ([[QR-008-profile-data-never-breaks-the-site-build|QR-008]]).

## Pros and Cons of the Options

| | 2: in the site repository | 3: profile repository of its own |
|---|---|---|
| Astro | plain content collection | checkout step in the build, then the same content collection |
| Build start | automatic on every merge | a change must start the site build |
| Rules for the data | one place | shared between both repositories |
| Admin app's write access | the whole site | profiles only |
| Read access | everyone who can read the site repository | set separately |
| Deleting a profile from history | rewrites the site's history | rewrites only the profile repository |
| Other readers of the data | coupled to the site | can read the profile repository directly |

Option 1 was ruled out by the number of records and changes.

## More Information

Decided in the opening round of [[SRC-034-provider-and-academic-partner-profile-self-service#Decisions in the opening round|SRC-034]].
