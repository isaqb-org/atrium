# Self-service for the profiles of training providers and academic partners

Status: draft for Capture, 2026-12-31. Written by Claude on request of Gernot Starke.
Built later. "Decided" is what Gernot asked for or confirmed; "Proposal" is not confirmed.

How the data gets to and from LDAP is described in the companion note
`../architecture/anti-corruption-layer-ldap.md`.

## Story

As a training provider or academic partner I want to change my own profile
myself, so that isaqb.org is right without asking iSAQB for every change.

As the editorial team I want to change any of these profiles, so that I can help
organisations and correct mistakes.

## Decided

1. A small app of its own, built like the training dates maintenance: own
   repository, own SQLite database, own deployment.
2. Training providers and academic partners maintain their profiles there.
3. Only people who are logged in and belong to the organisation can change its
   profile. The editorial team can change all of them.
4. The existing data is taken over by a defined procedure.
5. Organisations upload their logo. The app checks the file. Details follow.
6. isaqb.org is decoupled from LDAP by an anti-corruption layer.
7. Changes flow both ways: from LDAP into the app and from the app into LDAP.
8. The interface to LDAP is defined together with Gerrit.
9. Two apps for now: one for organisations (providers and academic partners), one for members later. Academic partners may get an app of their own later.
10. An organisation's name is changed in LDAP only. The app says so right at the field.
11. Organisations may change their postal address and descriptions.
12. Operator and editorial team can both hide, restore an earlier state and delete. Deleting needs two confirmations.
13. The text at the name field tells people to ask the iSAQB office.
14. The goal for the first version stays 14 days after the first release (RDM-002). It covers step 1 below, without LDAP.
15. Logos: files up to 1 MB. The app resizes and converts them during the upload. Existing logos stay as they are until someone uploads a new one.

## What this changes in the wiki

The wiki already specifies profile self-service, partly in a different way.
Capture has to settle these points:

| Page | Says today | With this draft |
|---|---|---|
| DR-007, DT-044 | Profiles are files in a Git repository of their own. A database was ruled out | SQLite. **Replaces the decision** |
| DR-005 | LDAP owns name, postal address and descriptions. The app only reads LDAP; writing back was option 1 and rejected | Changes also go to LDAP. **Replaces the decision** |
| FR-012, FR-025 | Name and postal address are read-only, for providers the descriptions too | Postal address and descriptions become editable, the name does not |
| FR-014, DR-006 | The operator hides, deletes and reverts | The editorial team can edit, hide, delete and revert, too |
| FR-026 | A job copies from LDAP to the profile | One of two directions |
| QR-004 | An account reaches only its own profile | Needs the editorial team as an exception |
| QR-008, QR-009 | Rules and history sit in the profile repository | They move to the app: checks before saving, a change log in the database |
| ISS-035 | What can people change under "Master data self-service"? | Option 2, and the tile is probably no longer needed |
| RDM-002, RDM-004 | First version 14 days after the first release, for providers only | The date stays. The first version is step 1 of "Steps" |

Two reasons for a database that DR-007 did not weigh: changes waiting for LDAP
need a place to be stored, and so does the last state both sides agreed on.

Unchanged: login through Keycloak (CON-003), publication without review
(DR-006), public within an hour (QR-006), and a public site that works without
the app, Keycloak or LDAP (QR-005).

## Fields

Today's content, counted in the site repository on 2026-12-31:
66 training providers and 44 academic partners.

| Field | Providers | Academic partners | Shared with LDAP | Who may change it |
|---|---|---|---|---|
| Name | 66 | 44 | yes (`o`) | iSAQB only, in LDAP |
| Address name in the URL | 66 | 44 | no | nobody; links depend on it |
| Postal address | 66 | country and city only, 44 | yes (`postalAddress`) | organisation, editorial team, LDAP |
| Description, per language | 65 | none yet | yes (`description`) | organisation, editorial team, LDAP |
| Logo and its alternative text | 66 | 44 | to be clarified | organisation, editorial team |
| Website | 63 | 43 | to be clarified | organisation, editorial team |
| Public email, phone | 63, 53 | not planned | to be clarified | organisation, editorial team |
| Social media links | 34 | none yet | no | organisation, editorial team |
| Training formats | 65 | not applicable | no | organisation, editorial team |
| Accredited trainings | 56 | not applicable | per trainer only (ISS-014) | iSAQB only |
| Curricula taught, own statement | not applicable | none yet | no | organisation, editorial team |
| Geo-coordinates | not applicable | none yet | no | computed, can be corrected |

Name, postal address and descriptions are decided, the other rows are a proposal.
The three LDAP attribute names come from Gerrit's comment on
https://github.com/isaqb-org/atrium/issues/21. The limits for texts and links
in FR-012 and FR-025 stay as they are. The longest description today has about
430 words, the limit is 230: existing texts are taken over as they are, the
limit applies from the first change on.

## Acceptance criteria

**Access**

- **Given** I belong to an organisation **then** I see and change its profile and no other.
- **Given** I belong to several organisations **then** I choose one first, and every page shows which one I am working for.
- **Given** I am on the editorial team **then** I find and change every profile, and the page shows clearly whose it is.
- **Given** someone tries to reach another organisation's profile by changing an address or a request **then** the app refuses and shows nothing of it.

**Editing**

- **Given** I change my profile **then** nothing is public until I choose "Publish". Before that I see a preview.
- **Given** a value breaks a rule **then** the app says which one, next to the field, and does not publish.
- **Given** someone else has changed the same profile since I opened it **then** nothing is overwritten, and I see what differs.
- **Given** I publish **then** the change is public within one hour, whether LDAP is available or not.
- **Given** the edit page **then** the name is shown but cannot be edited, for the editorial team either. A text right at the field, visible without a click, says that the name is changed only in iSAQB's directory (LDAP), and to ask the iSAQB office.
- **Given** the name was changed in LDAP **then** the app takes it over. The address name in the URL stays.
- **Given** another field that only iSAQB changes, such as the accredited trainings **then** I see its value and whom to ask.
- **Given** a published change **then** the change log holds who, when, and the old and new values. An earlier state can be restored.

**Hiding and deleting**

- **Given** I am on the editorial team or the operator **then** I can hide a profile, show it again, restore an earlier state and delete it.
- **Given** I delete a profile **then** the app asks for two separate confirmations. The first says what disappears from isaqb.org, the second names the organisation. Cancelling either one changes nothing.
- **Given** I belong to an organisation **then** I cannot delete its profile, but I can request it (FR-012, FR-025).
- **Given** a profile was deleted in the app **then** its LDAP entry stays, because the login depends on it, and the next reading of LDAP does not bring the profile back (proposal).

**Logo**

- **Given** I upload a file **then** the app checks its real content, not only its name, and refuses what does not fit, with the reason.
- **Given** a valid logo **then** I see how it looks in the white circle, in the list and on the profile before I publish.
- **Given** a new logo **then** the previous one is kept and can be restored.
- **Given** a valid logo **then** the app makes the sizes the site needs from it. It keeps the uploaded file, but never publishes it.
- **Given** an SVG **then** it cannot bring scripts or external references to isaqb.org.

**Rules for new logos.** They replace those of FR-012 (landscape only, at most
500 KB). Decided by Gernot on 2026-12-31:

| Check during the upload | If it fails |
|---|---|
| The content really is PNG, JPG or SVG | refused |
| At most 1 MB | refused |
| Landscape or square, not portrait | refused |
| PNG, JPG: the longer side has at least 600 px | refused, with the measured size. The app never enlarges a logo |
| SVG without scripts and external references | refused |
| Not wider than 4:1 | hint: hardly readable in the circle |
| PNG with transparent background | hint only |

**What the app does with the file:** cut off empty margins, scale the longer side
down to at most 1200 px, convert to WebP, remove notes in the file such as place
and camera. An SVG is converted as well, so no SVG from outside gets onto isaqb.org.

**Why square is fine.** The home page shows logos in white circles of 120 px, and
a square fills a circle better than a wide logo does. There a square logo is to
appear at 80 × 80 px. Until now the site gave every logo a box of 84 × 48 px, so
a square one appeared at only 48 × 48 px. This can change again if people complain.

**No rule for dpi.** It is only a note in the file on how large to print it. On a
screen only the number of pixels counts.

**Today's logos,** measured on 2026-12-31, 109 files without the one SVG: none is
portrait, 9 are square, 18 are wider than 4:1. In 46 the longer side has less than
600 px. All of them stay.

**Taking over the data**

- **Given** the first start **then** the profiles come from the content of isaqb.org, in both languages, with their logos. The website is what people see today, so it is the starting point.
- **Given** the takeover **then** a check first lists every problem and changes nothing; the import itself takes everything or nothing and can be repeated.
- **Given** an organisation **then** it is linked to its LDAP entry once, by a stable key. Names are only a hint for finding the pair, and a person confirms it.
- **Given** the website and LDAP differ at the first comparison **then** a list shows both values, and the editorial team decides. Neither side is overwritten automatically.
- **Given** an organisation exists on one side only **then** it is on that list, too.
- **Given** the takeover is done **then** profiles are changed in the app only, no longer in the site repository.

**Getting to isaqb.org**

- **Given** published profiles **then** the app offers them as an export with a version number, like the training dates. It holds public fields only.
- **Given** the site build **then** it reads this export and never LDAP. If the app is down, it uses the last good export.

## One app, two or three?

Three groups need self-service: providers, academic partners and, so far only
vaguely planned, members with an optional portrait photo (FR-041 to FR-046).

| | One app for all | Two apps: organisations, members | Three apps |
|---|---|---|---|
| Fits the data | organisations and people mixed | yes | yes |
| Personal data | in the same database as public company data | separate, with its own rules for deletion | separate |
| Things to run | 1 | 2 | 3 |
| Code written twice | none | little, if the LDAP part is shared | much: providers and partners are nearly the same |

**Decided on 2026-12-31: two apps for now.** The dividing line is organisation or person, not partner
or member:

- Providers and academic partners are both organisations with name, address,
  logo and links. They are two kinds of profile in one app.
  Academic partners may move to a third app later. So the kind of organisation
  is stored with each profile, and rules, export and rights are kept per kind.
- A member profile is about a person. It needs consent, an off switch and real
  deletion (FR-045).

**A partner who is also a member** is then no special case:

| Case | Result |
|---|---|
| A person works for a provider and is a member | One login, two tiles, two profiles: the company's and their own |
| A self-employed trainer has a provider of their own and is a member | The same. The two profiles are linked nowhere unless the person wants it |
| A company is a provider and a supporting member | One organisation. "Supporting member" could be a mark on it, so its logo is kept once. Today the office maintains these logos (FR-046) |

This only works if the login tells the person from the organisations they act
for. That is the open question in https://github.com/isaqb-org/atrium/issues/116.

Not to be built now: the member app. But the LDAP part is written so that the
member app can use it later.

## Steps (proposal)

1. **Without LDAP:** the app with takeover, editing, logo upload and export.
   Name, postal address and descriptions are read-only until step 4, as RDM-002 has it. This does not have to wait for the interface.
2. **Reading from LDAP:** link the entries, compare, show the differences. Nothing is written yet. This shows how good the data is on both sides.
3. **Taking changes over from LDAP.**
4. **Writing to LDAP,** first for one field and a few organisations. From here on, organisations edit address and descriptions themselves.
5. Later: the member app.

## Not included

Training dates (own app, later DIWAN), accounts and passwords (Keycloak and
LDAP), accreditation itself, certification bodies (FR-019), the member app.

## Open questions

| # | Question | Who | Proposal |
|---|---|---|---|
| 1 | Do SQLite and writing to LDAP replace DR-007 and DR-005? | Gernot, Gerrit | yes |
| 2 | How does the login say which organisations a person acts for? | Gerrit | see issue 116 |
| 3 | Where do a provider's accredited trainings come from? | Gerrit | see ISS-014 |
