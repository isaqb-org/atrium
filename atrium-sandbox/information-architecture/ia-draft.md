---
title: "Information architecture of isaqb.org — draft"
date: 2026-12-26
status: WIP from the atrium POs
based-on: site repository main f46014f (23 Dec 2026), brand guide 1.3, atrium GOAL-002 and GOAL-004
---

# Proposal for an Information Architecture of isaqb.org

This proposal describes how the new isaqb.org shall be organised: its content, groups, labels,
navigation, search and addresses, with a target structure. 

It's work in progress, major changes need the atrium POs.

## 1. What "information architecture" means for a website

The information architecture (IA) is the structure behind the pages, the combination of **organisation,
labelling, navigation and search systems**. 
Visual design and the code that renders it are separate concerns, see [[Wikipedia-IA]](#ref-wikipedia).

This notion of IA follows Rosenfeld, Morville and Arango, see [[Rosenfeld+2015]](#ref-rosenfeld2015).


| System | Question it answers | On isaqb.org |
|---|---|---|
| Organisation | Which content exists, and how is it grouped? | Sections, content types, facets such as level or topic tag |
| Labelling | What do we call each group and link? | Menu labels, page titles, terms like "credit point" |
| Navigation | How do people move between pages? | Header, More panel, footer, breadcrumb, overview pages, cross-links |
| Search | How do people find a page directly? | Site search with live list and results page |

IA does more than pure navigation: Menus are only the visible part. 
Below it sit the content model, the vocabulary and the metadata. 
That taxonomy is backstage structure that supports the visible navigation, see [[NNg-IA]](#ref-nng-ia).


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
| Training provider | Maintain its training dates | Log in → *Training dates maintenance* | agreed ([FR-034](../../sys42/spec/wiki/functional-requirements/FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live.md)) |
| Training dates admin | Clear up dubious training dates of all providers | Log in → *Training dates maintenance* | agreed ([FR-058](../../sys42/spec/wiki/functional-requirements/FR-058-clear-up-dubious-training-dates.md)) |
| Academic partner (prospective) | Learn how to join | Partners → Become an academic partner | proposal |
| Alumni | Stay current, meet others | More → News / Blog; About us → Community | proposal |
| Member | Find association matters | Footer → About us | proposal |
| Employer | Understand what a CPSA certificate says | Certifications overview | proposal |
| Press, curious | Who is iSAQB? | Footer → About us | proposal |

What follows from this table:

- The prospect drives the header. That is the logic of chapter 08 of the brand guide, see
  [[Brandguide]](#ref-brandguide): "The home page follows the prospect."
- The association topics (members, board, working groups) are real, but they are not what most
  visitors come for. The footer placement of *About us* matches that.

## 3. Content inventory

Counted in the site repository, English unless noted. German counts in brackets.

| Content type | Count | Address pattern | Page pattern ([[Brandguide]](#ref-brandguide), ch. 08) |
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
| Training dates | ~590 upcoming (snapshot) | `/trainings/find-a-training/`, no page per date ([FR-053](../../sys42/spec/wiki/functional-requirements/FR-053-find-an-accredited-training.md)) | Results |
| Utility pages | 8 | `/search/`, `/login/`, `/login/services/`, `/quality/`, `/brand/`, imprint, privacy, trademarks | various |
| External: service status | 1 | `https://status.isaqb.org`, linked from the footer bar | outside the site |


Every address has a language prefix (`/en/…`, `/de/…`, [DR-004](../../sys42/spec/wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md)).
English slugs stay in German ([DR-008](../../sys42/spec/wiki/decisions/DR-008-keep-addresses-in-english-in-every-language.md)).

## 4. Site map

![Site map: Home leads to four header entries (Certifications, Trainings, Partners, Events) and the More panel; About us, the legal pages, Status and Log in are in the footer. Orange tags mark the open decisions P1 to P5.](sitemap.svg)

*`sitemap.svg` is generated by `tools/sitemap.mjs`: run `node tools/sitemap.mjs` in this folder. Change the
structure there, not in the SVG. Its labels are those of `content/vocabulary.yml` (section 6).*

The structure keeps the addresses of the 2026 site ([FR-031](../../sys42/spec/wiki/functional-requirements/FR-031-keep-today-s-page-addresses-urls-working.md)):
it moves labels and links, not addresses. The orange tags mark the decisions that are still open:

- **P1. "Advanced Level" and its "Modules" become parent and child** ([atrium#86](https://github.com/isaqb-org/atrium/issues/86)).
  Today they are siblings with near-identical labels, at routes `advanced-level/` and
  `cpsa-advanced-level/`. The breadcrumb makes the parent visible without changing the addresses.
- **P2. The "CPSA" prefix in labels inside the Certifications section** ([atrium#87](https://github.com/isaqb-org/atrium/issues/87)).
  The codes CPSA-F and CPSA-A stay as short labels; they are what people search for and what
  certificates say.
- **P3. Events** ([atrium#88](https://github.com/isaqb-org/atrium/issues/88)). It holds one of four header slots, but is a single
  long page without dates to filter. Either it gets an overview with dated entries (meetups,
  conferences), or it swaps with *Blog/News*, decided with the visit numbers after launch (FR-036).
- **P4. The help hub `/service/`** ([atrium#89](https://github.com/isaqb-org/atrium/issues/89)). No menu links to it: More lists its
  children directly. The page stays for the breadcrumb, titled "Help and documents" like its More group.
- **P5. Empty imported pages** ([atrium#90](https://github.com/isaqb-org/atrium/issues/90)). *Certified Professionals Directory* and
  *CPSA Online Self-Assessment* have titles but no body text, and nothing links to them. Each either
  gets a purpose (an employer task such as "verify a certificate", see ISS-008) or is removed with a
  redirect.

## 5. Navigation model

| Navigation system | What it holds | Rule source |
|---|---|---|
| Global: header bar | Certifications, Trainings, Partners, Events, plain links without drop-downs; More; search; language button | [[Brandguide]](#ref-brandguide), ch. 08 |
| Global: More panel | Two groups (Help and documents; Stay up to date) + Log in | [[Brandguide]](#ref-brandguide), ch. 08 |
| Global: footer | Association · Service · Partners columns; legal bar with Status (external, `https://status.isaqb.org`) left of Log in; social links | [[Brandguide]](#ref-brandguide), ch. 08; FR-029 |
| Local: overview pages | Intro, a few facts, one "Go here if …" line per entry | [[Brandguide]](#ref-brandguide), 08.6; `src/lib/hub-drafts.ts` |
| Location: breadcrumb | On every page below Home, in the title band | [[Brandguide]](#ref-brandguide), ch. 08 |
| Contextual: cross-links | Module → its trainings and curriculum; provider → its trainings; training finder → provider page, and without a match → module page and list of providers; FAQ ↔ topic pages; article → topic tags | FR-038, FR-040, [FR-053](../../sys42/spec/wiki/functional-requirements/FR-053-find-an-accredited-training.md) |
| Supplemental: search, glossary, FAQ | Direct access that bypasses the tree | FR-001 ff., DT-031, FR-023 |

What works well:

- **Plain header links to overview pages.** Fewer choices at once, and each overview page
  explains the choices it offers. This was a point in Per Starke's feedback (F14–F17), and it is
  now in the guide.
- **One login entry for every kind of account.**
- **A breadcrumb that follows the content tree, not the URL.** Provider profiles sit under
  Trainings, and certification bodies under Certifications, although their addresses say
  `/isaqbproviders/` and `/partner/`.

To be done:

- **N1. Overview texts for Partners and Events.** `hub-drafts.ts` covers six overview pages.
  Partners uses partner cards by design; Events has no overview page at all (see P3).
  ([atrium#112](https://github.com/isaqb-org/atrium/issues/112), [site#58](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/58))
- **N2. Contextual links.** Every module page links to the next dates for this module (a query of
  the training finder); every FAQ answer links to one topic page; every topic page lists the two
  or three FAQ entries about it. ([atrium#113](https://github.com/isaqb-org/atrium/issues/113), [site#59](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/59))
- **N3. Entry points for alumni and members** beyond News, Blog and Community. They depend on
  ISS-008. ([atrium#114](https://github.com/isaqb-org/atrium/issues/114), [site#60](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/60))

## 6. Labels and vocabulary

Labels match the words visitors use and the domain terms of the atrium wiki (`DT-…`).

- **One concept, one label**, in the menu, the footer, the breadcrumb, the page title and the
  groups of the search results.
- **One source.** `content/vocabulary.yml` in the site repository holds every label, in English and
  German, under a key that never changes ([atrium#93](https://github.com/isaqb-org/atrium/issues/93), decided 26 Dec 2026).
  `content/navigation.yml` arranges the keys into header, More panel and footer. The build stops
  when the title of a page in the menu differs from its label.
- **Spelling.** Sentence case, no "®". Each content type also has a singular, for single search hits.
- **Aliases.** Each concept may carry aliases per language. The search uses them (section 8).
- **A new label** gets its key and both languages in `content/vocabulary.yml` first, then it is used.

The labels of the main concepts:

| Concept | Key | English | German |
|---|---|---|---|
| Certifications section | `certifications` | Certifications | Zertifizierungen |
| Path page | `your-way` | Your way to the certificate | Ihr Weg zum Zertifikat |
| Level overview | `levels` | Levels | Level |
| Advanced Level modules | `modules` | Modules | Module |
| Exams | `exams` | CPSA Examinations | CPSA-Prüfungen |
| Certification bodies | `certification-bodies` | Certification bodies | Zertifizierungsstellen |
| Trainings section | `trainings` | Trainings | Trainings |
| Training finder | `find-a-training` | Find a CPSA training | CPSA-Training finden |
| Training providers | `training-providers` | Training providers | Trainingsanbieter |
| Partners section | `partners` | Partners | Partner |
| Academic partners | `academic-partners` | Academic partners | Akademische Partner |
| Events | `events` | Events | Events |
| Help section (`/service/`) | `help` | Help and documents | Hilfe und Dokumente |
| News, blog, newsletter group | `stay-up-to-date` | Stay up to date | Auf dem Laufenden bleiben |
| Glossary | `glossary` | CPSA glossary | CPSA-Glossar |
| About us | `about` | About us | Über uns |
| Login | `log-in` | Log in | Anmelden |

The tile after the login where providers and training dates admins maintain the training dates is
called "Training dates maintenance", in German "Pflege der Trainingstermine" ([FR-033](../../sys42/spec/wiki/functional-requirements/FR-033-show-the-services-an-account-may-use.md)).

> **Open, to be fixed as soon as possible** ([site#62](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/62)). Four points in atrium still
> touch labels: the "CPSA" prefix ([atrium#87](https://github.com/isaqb-org/atrium/issues/87), "Levels" next to "CPSA Examinations"),
> the term for credit point (ISS-006), Modules under Advanced Level ([atrium#86](https://github.com/isaqb-org/atrium/issues/86)) and the
> name of the help hub ([atrium#89](https://github.com/isaqb-org/atrium/issues/89)). Until they are decided, `content/vocabulary.yml`
> as it stands applies.

## 7. Content model and metadata

The organisation schemes the site uses, by content type:

| Content type | Organised by | Facets (metadata) |
|---|---|---|
| Training date | task: find a date | level, module, training format (classroom, online, hybrid; eLearning later), language, country, city, month, provider ([FR-053](../../sys42/spec/wiki/functional-requirements/FR-053-find-an-accredited-training.md)) |
| Module | area of competence | code, credit points per area, curriculum versions (FR-009) |
| Provider / partner / body | alphabet; country | languages, modules accredited, location (map) |
| Blog post | date; topic | topic tag (required, from one list), author |
| News item | date | topic tag (optional) |
| FAQ entry | topic | topic heading on `/faq/` |
| Download | topic | table by topic; curricula and glossary link to public.isaqb.org |

**No books, no literature list.** The site has no book pages and no list of recommended
literature. Each iSAQB curriculum keeps a detailed reference list of its own. The FAQ entry
*Which books should I read?* points there, with the
[Foundation Level curriculum](https://public.isaqb.org/curriculum-foundation/) as its example
(decided 30 Dec 2026, [atrium#92](https://github.com/isaqb-org/atrium/issues/92)).

Proposals:

- **M1. Reuse the module codes as a shared key.** One module code (`DDD`, `WEBSEC` …) should tie
  together the module page, its training dates, its curriculum versions, its FAQ entries and the
  articles about it. The blog already carries these codes in the old field `categories`. FR-039
  replaces that field with topic tags, so keep the module codes *as* topic tags where they apply.
- **M2. Give the FAQ topics the same vocabulary as the sections.** Exams, Credit points,
  Trainings, Membership. Then the search can group FAQ hits next to the topic pages they belong
  to.

## 8. Search

Search is a main way into the site, of equal rank with the navigation. It is first class:
fuzzy, incremental, grouped by content type, and fed by the vocabulary. The requirements are
FR-001 to FR-008 and QR-001; [atrium#115](https://github.com/isaqb-org/atrium/issues/115) and [site#61](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/61) detail them.

- **Scope.** Every public page in the visitor's language: titles, headings and body text, FAQ
  answers, module pages (code, name, areas of competence), profiles of providers, partners and
  certification bodies (name, place, modules), glossary terms with their definitions, articles.
  Training dates appear as the next 3 with a link to the training finder (FR-004).
- **Incremental.** Results from the second character, updated with every keystroke (FR-002,
  QR-001). The word being typed matches as a prefix: "archi" finds "architecture".
- **Fuzzy.** Typos allowed by word length (FR-005). Case, umlauts, ß, hyphens and spaces are folded:
  "CPSA-F", "CPSA F" and "cpsaf" are one query, so are "Pruefung" and "Prüfung". Singular and plural
  match.
- **Groups.** The groups are the content types of section 3, named from `content/vocabulary.yml`,
  in this order: modules, pages, training dates, FAQ answers, glossary, training providers,
  academic partners, certification bodies, blog articles, news items.
- **Aliases.** The aliases of `content/vocabulary.yml` (section 6), the module codes with former
  module names, and the synonyms of the public glossary (FR-006, DT-031) lead to the same pages, in
  both languages: "CPSA-A", "Advanced" and "Advanced Level" find the same page. An alias hit counts as
  a title hit.
- **Ranking.** Exact before fuzzy; title and alias before heading, heading before body text. A
  query that is a module code puts its module page first.
- **Results page.** It narrows by content type and topic tag, and its address holds the query
  (FR-003).
- **No results.** The page says so and offers the closest terms and the main entry points.
  Queries are never recorded.
- **Static.** The index is built per language at build time and searched in the browser, without an
  external service. The popup loads it on first focus.
- **Measured.** A fixed list of typical queries runs with every build; the expected page is first
  in at least 80 % of them (FR-004).

## 9. Address rules

- Every address starts with its language prefix, `/en/` or `/de/`
  ([DR-004](../../sys42/spec/wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md)).
- Slugs are English in every language
  ([DR-008](../../sys42/spec/wiki/decisions/DR-008-keep-addresses-in-english-in-every-language.md)).
- Slugs use lower case and hyphens, and every address ends with a slash.
- Every address of the 2026 site keeps working. Every changed or removed address gets a rule in
  `content/redirects.yml` (FR-031, FR-022).
- Utility pages have a short address: `/brand/`, `/quality/`.
- The training finder keeps every set filter as a readable parameter in its address ([FR-054](../../sys42/spec/wiki/functional-requirements/FR-054-share-the-search-as-a-link.md)). This
  lets module pages, news and emails link to a preset finder, for example all Foundation trainings
  in Austria.
- The inherited addresses `/isaqbproviders/`, `/partner/` (certification bodies), `/service/`
  (help) and the pair `advanced-level/` and `cpsa-advanced-level/` stay for the launch. The
  breadcrumb and the labels hide them (P1, P4). They are renamed only together with a redirect.

## 10. Decisions needed

| # | Question | Options | Recommendation |
|---|---|---|---|
| P1 | Nest "Modules" under "Advanced Level"? | nest in breadcrumb and labels / leave as siblings | nest |
| P2 | Drop "CPSA" in section labels? | drop / keep | drop, keep CPSA-F / CPSA-A as codes |
| P3 | What happens to Events in the header? | dated overview / swap with Blog-News / keep as is | dated overview, review with visit numbers |
| P4 | Name of the `/service/` hub | Help and documents / Resources / Service | Help and documents |
| P5 | The two empty pages | give a purpose / remove with redirect | remove for launch, keep "verify a certificate" for ISS-008 |
| M1 | Module codes as topic tags | yes / no | yes |

Decided: V1, one vocabulary file in English and German ([atrium#93](https://github.com/isaqb-org/atrium/issues/93), 26 Dec 2026); M3, no books
([atrium#92](https://github.com/isaqb-org/atrium/issues/92), 30 Dec 2026).

## 11. How to validate

- **Tree test** of the site map, text only, with the core tasks of section 2 as
  questions. For example: "Where would you register for the Advanced Level exam?" or "Where do
  you find what CPSA-F costs?" At least 15 participants per language. This gives the target for
  GOAL-004 an early check: ≥ 80 % name their correct next step.
- **Open card sort** of the More panel and the footer only (about 20 cards). Those are the parts
  with the least certain grouping. Card sorts find a structure, tree tests check one, see
  [[NNg-Testing]](#ref-nng-testing).
- **After launch:** the visit numbers per section (FR-036) show where the structure fails.

## References

- <a id="ref-rosenfeld2015"></a>**[Rosenfeld+2015]** L. Rosenfeld, P. Morville, J. Arango:
  [*Information Architecture for the Web and Beyond*](https://www.oreilly.com/library/view/information-architecture-4th/9781491913529/),
  4th ed., O'Reilly 2015.
- <a id="ref-nng-ia"></a>**[NNg-IA]** Nielsen Norman Group:
  [Information Architecture Study Guide](https://www.nngroup.com/articles/ia-study-guide/).
- <a id="ref-nng-testing"></a>**[NNg-Testing]** Nielsen Norman Group:
  [Card Sorting vs. Tree Testing](https://www.nngroup.com/articles/card-sorting-tree-testing-differences/).
- <a id="ref-wikipedia"></a>**[Wikipedia-IA]** Wikipedia:
  [Information architecture](https://en.wikipedia.org/wiki/Information_architecture).
- <a id="ref-brandguide"></a>**[Brandguide]** iSAQB brand guide, version 1.3 of 29 December 2026,
  [`isaqb-brand-guide/dist/isaqb-brand-guide-1.3.html`](../../isaqb-brand-guide/dist/isaqb-brand-guide-1.3.html);
  chapter 08 for header, More panel, page patterns and overview pages.
- isaqb.org site repository: `content/`, `src/lib/site.ts`, `content/vocabulary.yml`, `content/navigation.yml`, `src/lib/hub-drafts.ts`, `src/lib/search-index.ts`, `src/layouts/Layout.astro`
- atrium wiki: GOAL-002, GOAL-004, ISS-006, ISS-008, DR-004, DR-008, FR-001 to FR-008, FR-009, FR-022, FR-031, FR-036, FR-038, FR-039, QR-001
