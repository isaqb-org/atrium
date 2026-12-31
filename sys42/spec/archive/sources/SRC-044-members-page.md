---
id: SRC-044
type: source
title: Members page
status: captured
created: 2026-12-24
updated: 2026-12-24
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/members-page.md"
captured: 2026-12-24
sha256: d9d6fafb9173ef47029e3c1abfea915cfa90caec86cddc64ad58128f92436329
captured-pages: ["[[FR-041-members-page-and-member-self-service]]", "[[FR-042-show-the-public-members-page]]", "[[FR-043-filter-the-members-by-body-and-training]]", "[[FR-044-edit-the-own-member-profile]]", "[[FR-045-leave-the-members-page]]", "[[FR-046-show-the-supporting-members]]", "[[DT-046-member-profile]]", "[[RDM-007-members-page-with-self-service]]", "[[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs]]", "[[ISS-040-where-are-member-profiles-stored]]", "[[ISS-041-may-members-be-listed-publicly-by-default]]", "[[DT-004-member]]", "[[DT-029-admin-apps]]", "[[DT-034-content-tag]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[STK-003-member]]", "[[STK-011-executive-board]]", "[[EIF-002-isaqb-ldap-directory]]", "[[CTX-001-atrium-context]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[QR-006-a-profile-change-is-public-within-one-hour]]", "[[ISS-030-what-does-the-login-page-offer-each-group]]"]
---

# Members page

Note: the executive board wants a public members page, on which members maintain their own entry.

## Closing round
1. Does LDAP hold the member data, where are member profiles stored, and does the data protection officer agree to the listing by default? → Open, see [[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs]], [[ISS-040-where-are-member-profiles-stored]] and [[ISS-041-may-members-be-listed-publicly-by-default]].
2. When does the members page come? → As a roadmap entry of its own after the first provider self-service, without a date until these Issues are settled.
3. In what order do members appear? → Alphabetical by last name, everyone on one page.
4. Can members be found by name through search? → In the site search yes, in search engines no, at least at first.
5. Which limits apply to photo and text? → JPG or PNG, at least 400 × 400 px, at most 2 MB, cropped square by atrium. Text up to 60 words, in German, English or both.
6. Who maintains logo and link of the supporting companies? → The iSAQB office, at first.
7. Is 50 % of the listed members with a photo after six months the right success metric? → Yes, as a first target.
8. Does the member profile answer ISS-030? → In part. The Issue stays open for accounts without any service.

## Decisions in the opening round
- The site gets a public list of members. This replaces the earlier rule that the site has no such list.
- Active, passive and honorary members are listed by default. Supporting companies get a section of their own with logo and link.
- Without any action by the member, only name and roles in iSAQB bodies are public. Everything else, photos included, needs the member to add, confirm or agree to it.
- iSAQB maintains name, member status, roles in bodies and accreditations as trainer. The member maintains photo, company, city, short text, website and social media links. Email, phone and postal address are never shown.
- The page does not show the member status, except for honorary members.
- A member can leave the page at any time, by a switch or through the iSAQB office. The entry with its photo is gone within one hour and stays off when the LDAP data is copied again.
- Every member is told by email at least four weeks before the page goes live.
- Whoever leaves the association disappears from the page within 24 hours, and photo and texts are deleted.
