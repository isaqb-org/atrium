# Information architecture of isaqb.org

> Snapshot of the page /en/information-architecture/ of the site repository, commit 93cd6c7 of 2027-01-01.
> The master is there: `content/pages/en/information-architecture.md`. Do not edit this copy.

This page describes how isaqb.org is organised: its content, groups, labels, navigation, search and
addresses. It sets the target structure, and some parts of it are not built yet. The few open points are
in [section 10](#10-open-points). The atrium product owners decide on major changes.

**Version 1.1, 1 January 2027.** What changed is in [section 11](#11-versions).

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
| Open points | 10 |
| Versions | 11 |

## 2. Audiences and top tasks

The site's structure follows the people it serves. The core tasks come from
[GOAL-002](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/goals/GOAL-002-excellent-usability.md) and
[GOAL-004](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/goals/GOAL-004-clear-path-to-certification.md). The other rows
are **assumptions**: [ISS-008](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/issues/ISS-008-core-tasks-for-alumni-members-and-employers.md)
is still open.

| Audience | Top task | Entry point today | Status |
|---|---|---|---|
| Prospect, new to CPSA | Understand the path to the certificate | Home → levels; Certifications → *Your way* | agreed |
| Prospect | Choose a suitable module | Advanced Level modules (table of 22) | agreed |
| Prospect | Find an accredited training | Trainings → *Find a training* | agreed |
| Prospect with credit points | Register for the Advanced exam | Certifications → CPSA Exams | agreed (GOAL-004 persona) |
| Everyone | Look up a term | More → CPSA Glossary | agreed |
| Everyone | Find a given page, e.g. the CPSA-F exam fee | Search | agreed |
| Training provider (prospective) | Learn how to get accredited | Partners → Become a training provider | assumption |
| Training provider | Update its own profile | Log in → *Training provider data maintenance* | agreed ([FR-033](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-033-show-the-services-an-account-may-use.md), RDM-002) |
| Academic partner | Update its own profile | Log in → *Academic partner data maintenance* | agreed ([FR-025](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-025-edit-the-own-academic-partner-profile.md)) |
| Training provider | Maintain its training dates | Log in → *Training dates maintenance* | agreed ([FR-034](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live.md)) |
| Training dates admin | Clear up dubious training dates of all providers | Log in → *Training dates maintenance* | agreed ([FR-058](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-058-clear-up-dubious-training-dates.md)) |
| Member | Update its own data and portrait | Log in → *Member data maintenance* | agreed ([FR-044](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-044-edit-the-own-member-profile.md)) |
| Academic partner (prospective) | Learn how to join | Partners → Become an academic partner | assumption |
| Alumni | Stay current, meet others | More → News / Blog; About us → Community | assumption |
| Member | Find association matters | Footer → About us | assumption |
| Member, curious | Find a member, or everyone in one working group | Footer → Members; About us → Members; Working groups | agreed ([FR-042](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-042-show-the-public-members-page.md)) |
| Employer | Understand what a CPSA certificate says | Certifications overview | assumption |
| Press, curious | Who is iSAQB? | Footer → About us | assumption |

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
| Members list | 1 | `/about/members/`, no page per member. Test data until the real entries come from LDAP ([FR-042](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-042-show-the-public-members-page.md)) | Results |
| Blog posts | 52 (28) | `/blog/<slug>/` | Article |
| News items | 23 (17) | `/news/<slug>/` | Article |
| FAQ entries | 34 (33) | `/faq/<slug>/`, topics as headings on `/faq/` | List |
| Documents to download | 52 files | `/service/downloads/` + files | List (tables by topic) |
| Training dates | ~590 upcoming (snapshot) | `/trainings/find-a-training/`, no page per date ([FR-053](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-053-find-an-accredited-training.md)) | Results |
| Utility pages | 9 | `/search/`, `/login/`, `/login/services/`, `/site-metrics/`, `/brand/`, `/information-architecture/`, imprint, privacy, trademarks | various |
| External: service status | 1 | `https://status.isaqb.org`, linked from the footer bar | outside the site |

Every address has a language prefix (`/en/…`, `/de/…`, [DR-004](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md)).
English slugs stay in German ([DR-008](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/decisions/DR-008-keep-addresses-in-english-in-every-language.md)).

## 4. Site map

[![Site map: Home leads to four header entries (Certifications, Trainings, Partners, Events) and the More panel; About us, the legal pages, Status and Log in are in the footer. Orange tags mark the open points P1 to P5.](site-map.svg)](site-map.svg "Open the site map in full size")

*Select the site map to open it in full size. Its labels are those of `content/vocabulary.yml` (section 6).*

The structure keeps the addresses of the 2026 site ([FR-031](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-031-keep-today-s-page-addresses-urls-working.md)):
it moves labels and links, not addresses. The orange tags mark the points that are still open (section 10):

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
| Members list | In the footer column Association, after *About us*; on the overview page *About us*, after *Association*. Not in the header or the More panel, because those serve the prospect | [FR-042](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-042-show-the-public-members-page.md) |
| Local: About this website | On *About us*: links to this page and to the brand guide | this page |
| Location: breadcrumb | On every page below Home, in the title band | [[Brandguide]](#ref-brandguide), ch. 08 |
| Contextual: cross-links | Module → its trainings and curriculum; provider → its trainings; training finder → provider page, and without a match → module page and list of providers; FAQ ↔ topic pages; article → topic tags; working groups → members of each group | FR-038, FR-040, FR-043, [FR-053](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-053-find-an-accredited-training.md) |
| Supplemental: search, glossary, FAQ | Direct access that bypasses the tree | FR-001 ff., DT-031, FR-023 |

What works well:

- **Plain header links to overview pages.** Fewer choices at once, and each overview page
  explains the choices it offers.
- **One login entry for every kind of account.**
- **A breadcrumb that follows the content tree, not the URL.** Provider profiles sit under
  Trainings, and certification bodies under Certifications, although their addresses say
  `/isaqbproviders/` and `/partner/`.

To be done:

- **N1. Overview texts for Partners and Events.** `hub-drafts.ts` covers six overview pages.
  Partners uses partner cards by design; Events has no overview page at all (see P3).
  ([atrium#112](https://github.com/isaqb-org/atrium/issues/112))
- **N2. Contextual links.** Every module page links to the next dates for this module (a query of
  the training finder); every FAQ answer links to one topic page; every topic page lists the two
  or three FAQ entries about it. ([atrium#113](https://github.com/isaqb-org/atrium/issues/113))
- **N3. Entry points for alumni and members** beyond News, Blog and Community. They depend on
  ISS-008. ([atrium#114](https://github.com/isaqb-org/atrium/issues/114))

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
| Members | `members` | Members | Mitglieder |
| Login | `log-in` | Log in | Anmelden |

The tile after the login where providers and training dates admins maintain the training dates is
called "Training dates maintenance", in German "Pflege der Trainingstermine". The tile for the provider's own
profile is called "Training provider data maintenance", in German "Pflege der Anbieterdaten" ([FR-033](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-033-show-the-services-an-account-may-use.md)).
The one for academic partners is called "Academic partner data maintenance", in German "Pflege der Daten akademischer Partner". Both open the same app, "Organisation data maintenance".
The tile for members is called "Member data maintenance", in German "Pflege der Mitgliederdaten".

> **Open.** Three points in atrium still
> touch labels: the "CPSA" prefix ([atrium#87](https://github.com/isaqb-org/atrium/issues/87), "Levels" next to "CPSA Examinations"),
> Modules under Advanced Level ([atrium#86](https://github.com/isaqb-org/atrium/issues/86)) and the
> name of the help hub ([atrium#89](https://github.com/isaqb-org/atrium/issues/89)). Until they are decided, `content/vocabulary.yml`
> as it stands applies.

## 7. Content model and metadata

The organisation schemes the site uses, by content type:

| Content type | Organised by | Facets (metadata) |
|---|---|---|
| Training date | task: find a date | level, module, training format (classroom, online, hybrid; eLearning later), language, country, city, month, provider ([FR-053](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-053-find-an-accredited-training.md)) |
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

### Rules for shared keys and topics

- **M1. The module codes are a shared key.** One module code (`DDD`, `WEBSEC` …) ties together the
  module page, its training dates, its curriculum versions, its FAQ entries and the articles about
  it. The module codes are topic tags of the blog and the news (FR-039).
- **M2. The FAQ has six topics, named like the sections where there is one:** Certifications, Exams,
  Credit points, Trainings, Membership, About us ([FR-023](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-023-answer-frequent-questions-on-pages-of-their-own.md)).
  A question that applies to one CPSA level names it, because the topic no longer does.

## 8. Search

Search is a main way into the site, of equal rank with the navigation. It is first class:
fuzzy, incremental, grouped by content type, and fed by the vocabulary. The requirements are
FR-001 to FR-005, FR-007, FR-008, FR-067, FR-068 and QR-001; [atrium#115](https://github.com/isaqb-org/atrium/issues/115) details them.

- **Scope.** Every public page in the visitor's language: titles, headings and body text, FAQ
  answers, module pages (code, name, areas of competence), profiles of providers, partners and
  certification bodies (name, place, modules), glossary terms with their definitions, articles with their authors,
  members by name.
  Single training dates are not part of it: the training finder covers them (FR-001).
- **Incremental.** Results from the second character, updated with every keystroke (FR-002,
  QR-001). The word being typed matches as a prefix: "archi" finds "architecture".
- **Fuzzy.** Typos allowed by word length (FR-005). Case, umlauts, ß, hyphens and spaces are folded:
  "CPSA-F", "CPSA F" and "cpsaf" are one query, so are "Pruefung" and "Prüfung". Singular and plural
  match.
- **Groups.** The groups are the content types of section 3, named from `content/vocabulary.yml`,
  in this order: modules, pages, events, FAQ answers, glossary, training providers,
  academic partners, certification bodies, blog articles, news items ([DT-034](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/domain-terms/DT-034-content-tag.md)).
  Curricula belong to the modules, overview pages and members to the pages. The search finds each
  event under its heading on the Events page, later on a page of its own.
- **Aliases.** Other words visitors use lead to the same page, in both languages: "Schulungsfirma"
  finds the training providers, and the result names the alias (FR-068). They stand next to the thing they
  name: in `content/vocabulary.yml` (section 6), in `content/modules.yml`, or in the file of the page
  or FAQ answer. An alias leads to exactly one page. A word that is only related, such as "Trainer" for the
  training providers, comes after all other hits of its group.
- **Ranking.** Exact before fuzzy; title before heading, heading before body text. A title that
  begins with the query comes first, then an exact alias, then a title that contains the query elsewhere
  (FR-004). A query that is a module code puts its module page first.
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
  ([DR-004](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md)).
- Slugs are English in every language
  ([DR-008](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/decisions/DR-008-keep-addresses-in-english-in-every-language.md)).
- Slugs use lower case and hyphens, and every address ends with a slash.
- Every address of the 2026 site keeps working. Every changed or removed address gets a rule in
  `content/redirects.yml` (FR-031, FR-022).
- Utility pages have a short address: `/brand/`, `/information-architecture/` (also `/ia/`), `/site-metrics/`.
- The brand guide and this page exist in English only. Their German addresses redirect to the English ones.
- The training finder keeps every set filter as a readable parameter in its address ([FR-054](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-054-share-the-search-as-a-link.md)). This
  lets module pages, news and emails link to a preset finder, for example all Foundation trainings
  in Austria.
- The members list keeps body and training as parameters in its address, for example `/about/members/?body=audit`.
  A typed name never gets into the address ([FR-043](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-043-filter-the-members-by-body-and-training.md)).
- The inherited addresses `/isaqbproviders/`, `/partner/` (certification bodies), `/service/`
  (help) and the pair `advanced-level/` and `cpsa-advanced-level/` stay for the launch. The
  breadcrumb and the labels hide them (P1, P4). They are renamed only together with a redirect.

## 10. Open points

| # | Question | Options | Recommendation |
|---|---|---|---|
| P1 | Nest "Modules" under "Advanced Level"? | nest in breadcrumb and labels / leave as siblings | nest |
| P2 | Drop "CPSA" in section labels? | drop / keep | drop, keep CPSA-F / CPSA-A as codes |
| P3 | What happens to Events in the header? | dated overview / swap with Blog-News / keep as is | dated overview, review with visit numbers |
| P4 | Name of the `/service/` hub | Help and documents / Resources / Service | Help and documents |
| P5 | The two empty pages | give a purpose / remove with redirect | remove for launch, keep "verify a certificate" for ISS-008 |

Decided: M1, module codes as topic tags ([atrium#91](https://github.com/isaqb-org/atrium/issues/91)), and M2, FAQ
topics with the vocabulary of the sections, 31 Dec 2026; V1, one vocabulary file in English and German ([atrium#93](https://github.com/isaqb-org/atrium/issues/93), 26 Dec 2026); M3, no books
([atrium#92](https://github.com/isaqb-org/atrium/issues/92), 30 Dec 2026).

## 11. Versions

The second number goes up when structure, navigation, labels or a rule change, not for a typo.

| Version | Date | Change |
|---|---|---|
| 1.1 | 1 January 2027 | Members list: site map, content inventory, navigation, search and addresses |
| 1.0 | 31 December 2026 | First version as a page of the site |

## References

- <a id="ref-rosenfeld2015"></a>**[Rosenfeld+2015]** L. Rosenfeld, P. Morville, J. Arango:
  [*Information Architecture for the Web and Beyond*](https://www.oreilly.com/library/view/information-architecture-4th/9781491913529/),
  4th ed., O'Reilly 2015.
- <a id="ref-nng-ia"></a>**[NNg-IA]** Nielsen Norman Group:
  [Information Architecture Study Guide](https://www.nngroup.com/articles/ia-study-guide/).
- <a id="ref-wikipedia"></a>**[Wikipedia-IA]** Wikipedia:
  [Information architecture](https://en.wikipedia.org/wiki/Information_architecture).
- <a id="ref-brandguide"></a>**[Brandguide]** [iSAQB brand guide](https://www.isaqb.org/brand/);
  chapter 08 for header, More panel, page patterns and overview pages.
- isaqb.org site repository: `content/`, `src/lib/site.ts`, `content/vocabulary.yml`, `content/navigation.yml`, `src/lib/hub-drafts.ts`, `src/lib/search-index.ts`, `src/layouts/Layout.astro`
- atrium wiki: GOAL-002, GOAL-004, ISS-008, CC-001, DT-034, DR-004, DR-008, DR-014, FR-001 to FR-005, FR-007 to FR-009, FR-022, FR-023, FR-031, FR-033, FR-036, FR-038, FR-039, FR-067, FR-068, QR-001
