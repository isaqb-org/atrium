# Provider and academic-partner profile self-service

Copied on 2026-12-17 from GitHub issues isaqb-org/atrium #21
(https://github.com/isaqb-org/atrium/issues/21) and #22
(https://github.com/isaqb-org/atrium/issues/22), bodies and comments in full,
authors as FirstnameL. The last section is a note the agent wrote from the
discussion with the human on 2026-12-17.

## Issue #21: create requirements for a "provider-profile self service app"

training providers shall be able to create (for new providers) and update their profiles, with all required data and metadata.

The data-structures required can be deduced from the existing profiles.

The application needs to "sit behind" our standard auth mechanism (keycloak, ldap).

This is related to the "academic partner profile self-service": [#22](https://github.com/isaqb-org/atrium/issues/22)

### Comment by GernotS, 2026-12-09

## Training provider profile: today's attributes

Collected from the 66 provider profiles on today's isaqb.org (WordPress custom type `isaqbproviders`, snapshot of 2026-12-08, [atrium#13](https://github.com/isaqb-org/atrium/issues/13)). The examples below are made up; the snapshot holds real contact data and stays private.

| Attribute | Present in | Data type / value range | Notes and example |
|---|---|---|---|
| **Name** | 66 / 66 | Text, one line, up to ~50 characters today | Legal or brand name, e.g. `Example Software Academy GmbH`. Also the page title. |
| **Slug** | 66 / 66 | `[a-z0-9-]`, unique, derived from the name | URL path of the provider page, e.g. `/isaqbproviders/example-software-academy-gmbh/`. Should be stable once published, since links point to it. |
| **Description** | 58 / 66 with text | Rich text (paragraphs, links); 0 to ~430 words, median ~130 | Who they are and what they train. Today in one language only. [FR-012](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-012-edit-the-own-provider-profile.md) proposes German and English required, max. 230 words, which some of today's profiles exceed. |
| **Short description** | 65 / 66 | Plain text, ~300 characters | Not entered separately: today it's the SEO description or the cut-off first paragraph of the description. Used in teasers and search results. |
| **Logo** | 66 / 66 | Image file: PNG (40), JPG/JPEG (26); ~768 px wide | One image serves the list, the provider page and the logo marquee. [FR-012](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/functional-requirements/FR-012-edit-the-own-provider-profile.md) proposes PNG/JPG/SVG, landscape, ≥ 600 px, ≤ 500 KB. |
| **Logo alt text** | 66 / 66 | Plain text | For screen readers, e.g. `Example Software Academy logo`. |
| **Postal address** | 66 / 66 | Free-text lines, usually 3 (street, postcode + city, country), 1 profile with 6 | Not structured today. Example: `Musterstraße 1` / `12345 Musterstadt` / `Germany`. For a map or a country filter it would need structured fields (street, postcode, city, country as ISO 3166 code). |
| **Locations** (`isaqblocations`) | 65 / 66 | Tags from a shared list; 2 per provider: one country + one city | Duplicates the address as filterable tags, e.g. `Germany`, `Musterstadt`. Countries today: Germany (30), Austria, Switzerland (6 each), India, Netherlands (3), and 1–2 each in England, Spain, Italy, Croatia, Turkey, Tunisia, Ukraine, China, Ireland, Peru, United States. Mixed spellings (`England`, `AP Utrecht`). |
| **Phone** | 53 / 66 | Text, international format, inconsistent spacing | E.g. `+49 123 456789-0`. Could be normalised to E.164 (`+491234567890`). |
| **Email** | 63 / 66 | Email address | Public contact address, usually a role address like `training@example.com`. |
| **Website** | 63 / 66 | URL (https) | Shown as "Visit Homepage". |
| **Social media links** | 34 / 66 | Map of network → URL. Networks in use: LinkedIn (28), X (22), Xing (17), Facebook (16), YouTube (10) | E.g. `linkedin: https://www.linkedin.com/company/example-academy`. Open question whether the list of networks is fixed. |
| **Accredited CPSA trainings** | 56 / 66 | Multi-select from the curriculum list: `Foundation` + CPSA-Advanced module abbreviations | Which curricula the provider is accredited for. In use today: Foundation (55), DDD (13), FLEX (11), AGILA, SWARC4AI, SOFT (7 each), ARCEVAL, CLOUDINFRA, IMPROVE, WEB, ADOC (6 each), GREEN (5), WEBSEC, EAM, REQ4ARC (4 each), AGENTA, API (2 each), DSL, FUNAR, FM, COSMO, EMBEDDED, EMBEDDEDSEC (1 each). **Set by iSAQB after accreditation, not by the provider**, so likely read-only in a self-service app. |
| **Training formats** | 65 / 66 | Multi-select: `Classroom Training`, `Online / Remote Training`, `eLearning` | Classroom and online: 64 each; eLearning: 5. |
| **Training dates** | (linked) | List of trainings, from the training finder | Not part of the profile itself: the provider page shows the provider's trainings (level, course, date, location, language). |
| **Last modified** | 66 / 66 | Date-time | Set by the system. |

### Not on today's profiles

Seen in the data but missing as attributes, possibly worth deciding on:

- a non-public **contact person** for iSAQB (who maintains the profile; needed for the self-service login anyway)
- **training languages** offered (today only per training date, not per provider)
- **accreditation dates or validity**
- descriptions in **more than one language** ([GOAL-005](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/goals/GOAL-005-multilingual-platform.md))

### Comment by GerritB, 2026-12-17

The following data can be fetched from LDAP:
Name (o), Description (description), Postal address (postalAddress)

### Comment by GernotS, 2026-12-17

GerritB: issue with description is i18n: LDAP only keeps a single description, but some providers want/need multi-lingual versions. 

Also I assume that LDAP has some info on accreditations :-)

### Comment by GerritB, 2026-12-17

> issue with description is i18n: LDAP only keeps a single description, but some providers want/need multi-lingual versions.

This is possible, you can save as many descriptions as you like in LDAP.

> Also I assume that LDAP has some info on accreditations :-)

On the trainer level, not on the provider level.

## Issue #22: create requirements for an "academic-partner-profile self service app"

Academic partners (universities and universities of applied sciences that teach a CPSA curriculum or hold CPSA exams) shall be able to create (for new partners) and update their profiles, with all required data and metadata.

The data structures required can be deduced from the existing academic partner profiles.

The application needs to "sit behind" our standard auth mechanism (keycloak, ldap).

Academic partners appear separately from training providers (not in the training finder, on provider pages or in the logo marquee), so their profile data may differ from the provider profile.

This is related to the "provider-profile self service app": [#21](https://github.com/isaqb-org/atrium/issues/21).

Wiki context:
- [STK-014 academic partner](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/stakeholders/STK-014-academic-partner.md)
- [ISS-004 provider profiles in atrium or diwan](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/issues/ISS-004-provider-profiles-in-atrium-or-diwan.md) (open: where profiles are maintained)

### Comment by GernotS, 2026-12-09

## Academic partner profile: today's attributes

Collected from the 44 academic partner entries on today's isaqb.org (WordPress custom type `isaqbacademicpartner`, snapshot of 2026-12-08, [atrium#13](https://github.com/isaqb-org/atrium/issues/13)). The examples below are made up.

Today an academic partner is only a card on the [academic partners list](https://www.isaqb.org/partners/academic-partners/); there is no page of its own and no description. So the profile is much smaller than a [training provider's](https://github.com/isaqb-org/atrium/issues/21#issuecomment-7565883601).

| Attribute | Present in | Data type / value range | Notes and example |
|---|---|---|---|
| **Name** | 44 / 44 | Text, one line, up to ~75 characters today | Official name of the university, sometimes with the faculty or an abbreviation, e.g. `Musterstadt University of Applied Sciences (HS Musterstadt)`. |
| **Slug** | 44 / 44 | `[a-z0-9-]`, unique | Internal only today (no page). Several carry a `-2` suffix from WordPress duplicates. |
| **Logo** | 44 / 44 | Image file: PNG (24), JPG (19), SVG (1); shown at 290 × 150 px | |
| **Logo alt text** | 44 / 44 | Plain text | E.g. `Musterstadt University logo`. |
| **Country** | 44 / 44 | Text, one value | Germany (30), Austria, Colombia, Peru (2 each), Ireland, China, Israel, Brazil, Switzerland, Ecuador, United Kingdom, Jamaica (1 each). Free text today, with local spellings (`Brasil`); a country code list (ISO 3166) would avoid that. |
| **City** | 44 / 44 | Text, one value | E.g. `Musterstadt`. No street address, no coordinates. |
| **Website** | 43 / 44 | URL (https) | Often a deep link to the computer science department or the degree programme rather than the university's home page, e.g. `https://www.hs-musterstadt.example/informatik/`. Shown as "Go to the Website". |
| **Last modified** | 44 / 44 | Date-time | Set by the system. |

### Not on today's profiles

Candidates the self-service app may need, none of which exist today:

- **Geo-coordinates** (latitude/longitude) or a geocodable address: academic partners want to be shown on a map ([raw note](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/raw/academic-partners-on-a-map.md))
- a **short description** (programme, which CPSA curricula are taught)
- **CPSA curricula taught / exams held** (Foundation, Advanced modules), analogous to the providers' accredited trainings
- a non-public **contact person** for iSAQB (who maintains the profile)
- the **partnership status or date** (from the academic partner agreement)

See [STK-014](https://github.com/isaqb-org/atrium/blob/main/sys42/spec/wiki/stakeholders/STK-014-academic-partner.md) for who counts as an academic partner.

## Note from the discussion (written by the agent)

- 100 to 500 providers; each changes its profile about once a year. A database
  seems overkill; git is fine for storing the records.
- Providers have an LDAP account and log in via Keycloak and LDAP. A new
  provider creates its profile; an existing one reads, updates or deletes it.
- What a provider is accredited for is held in LDAP and is read from there.
- Focus on functionality, quality requirements and data storage, not layout.
- Name, postal address, accreditations and the description are read-only from
  LDAP. LDAP holds the description in one language only; descriptions in other
  languages are stored in atrium. Which language LDAP holds is open (ask GerritB).
- A provider requests deletion; the operator deletes.
- The non-public contact person lives only in LDAP; no personal contact data in git.
- A scheduled job copies the LDAP fields into the profile files and triggers a
  site build.
- The profiles are stored in git, in a profile repository of their own on
  iSAQB's Forgejo, separate from the site repository. The Astro build reads it.
- Academic partners follow the same rules; their profile has fewer fields,
  plus geo-coordinates and the CPSA curricula taught.
- There is no reviewer: iSAQB has no organizational capacity for manual
  reviews, so changes are published without a check by iSAQB.
