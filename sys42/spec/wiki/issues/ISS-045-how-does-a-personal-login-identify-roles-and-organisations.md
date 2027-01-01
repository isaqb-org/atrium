---
id: ISS-045
type: issue
title: How does a personal login identify roles and organisations?
status: open
created: 2026-12-30
updated: 2027-01-01
sources: ["[[SRC-038-login-on-the-public-site]]", "[[SRC-044-members-page]]", "[[SRC-058-self-service-for-organisation-profiles]]"]
related: ["[[FR-032-log-in-from-every-page]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[EIF-002-isaqb-ldap-directory]]", "[[EIF-008-keycloak]]", "[[QR-004-every-account-reaches-only-its-own-profile]]", "[[FR-044-edit-the-own-member-profile]]", "[[ISS-030-what-does-the-login-page-offer-each-group]]", "[[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs]]", "[[STK-012-product-owner]]", "[[STK-009-is-wg]]", "[[DT-053-organisation-profile-app]]", "[[FR-012-edit-the-own-provider-profile]]", "[[ISS-053-who-belongs-to-the-editorial-team-and-how-does-atrium-know]]"]
tags: [issue]
severity: major
kind: question
category: requirements
raised-by: human
owner: "[[STK-012-product-owner]]"
resolved: null
---

# How does a personal login identify roles and organisations?

**What's unresolved.** A person signs in with a personal account. Which identifiers does [[EIF-008-keycloak|Keycloak]] supply for that person, their organisations and their groups? Who grants and withdraws each permission? Can several people act for the same organisation, and can one person act for several?

A person may maintain a training provider's dates and sit on the executive board. Others represent an academic partner, belong to a working group or are members only. Which affiliations grant access? How does each service make clear whose data the person is editing?

What does “Your services” show beside the username? Where do the optional personal photo and organisation logos come from? Which sessions end when the person logs out, including those in the connected services?

**Affects.** [[FR-032-log-in-from-every-page|FR-032]], [[FR-033-show-the-services-an-account-may-use|FR-033]], [[EIF-008-keycloak|EIF-008]], [[QR-004-every-account-reaches-only-its-own-profile|QR-004]].

**Context / evidence.** [[ISS-030-what-does-the-login-page-offer-each-group|ISS-030]] combines the services of all roles. The login interface describes one organisation. [[ISS-039-does-ldap-hold-the-member-data-that-the-members-page-needs|ISS-039]] asks which member data the [[EIF-002-isaqb-ldap-directory|directory]] holds. The personal photo shown after login may differ from the photo a member publishes under [[FR-044-edit-the-own-member-profile|FR-044]]. In the [[DT-053-organisation-profile-app|organisation profile app]], a person who belongs to several organisations chooses one first ([[FR-012-edit-the-own-provider-profile|FR-012]]). The assignment to a training provider comes from LDAP ([[SRC-058-self-service-for-organisation-profiles#Closing round|SRC-058, Q10]]). GitHub: [isaqb-org/atrium issue 116](https://github.com/isaqb-org/atrium/issues/116).

**Options.**
1. Show the person once. Ask which organisation to act for only when a service offers a choice. Personal services remain available throughout.
2. Select an organisation on the services page. Show that choice in every affected service and let the person switch organisations there.

**Resolution.** Open.
