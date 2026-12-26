---
title: "Information architecture of isaqb.org — draft"
date: 2026-12-24
status: draft, for discussion with the atrium POs
based-on: site repository main f46014f (23 Dec 2026), brand guide 1.1, atrium GOAL-002 and GOAL-004
---

# Information architecture of isaqb.org — draft

This draft describes how the new isaqb.org is organised today: its content, groups, labels,
navigation, search and addresses. It then proposes a target structure. It is a starting point
for decisions, not a decision. Everything marked **Proposal** needs the POs.

## 1. What "information architecture" means for a website

The standard reference is Rosenfeld, Morville and Arango, *Information Architecture for the Web
and Beyond* (4th ed., 2015). Their working definition: the combination of **organisation,
labelling, navigation and search systems** of a site. Put simply, IA is the structure behind the
pages. Visual design and the code that renders it are separate concerns.

| System | Question it answers | On isaqb.org |
|---|---|---|
| Organisation | Which content exists, and how is it grouped? | Sections, content types, facets such as level or topic tag |
| Labelling | What do we call each group and link? | Menu labels, page titles, terms like "credit point" |
| Navigation | How do people move between pages? | Header, More panel, footer, breadcrumb, overview pages, cross-links |
| Search | How do people find a page directly? | Site search with live list and results page |

Three distinctions matter for the work ahead:

- **IA is not navigation.** The menu is only the visible part. Below it sit the content model,
  the vocabulary and the metadata. A taxonomy is backstage structure that supports the visible
  navigation ([NN/g](https://www.nngroup.com/articles/ia-study-guide/)).
- **Rooms and doors.** Organisation builds the rooms; navigation adds the doors and windows. A
  bad room is not fixed with more doors.
- **Discover, then test.** Card sorting shows how people group content. Tree testing checks
  whether a proposed structure works, before any visual design
  ([NN/g](https://www.nngroup.com/articles/card-sorting-tree-testing-differences/)).

The usual deliverables, and where this draft covers them:

| Deliverable | Section |
|---|---|
| Audiences and their top tasks | 2 |
| Content inventory | 3 |
| Site map (structure and page hierarchy) | 4 |
| Navigation model | 5 |
| Labels and controlled vocabulary | 6 |
| Content model and metadata | 7 |
| Search | 8 |
| Address rules | 9 |
| Validation plan | 11 |

## 2. Audiences and top tasks

The site's structure follows the people it serves. The core tasks come from
[GOAL-002](../../sys42/spec/wiki/goals/GOAL-002-excellent-usability.md) and
[GOAL-004](../../sys42/spec/wiki/goals/GOAL-004-clear-path-to-certification.md). The other rows
are **proposals**: [ISS-008](../../sys42/spec/wiki/issues/ISS-008-core-tasks-for-alumni-members-and-employers.md)
is still open.

| Audience | Top task | Entry point today | Status |
|---|---|---|---|
| Prospect, new to CPSA | Understand the path to the certificate | Home → levels; Certifications → *Your way* | agreed |
| Prospect | Choose a suitable module | Advanced Level modules (table of 22) | agreed |
| Prospect | Find an accredited training | Trainings → *Find a training* | agreed |
| Prospect with credit points | Register for the Advanced exam | Certifications → CPSA Exams | agreed (GOAL-004 persona) |
| Everyone | Look up a term | More → CPSA Glossary | agreed |
| Everyone | Find a given page, e.g. the CPSA-F exam fee | Search | agreed |
| Training provider (prospective) | Learn how to get accredited | Partners → Become a training provider | proposal |
| Training provider | Update its own profile | Log in | proposal (RDM-002) |
| Academic partner (prospective) | Learn how to join | Partners → Become an academic partner | proposal |
| Alumni | Stay current, meet others | More → News / Blog; About us → Community | proposal |
| Member | Find association matters | Footer → About us | proposal |
| Employer | Understand what a CPSA certificate says | Certifications overview | proposal |
| Press, curious | Who is iSAQB? | Footer → About us | proposal |

What follows from this table:

- The prospect drives the header. That is already the logic of brand guide 1.1, chapter 08:
  "The home page follows the prospect."
- The association topics (members, board, working groups) are real, but they are not what most
  visitors come for. The footer placement of *About us* matches that.

## 3. Content inventory

Counted in the site repository, English unless noted. German counts in brackets.

| Content type | Count | Address pattern | Page pattern (guide 1.1, ch. 08) |
|---|---|---|---|
| Home | 1 | `/` | Home |
| Overview pages (hubs) | 7 | `/certifications/`, `/certifications/cpsa-certifications/`, `/certifications/cpsa-exams/`, `/trainings/`, `/partners/`, `/about/`, `/service/` | Hub |
| Topic pages | ~25 | `/certifications/…`, `/about/…`, `/service/…` | Article |
| Advanced Level module pages | 22 | `/certifications/cpsa-certifications/cpsa-advanced-level/<module>/` | Article with facts table |
| Training provider profiles | 66 | `/isaqbproviders/<slug>/` | Article with facts table |
| Academic partner profiles | 44 | `/partners/academic-partners/<slug>/` | Article with facts table |
| Certification body profiles | 12 | `/partner/<slug>/` | Article with facts table |
| Blog posts | 52 (28) | `/blog/<slug>/` | Article |
| News items | 23 (17) | `/news/<slug>/` | Article |
| FAQ entries | 34 (33) | `/faq/<slug>/`, topics as headings on `/faq/` | List |
| Documents to download | 52 files | `/service/downloads/` + files | List (tables by topic) |
| Training dates | ~590 upcoming (snapshot) | `/trainings/find-a-training/` | Results |
| Utility pages | 8 | `/search/`, `/login/`, `/login/services/`, `/quality/`, `/brand/`, imprint, privacy, trademarks | various |
| Recommended books | 47 imported | no pages | — |

Every address has a language prefix (`/en/…`, `/de/…`, [DR-004](../../sys42/spec/wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md)).
English slugs stay in German ([DR-008](../../sys42/spec/wiki/decisions/DR-008-keep-addresses-in-english-in-every-language.md)).

## 4. Site map

### 4.1 Today

```
Home
├── Certifications                          (Hub, header)
│   ├── Your way to the certificate         (new, path page with planner)
│   ├── CPSA Level Overview                 (Hub)
│   │   ├── Foundation Level
│   │   ├── Advanced Level                  (credit points, final exam)
│   │   └── Advanced Level Modules          (table → 22 module pages)
│   ├── CPSA Exams
│   │   ├── Foundation Level Exam
│   │   └── Advanced Level Exam
│   ├── Certification Bodies                (list → 12 profiles under /partner/)
│   ├── Certified Professionals Directory   (not in any menu; no body text)
│   └── CPSA Online Self-Assessment         (not in any menu; no body text)
├── Trainings                               (Hub, header)
│   ├── Find a training                     (finder)
│   └── Accredited training providers       (list → 66 profiles under /isaqbproviders/)
├── Partners                                (Hub with two partner cards, header)
│   ├── Training providers → list           + Become a training provider
│   └── Academic partners  → list (44)      + Become an academic partner
├── Events                                  (header; one long page)
├── Resources /service/                     (Hub; behind More, label not shown)
│   ├── Contact, Newsletter, Downloads, CPSA Glossary
│   ├── News  (/news/, list + items)
│   └── FAQ   (/faq/, one page with topics + entry pages)
├── Blog (/blog/, list + posts)             (behind More)
├── About us                                (Hub, footer only)
│   ├── Association, Working Groups, Community, Code of Conduct
└── Utility: Search, Log in (+ services), Quality, Brand, Imprint, Privacy, Trademarks, 404
```

### 4.2 Proposed

The changes are small on purpose. The structure was imported from today's site, and its
addresses must keep working ([FR-031](../../sys42/spec/wiki/functional-requirements/FR-031-keep-today-s-page-addresses-urls-working.md)).
The proposal moves labels and links, not addresses.

![Proposed site map: Home leads to four header entries (Certifications, Trainings, Partners, Events) and the More panel; About us and the legal pages are in the footer. Orange tags mark the decisions P1 to P5.](sitemap-proposed.png)

*The diagram is generated by `tools/sitemap.mjs` (`node tools/sitemap.mjs` writes `sitemap-proposed.svg`); the PNG is
that SVG rendered at 2x. The same structure as text:*

```
Home
├── Certifications
│   ├── Your way to the certificate        ← first entry, "start here"
│   ├── Levels                             (was "CPSA Level Overview")
│   │   ├── Foundation Level (CPSA-F)
│   │   └── Advanced Level (CPSA-A)
│   │       └── Modules                    (was "Advanced Level Modules"; grouped by 3 areas of competence)
│   ├── Exams
│   │   ├── Foundation Level exam
│   │   └── Advanced Level exam
│   ├── Certification bodies
│   └── Verify a certificate               ← P5: replaces the empty directory page, or remove
├── Trainings
│   ├── Find a training
│   └── Training providers
├── Partners
│   ├── Training providers   + Become a training provider
│   └── Academic partners    + Become an academic partner
├── Events                                  ← P3: overview with dated entries, or move behind More
├── [More]
│   ├── Help and documents: FAQ · Contact · Downloads · CPSA Glossary
│   └── Stay up to date:    News · Blog · Newsletter
│   └── Log in
└── Footer: About us (Association, Working groups, Community, Code of conduct) · Legal · Brand · Quality
```

Moves in the proposal, each with the reason:

- **P1. "Advanced Level" and its "Modules" become parent and child.** Today they are siblings
  with near-identical labels: "Advanced Level" and "Advanced Level Modules", at routes
  `advanced-level/` and `cpsa-advanced-level/`. The breadcrumb can make the parent visible
  without changing the addresses.
- **P2. Drop the "CPSA" prefix in labels inside the Certifications section.** The section is
  already about CPSA. Keep the codes CPSA-F and CPSA-A as short labels; they are what people
  search for and what certificates say.
- **P3. Events.** It holds a main slot in the header, one of four, but is a single long page
  without dates you can filter. Either give it an overview with dated entries (meetups,
  conferences), or swap it with *Blog/News*. Decide with the visit numbers
  after launch (FR-036).
- **P4. The Resources hub `/service/`.** It exists and has an overview text, but no menu links
  to it: More lists its children directly. Keep the page for the breadcrumb, and retitle it
  "Help and documents" to match the More group it stands for.
- **P5. Empty imported pages.** *Certified Professionals Directory* and *CPSA Online
  Self-Assessment* have titles but no body text, and nothing links to them. Each either gets a
  purpose (an employer task such as "verify a certificate", see ISS-008) or is removed with a
  redirect.

## 5. Navigation model

| Navigation system | What it holds | Rule source |
|---|---|---|
| Global: header bar | Certifications, Trainings, Partners, Events, plain links without drop-downs; More; search; language button | Guide 1.1, ch. 08 |
| Global: More panel | Two groups (Help and documents; Stay up to date) + Log in | Guide 1.1, ch. 08 |
| Global: footer | Association · Service · Partners columns; legal bar with Log in; social links | Guide 1.1, ch. 08; FR-029 |
| Local: overview pages | Intro, a few facts, one "Go here if …" line per entry | Guide 08.6; `src/lib/hub-drafts.ts` |
| Location: breadcrumb | On every page below Home, in the title band | Guide 1.1, ch. 08 |
| Contextual: cross-links | Module → its trainings and curriculum; provider → its trainings; FAQ ↔ topic pages; article → topic tags | FR-038, FR-040 |
| Supplemental: search, glossary, FAQ | Direct access that bypasses the tree | FR-001 ff., DT-031, FR-023 |

What works well:

- **Plain header links to overview pages.** Fewer choices at once, and each overview page
  explains the choices it offers. This was a point in Per Starke's feedback (F14–F17), and it is
  now in the guide.
- **One login entry for every kind of account.**
- **A breadcrumb that follows the content tree, not the URL.** Provider profiles sit under
  Trainings, and certification bodies under Certifications, although their addresses say
  `/isaqbproviders/` and `/partner/`.

Gaps:

- **N1. The Partners section is reached two ways.** "Training providers" appears under Trainings
  and again under Partners. That is fine for the user, but both must be one list at one address.
  Today they already are; keep it that way.
- **N2. No overview text for Partners and Events.** `hub-drafts.ts` covers six hubs. Partners
  uses partner cards by design; Events has no hub at all (see P3).
- **N3. Contextual links are the weakest system.** Proposal: every module page links to "next
  dates for this module" (a finder query); every FAQ answer links to one topic page; every
  topic page lists the two or three FAQ entries about it.
- **N4. Alumni and members have no entry point** beyond News, Blog and Community. This depends
  on ISS-008.

## 6. Labels and vocabulary

Labels should match the words visitors use and the domain terms in the wiki (`DT-…`). One
concept, one label, in the menu, the breadcrumb, the page title and the search groups alike.

| Concept | Label today (varies) | Proposed label (EN) | Note |
|---|---|---|---|
| The level overview | CPSA Level Overview | Levels | P2 |
| Advanced Level modules | Advanced Level Modules / Modules | Modules | P1; DT-011 |
| Training providers | Training Providers / Accredited training providers / isaqbproviders | Training providers | "accredited" in the intro text, not the label; DT-016 |
| Help section | Resources / Service | Help and documents | P4; matches More |
| Exams | CPSA Exams / Examinations (footer) | Exams | footer says "Examinations" |
| Certifications hub in footer | Certification Page | Certifications | same label as header |
| Credit point | used everywhere, no domain term | Credit point | ISS-006 |
| Certification body | licensed / accredited / independent | Certification body | ISS-005 |

German labels come from today's German menu and `content/ui/de.yml`, which is not yet reviewed.
**Proposal:** one controlled vocabulary file (EN + DE per concept), next to the topic-tag list,
used by the menu, the breadcrumb and the search groups. The topic tags (FR-039) already work this
way.

## 7. Content model and metadata

The organisation schemes the site uses, by content type:

| Content type | Organised by | Facets (metadata) |
|---|---|---|
| Training date | task: find a date | level, module, language, format (classroom/online), place, date, provider |
| Module | area of competence | code, credit points per area, curriculum versions (FR-009) |
| Provider / partner / body | alphabet; country | languages, modules accredited, location (map) |
| Blog post | date; topic | topic tag (required, from one list), author |
| News item | date | topic tag (optional) |
| FAQ entry | topic | topic heading on `/faq/` |
| Download | topic | table by topic; curricula and glossary link to public.isaqb.org |

Proposals:

- **M1. Reuse the module codes as a shared key.** One module code (`DDD`, `WEBSEC` …) should tie
  together the module page, its training dates, its curriculum versions, its FAQ entries and the
  articles about it. The blog already carries these codes in the old field `categories`. FR-039
  replaces that field with topic tags, so keep the module codes *as* topic tags where they apply.
- **M2. Give the FAQ topics the same vocabulary as the sections.** Exams, Credit points,
  Trainings, Membership. Then the search can group FAQ hits next to the topic pages they belong
  to.
- **M3. Books.** 47 recommended books are imported, without pages. The literature page was
  replaced by one FAQ entry (decided 17 Dec 2026). Either attach the books to the modules they
  fit, or drop them from the content.

## 8. Search

The site search (FR-001 to FR-008) is already part of the IA: results are grouped by kind of page.
**Proposal:** use the content types of section 3 as the groups, in this order:

1. Pages and modules
2. Trainings
3. FAQ
4. Glossary terms
5. Providers and partners
6. Articles

Use the vocabulary of section 6 as synonyms (FR-006), so "CPSA-A", "Advanced" and "Advanced Level"
lead to the same pages, in both languages.

## 9. Address rules

These rules exist already and the IA builds on them:

- Language prefix on every address (`/en/`, `/de/`), English slugs in every language (DR-004, DR-008).
- Today's addresses keep working; every change goes into `content/redirects.yml` (FR-031, FR-022).
- Short addresses for a few utility pages: `/brand/`, `/quality/`.

Known oddities, inherited and kept for FR-031: `/isaqbproviders/`, `/partner/` for certification
bodies, `/service/` for the help hub, and the pair `advanced-level/` vs `cpsa-advanced-level/`.
They are invisible to users once the breadcrumb and the labels are right (P1, P4). Renaming them
only pays off together with redirects; **not proposed for the launch.**

## 10. Decisions needed

| # | Question | Options | Recommendation |
|---|---|---|---|
| P1 | Nest "Modules" under "Advanced Level"? | nest in breadcrumb and labels / leave as siblings | nest |
| P2 | Drop "CPSA" in section labels? | drop / keep | drop, keep CPSA-F / CPSA-A as codes |
| P3 | What happens to Events in the header? | dated overview / swap with Blog-News / keep as is | dated overview, review with visit numbers |
| P4 | Name of the `/service/` hub | Help and documents / Resources / Service | Help and documents |
| P5 | The two empty pages | give a purpose / remove with redirect | remove for launch, keep "verify a certificate" for ISS-008 |
| M1 | Module codes as topic tags | yes / no | yes |
| M3 | Recommended books | attach to modules / drop | decide with the curriculum WGs |
| V1 | Controlled vocabulary file EN + DE | yes / no | yes, before the German review |

## 11. How to validate

- **Tree test** of the proposed site map, text only, with the core tasks of section 2 as
  questions. For example: "Where would you register for the Advanced Level exam?" or "Where do
  you find what CPSA-F costs?" At least 15 participants per language. This gives the target for
  GOAL-004 an early check: ≥ 80 % name their correct next step.
- **Open card sort** of the More panel and the footer only (about 20 cards). Those are the parts
  with the least certain grouping.
- **After launch:** search queries without results and the visit numbers per section (FR-036)
  show where the structure fails.

## Sources

- L. Rosenfeld, P. Morville, J. Arango: *Information Architecture for the Web and Beyond*,
  4th ed., O'Reilly 2015. Chapter 1 of an earlier edition:
  [Defining Information Architecture](https://oreilly.com/library/view/information-architecture-for/0596527349/ch01.html)
- Wikipedia: [Information architecture](https://en.wikipedia.org/wiki/Information_architecture)
- NN/g: [Information Architecture Study Guide](https://www.nngroup.com/articles/ia-study-guide/)
- NN/g: [Card Sorting vs. Tree Testing](https://www.nngroup.com/articles/card-sorting-tree-testing-differences/)
- iSAQB brand guide 1.1, chapter 08 (header, More, page patterns, overview pages)
- isaqb.org site repository: `content/`, `src/lib/site.ts`, `src/lib/hub-drafts.ts`, `src/layouts/Layout.astro`
- atrium wiki: GOAL-002, GOAL-004, ISS-005, ISS-006, ISS-008, DR-004, DR-008, FR-009, FR-031, FR-036, FR-038, FR-039
