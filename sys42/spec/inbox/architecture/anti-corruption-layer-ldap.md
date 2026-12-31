# An anti-corruption layer between isaqb.org and LDAP

Status: draft for discussion, 2026-12-31. Written by Claude on request of Gernot Starke.
The approach is a proposal. The interface is to be clarified with Gerrit, see the
questions at the end. This repository is public: no server names, accounts or
extracts from LDAP in this note.

Needed by `../profile-self-service/organisation-profile-self-service.md`, later perhaps by member profiles.

## The problem

iSAQB's LDAP directory holds data about providers, academic partners and people.
isaqb.org needs part of it, and organisations are to change part of it
themselves. If the app worked on LDAP directly,

- LDAP's names and structure (`o`, `postalAddress` as one block of lines) would spread through its code,
- every change of the LDAP schema could break the app,
- nobody could edit or publish while LDAP is down.

## The pattern

An anti-corruption layer (Eric Evans, *Domain-Driven Design*) is a translator at
the border between two systems. Each side keeps its own model and its own
words. Only the layer knows both.

```mermaid
flowchart LR
  site["isaqb.org<br/>(static site)"]
  subgraph app["Profile app"]
    core["Profiles<br/>our terms, our rules"]
    db[("SQLite<br/>profiles, waiting changes,<br/>last common state")]
    subgraph acl["Anti-corruption layer"]
      port["Our interface<br/>'organisation directory'"]
      tr["Translator<br/>and checks"]
      ad["LDAP adapter"]
    end
  end
  ldap[("LDAP")]
  core <--> db
  core <--> port
  port <--> tr
  tr <--> ad
  ad <--> ldap
  core -- "export, public fields only" --> site
```

| Part | Does | Knows LDAP? |
|---|---|---|
| Profiles | rules, editing, publishing | no |
| Our interface | "give me all organisations", "change these fields of this organisation" | no |
| Translator | attribute ↔ field, address lines ↔ street, postcode, city, language of a description; refuses what it cannot translate | yes, the attributes |
| LDAP adapter | connection, login, reading, writing, errors | yes, the protocol |

Rules that follow:

1. Outside the layer there are no LDAP names, not even in the database or the export.
2. isaqb.org itself never talks to LDAP. It reads the app's export.
3. The layer reads only a fixed list of attributes. Everything else in an entry, above all personal data, is neither stored nor logged.
4. A second adapter with invented data replaces LDAP in tests and on a developer's computer.
5. If LDAP changes, or another system takes its place, only translator and adapter change.

**Where it lives.** Proposal: a module inside the profile app, not a service of
its own. A service would be one more thing to run, and there is one user so far.
If the member app comes, or a separate one for academic partners, the module becomes a shared package.

## Who has the last word?

Changes in both directions need a rule for the case that both sides change the same thing.

| Approach | How it works | Assessment |
|---|---|---|
| A. One owner per field | Each field can be changed on one side only, the other side gets a copy | Simplest, no conflicts. But an address could be corrected on one side only |
| B. Latest change wins | Compare times | Loses changes silently. LDAP keeps a time per entry, not per field |
| C. Compare with the last common state | For each field the app remembers the value both sides last agreed on, and so sees who changed it | Both sides can change a field. Real conflicts are rare and visible |

**Proposal: A where possible, C where both sides must be able to change a field.**
The name belongs to LDAP (decided on 2026-12-31); logo and social media links belong to the
app. Postal address and descriptions use C:

| App | LDAP | Then |
|---|---|---|
| unchanged | unchanged | nothing to do |
| changed | unchanged | write to LDAP |
| unchanged | changed | take over into the app |
| changed | changed, same value | done, remember it as the common state |
| changed | changed, other value | **conflict**: overwrite neither, show both values to the editorial team |

This also stops changes from going round in circles: a change the app has
written comes back from LDAP as the common state, not as news.

## How the data travels

### From LDAP to the app

| Approach | Assessment |
|---|---|
| Read all entries regularly and compare | There are about 110 organisations, so this is small. Needs nothing special from LDAP and also finds what was missed earlier |
| Read only entries changed since last time (`modifyTimestamp`) | Less data, but misses deleted entries |
| LDAP reports changes by itself (such as syncrepl, RFC 4533) | Fast, but depends on the server and is more work. Not needed if a few hours' delay is fine |
| Gerrit's side delivers a file | Possible if the app must not reach LDAP over the network |

**Proposal:** read all entries once an hour. FR-026 allows 24 hours.

### From the app to LDAP

| Approach | Assessment |
|---|---|
| Write directly while saving | Fails when LDAP is down. If only one of the two writes works, the sides differ |
| Store first, deliver afterwards (outbox) | Works while LDAP is down. The app must repeat deliveries safely |
| The app provides a list of changes, Gerrit's side fetches them | The app needs no write access to LDAP, but there is a second program to maintain |
| Editorial team enters changes in LDAP by hand | Only as an interim solution |

**Proposal:** outbox, with a technical account that may write only the agreed
attributes of the agreed entries. The training dates app already sends its
emails this way.

### When one side is down

- **LDAP is down:** editing and publishing go on. The change and the job "deliver to LDAP" are stored in one step in SQLite, so neither exists without the other. The app retries at growing intervals. If somebody changes the same field again, only the latest value is delivered.
- **The app is down:** LDAP and isaqb.org are not affected. Changes in LDAP need no buffer, because the next reading finds them. If Gerrit's side ever sends changes by itself, it needs a buffer of its own.
- **LDAP refuses a change:** no endless retries. The change is shown to the editorial team with the reason.
- **Something waits longer than a day:** the operator gets an email.
- **LDAP changed just before the app writes:** the write names the old value it expects. LDAP refuses if that value is no longer there, and the comparison above decides.

An organisation sees its published change on isaqb.org in any case. Whether LDAP
has it yet concerns only editorial team and operator.

### Checking for differences

Reading everything regularly already is a check. In addition, proposal:

- once a night the app compares all shared fields and writes a report: differences, organisations on one side only, conflicts, waiting and refused changes,
- the editorial team sees the report in the app and gets an email only if something needs a decision,
- the check **reports**; it repairs only what the table above decides clearly.

**Emergency brake:** if a reading brings no entries, or far fewer or far more
changes than usual, the app takes over nothing and reports it. Otherwise a
faulty reading could empty all profiles. An entry missing in LDAP never deletes
a profile by itself. The other way round, deleting a profile in the app does not
delete the LDAP entry.

## What is stored for this

| Data | What for |
|---|---|
| Link between organisation and LDAP entry | by a stable key such as `entryUUID`, not by name |
| Last common state per shared field | tells who changed something |
| Waiting changes | field, new value, attempts, last error |
| Conflicts | both values, who decided and how |
| Result of each reading | time, number of entries, changes |

The database becomes more than a copy: it holds logos, waiting changes and the
common state. It needs a backup. After an old backup is restored, the app
compares and reports first, before it writes anything to LDAP.

## Later: members and their portrait photos

The same mechanism could serve member profiles, with stricter rules:

- These are personal data. Whether, on what basis and for how long the app may hold them is for the data protection officer (ISS-041).
- When someone leaves the page, photo and texts must go from everywhere: profile, common state, waiting changes, change log, and after a fixed time the backups.
- A deletion must not come back from LDAP at the next reading.
- The app reads and stores only members the page needs, and only the fields it needs.
- Who owns the photo is open: the app alone, or LDAP as well (`jpegPhoto` is the usual attribute).

So the member app should have its own database and its own technical account in
LDAP. Only the code is shared.

## Questions for Gerrit

**Must be answered before building the connection**

1. Which attributes hold name, address and descriptions of providers and academic partners, and how can the two kinds be told apart?
2. Which key of an entry never changes? Is `entryUUID` available, and does it survive a move or a restored backup?
3. May the app write to LDAP at all? Directly, through an interface on your side, or do you fetch the changes?
4. If it may: postal address and descriptions, or more? Never the name. Can the technical account be limited to these attributes and entries?
5. Can the app reach LDAP from where it will run, encrypted?
6. How is the language of a description marked (ISS-024)?

**Good to know**

7. Who changes these entries today, how often, and with which tool? Do other systems write them, and which ones read them?
8. Is the provider's login the organisation's entry itself, or do people have entries of their own that belong to an organisation (issue 116)?
9. Does LDAP hold website, public email, phone or logo of an organisation?
10. Can accredited trainings be read per provider (ISS-014)?
11. Is there a test directory with invented data?
12. How many hours of delay are fine in each direction?
13. Who should be told when something is stuck?

## If this is accepted

It replaces DR-005 (the app only reads LDAP) and changes FR-026 and EIF-002
(LDAP becomes an interface in both directions). A new decision record should
hold the pattern, the rule for conflicts and the way of delivery.
