---
id: SRC-071
type: source
title: Events page
status: captured
created: 2027-01-01
updated: 2027-01-01
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/isaqb-org-pages/events-page.md"
captured: 2027-01-01
sha256: f07030c1c842e221ae65de95a76640ee19f30382af74aa95012752df6db5b050
captured-pages: ["[[DT-055-event]]", "[[FR-073-show-upcoming-and-past-events]]", "[[ISS-052-does-the-events-page-list-every-community-meetup]]", "[[ISS-053-who-belongs-to-the-editorial-team-and-how-does-atrium-know]]", "[[STK-007-editorial-team]]", "[[DT-034-content-tag]]", "[[FR-007-search-all-public-content]]", "[[ISS-045-how-does-a-personal-login-identify-roles-and-organisations]]", "[[CC-001-information-architecture]]", "[[RDM-001-first-production-release-of-isaqb-org]]"]
---

# Events page

Note on what the events page shows for each event, and how events become past events.

## Closing round
1. Which events may be listed? → Only those that iSAQB organises or co-organises.
2. How long do past events stay listed? → For good, newest first.
3. Which priority and release? → Must, for the first release.
4. Does Events stay in the header? → Yes, for now.

## Decisions in the opening round
- The conferences are listed with their dates, the community meetups for now as one standing entry. Whether each meetup is listed is open, see [[ISS-052-does-the-events-page-list-every-community-meetup|ISS-052]].
- The editorial team maintains all events. Who belongs to the team still has to be defined, probably as a group in LDAP with employees of the GmbH, the product owners of atrium and others, see [[ISS-053-who-belongs-to-the-editorial-team-and-how-does-atrium-know|ISS-053]].
