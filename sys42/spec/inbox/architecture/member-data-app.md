# Building block: member data app

Status: draft, 2027-01-01. Written by Claude on request of Gernot Starke. One of the core building blocks of atrium's
architecture. Describes the demo as built, and what production still needs. This repository is public: the LDAP
attributes named in the code are assumptions, and nothing here comes from the real directory.

## Purpose

Members of iSAQB maintain their own data and portrait, and decide whether the members list shows them. Implements FR-044
and the switch of FR-045, in the separate app that DR-011 asks for. The public members list (FR-042) is a later topic.

- Code: https://forgejo.isaqb.org/gstarke/member-data-maintenance
- Demo: https://isaqb-member-data-test.fly.dev/ (open to everyone, made-up data, starts again from the samples once a day)
- Name of app and tile: "Member data maintenance", in German "Pflege der Mitgliederdaten"

## Who may change what

| Data | Changed by | Public |
|---|---|---|
| Name, first email, member status, roles, accreditations as trainer, organisations | support and editorial team, in LDAP only | name and roles; status only if honorary |
| Portrait, company, city, short text (German, English), website, social media links | member, editorial team | yes, if the member is listed |
| Shown in the members list, shown as trainer | member, editorial team | decides what is public |
| Phone, second email | member, editorial team | never |
| Deleting a member | editorial team, in LDAP only | |

Every change takes two steps: the form, then a page with the changes and a preview in both languages. Only its button
"Confirm and save" saves.

## Inside

One web application in one container: Astro, rendered on the server, on Node.js, with one SQLite file on a persistent volume.

```mermaid
flowchart LR
  subgraph browser["Member's browser"]
    form["Form, preview,<br/>confirmation"]
    crop["Portrait editor<br/>crop, background removal"]
  end
  subgraph app["Member data app"]
    core["Member data<br/>our terms, our rules"]
    db[("SQLite<br/>data, portraits, outbox,<br/>last common state")]
    ex["Exchange<br/>deliver, read, compare"]
    subgraph acl["Anti-corruption layer"]
      port["Interface<br/>'member directory'"]
      tr["Translator"]
      ad["Adapter<br/>today simulated"]
    end
  end
  ldap[("LDAP<br/>the master")]
  crop -- "finished square only" --> core
  form --> core
  core <--> db
  ex <--> db
  ex <--> port
  port <--> tr
  tr <--> ad
  ad <-.-> ldap
```

| Part | Does |
|---|---|
| Data rules | which fields exist, their checks, what differs between two versions |
| Member service | saves data, log entry and waiting change in one transaction |
| Portrait editor | crops, moves, zooms, removes the background. Runs in the browser |
| Portrait check | the finished square has at least 400 × 400 pixels. Written anew as JPEG, without hidden data such as the place of the photo |
| Exchange | keeps the app and LDAP in step |
| Anti-corruption layer | the only part that knows LDAP, see `anti-corruption-layer-ldap.md` |
| Identity | who is logged in. The only place that will know Keycloak's names |

## Exchange with LDAP

LDAP is the master, and the exchange is asynchronous: nobody waits for LDAP.

| Event | Then |
|---|---|
| A member confirms a change | saved in the app at once, sent to LDAP in the background through an outbox |
| LDAP is down | the change waits, with growing pauses between the attempts |
| LDAP refuses a change | no more attempts, the editorial team sees it |
| A field changed in LDAP | the app takes it over at the next reading |
| The same field changed on both sides | **LDAP's value stays, and the member is told** |
| A member is deleted in LDAP | locked out at the first reading without the entry. After the second, data, portrait, log and waiting changes are deleted |
| More than 10 % of the members, and more than one, are missing at once | nothing is taken over, and the reading is reported |

Two differences from the draft for organisations (`anti-corruption-layer-ldap.md`, DR-013):

1. There, a conflict goes to the editorial team. Here LDAP wins, because it is the master for all data of members.
2. There, an entry missing in LDAP never deletes a profile. Here it must, because members are deleted only in LDAP. Two readings and the brake guard against a faulty one.

The interface has two operations: read all members, and change one field if it still has the expected value. There is no operation to delete.

## Background removal

Optional, by a button in the portrait editor. The picture is not sent to any outside service: library and model (MediaPipe Selfie
Segmentation, Apache 2.0) come from the app and run in the browser. Tried with two real photos: clean edges, hair
included, in under half a second.

| Approach | Assessment |
|---|---|
| **In the browser (chosen)** | no photo leaves the computer, no load on the server. About 4 MB to load at first use |
| On our server | the original photo would reach the server, and it would need more memory |
| Outside service | photos of members would go to a third party, with costs and a data processing agreement |

The library tries to report usage to Google. The app's Content-Security-Policy blocks that, and an automated test checks that nothing is sent elsewhere.

## Quality

- QR-004, only the own profile: whose data is shown comes only from the session. Automated tests try the data of others.
- Data protection: phone and emails are in no preview of the public entry. Deletion removes everything in the app's database.
- Traceable: account, time, old and new values of each change, kept for 90 days.
- In English and German. The language comes from the website or the browser, and a switch in the header changes it.
- Usable with keyboard and on phones. Not yet checked with a screen reader.

## What it asks the wiki to change

- FR-044: phone and second email are new fields. Preview and confirmation are new. Background removal is new. The limit for the file is 5 MB instead of 2 MB. The original is not uploaded, only the finished square.
- FR-045: a switch in the app, as required. "I leave the association" means deletion in LDAP.
- FR-033: the tile is called "Member data maintenance", not "My member profile".
- EIF-002: changes of members go back to LDAP too, portrait included.
- ISS-040: the master is LDAP, with a copy in the app's SQLite file.
- A decision record: LDAP wins conflicts about members, and deletes them.

## Open

1. Which LDAP attributes hold these fields, and which are missing (ISS-039)? Likely missing: second email, listed yes or no, shown as trainer.
2. May the app write to LDAP, portraits included, and by which route (ISS-047)?
3. Which claim of Keycloak names the member's LDAP entry, and which group is the editorial team (ISS-045)?
4. Are members listed by default (ISS-041)? The demo says yes, following SRC-044. It is one constant in the code.
5. Backups still hold deleted members. How long may they be kept?
6. Export for the members list, when that is built
7. Hosting: Fly.io is for the demo only (CON-004)

Questions 1 to 3 are listed in detail in https://forgejo.isaqb.org/gstarke/member-data-maintenance/issues/1
