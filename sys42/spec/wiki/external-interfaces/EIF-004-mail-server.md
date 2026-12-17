---
id: EIF-004
type: external-interface
title: Mail server
status: draft
created: 2026-12-17
updated: 2026-12-17
sources: ["[[SRC-035-context-systems]]"]
related: ["[[CTX-001-atrium-context]]", "[[FR-014-manage-provider-accounts]]", "[[FR-027-sign-up-for-the-newsletter]]", "[[FR-028-tell-a-provider-when-its-accredited-curricula-change]]", "[[STK-008-operator]]"]
tags: [external-interface]
partner: "iSAQB's mail server, which sends atrium's emails"
tier: support
short-title: "Mail server"
flows: 
  - { data: "Confirmation of a newsletter sign-up", direction: outbound, format: "email (SMTP)", trigger: "A visitor signs up for the newsletter", label: "confirmations" }
  - { data: "Notice of changed accredited curricula", direction: outbound, format: "email (SMTP)", trigger: "The LDAP copy job finds a change", label: "notices" }
  - { data: "Weekly list of changed profiles", direction: outbound, format: "email (SMTP)", trigger: "Once a week", label: "digest" }
---

# Mail server

**Purpose.** atrium sends three kinds of email through it: the confirmation of a newsletter sign-up ([[FR-027-sign-up-for-the-newsletter|FR-027]]), the notice to a provider whose accredited curricula changed ([[FR-028-tell-a-provider-when-its-accredited-curricula-change|FR-028]]), and the operator's weekly list of changed profiles ([[FR-014-manage-provider-accounts|FR-014]]). There is no contact form, so no contact-form mails ([[FR-016-find-the-right-contact-for-a-concern|FR-016]], [[SRC-035-context-systems#Decisions in the opening round|SRC-035]]).

**Flows.** Outbound only. atrium receives no email.

**Belongs to.** [[CTX-001-atrium-context|atrium context]]

> [!note] Open points
> None.
