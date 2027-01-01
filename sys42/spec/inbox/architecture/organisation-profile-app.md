# Building block: organisation profile app

Status: draft, 2026-12-31. Written by Claude on request of Gernot Starke. Describes the demo as built, and what production still needs.

## Purpose

People of training providers and academic partners maintain the public profile of their organisation. The editorial team
maintains all profiles. Implements DT-053. The app is called "Organisation data maintenance". Two tiles lead to it:
"Training provider data maintenance" and "Academic partner data maintenance" (FR-033).

- Code: https://forgejo.isaqb.org/atrium/organisation-data-maintenance
- Demo: https://isaqb-provider-data-test.fly.dev/ (open to everyone, test data)

## Inside

One web application in one container: Astro, rendered on the server, on Node.js, with one SQLite file on a persistent volume.
No database server, no queue, no other service.

| Part | Does |
|---|---|
| Pages | profile form with preview, choice of organisation, list and history for the editorial team |
| Kinds of organisation | one table in the code with everything that differs between training providers and academic partners: fields, required fields, length of descriptions, what only iSAQB sets |
| Profile rules | the checks of the fields, what differs between two versions |
| Profile service | publish, hide, restore. Writes profile and change log in one transaction |
| Logo processing | checks an upload, trims it, converts it to WebP (library sharp) |
| Identity | who is logged in, for which organisations, and whether on the editorial team. The only place that will know Keycloak's names |
| Storage | organisations, change log, logos, sessions. One file is the whole backup |

## Interfaces

| Neighbour | Direction | Today | Production |
|---|---|---|---|
| Browser | in | HTML forms, a little JavaScript for preview and upload | same |
| Keycloak (EIF-008) | in | fixed list of test people | login, organisations and groups of a person |
| LDAP (EIF-002) | both | none | name, address and descriptions, through an anti-corruption layer (DR-013) |
| isaqb.org site | in | profiles copied once from the site repository (FR-062) | none |
| isaqb.org site | out | none | export of the published profiles, read by the site build (DR-012) |

## Decisions in the code

- One app for both kinds of organisation. Their differences are configured in the code, not in the app: each one is a requirement, and is changed with tests.
- Academic partners choose the CPSA curricula they teach from the list of isaqb.org. Both descriptions are required with their next change (FR-025).
- Several people can act for one organisation, and one person for several. The app stores no list of people: the session keeps what the login said, for at most 8 hours.
- The organisation comes from the session, never from a form or an address.
- No drafts on the server: unpublished input stays in the browser, except uploaded logos, which go after a day.
- Every change is a new version. If two people change one profile, their changes are merged field by field, and the second one decides where both changed the same field.
- Uploaded files are kept but never shown, only the WebP made from them. Logos taken over from isaqb.org are shown as they are.

## Quality

- QR-004, only the own profile: every request is checked on the server, with automated tests against other profiles.
- QR-009, traceable: account, time, old and new values of every change. The editorial team can restore a version.
- QR-005, site independent of the app: the site will read an export, never the app itself.
- QR-006, public within one hour: not met yet, because there is no export.
- QR-007: messages at the field, but in English only so far.

## Answers and drivers

FR-011, FR-012, FR-014, FR-024, FR-025, FR-060, FR-061, FR-062. Shaped by DR-006, DR-011, DR-012, DR-013, CON-003, CON-006.
Built from the same code base as the training dates app (FR-034), but with its own repository, database and deployment.

## Open

1. Which claims Keycloak sends for organisations and the editorial team, and the LDAP key of each organisation (ISS-045)
2. Whether the app may write to LDAP (ISS-047). Descriptions can already be edited in the demo, ahead of that answer. The address cannot
3. Export to the site, and what starts a site build after a change
4. Hosting: Fly.io is for the demo only, production belongs on iSAQB's infrastructure (CON-004)
5. No regular backup and no tested restore yet
6. Missing from the requirements: German user interface, deleting a profile, restoring by the organisation itself, weekly email,
   and the map position of academic partners, which needs their postal address from LDAP
