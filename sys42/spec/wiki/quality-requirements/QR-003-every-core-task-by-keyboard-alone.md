---
id: QR-003
type: quality-requirement
title: "Every core task by keyboard alone"
status: draft
created: 2026-12-07
updated: 2026-12-31
sources: ["[[SRC-023-requirement-every-core-task-by-keyboard-alone]]"]
related: ["[[GOAL-002-excellent-usability]]", "[[QR-002-every-javascript-feature-has-a-fallback]]", "[[FR-008-operate-the-search-by-keyboard]]", "[[DT-029-admin-apps]]", "[[DT-028-training-finder]]", "[[ISS-004-provider-profiles-in-atrium-or-diwan]]", "[[ISS-008-core-tasks-for-alumni-members-and-employers]]", "[[DR-003-keep-provider-and-academic-partner-profiles-in-atrium]]", "[[FR-053-find-an-accredited-training]]"]
tags: [quality-requirement, accessibility]
dimensions: [usable]
priority: must
testable: true
---

# Every core task by keyboard alone

**Q42 dimensions.** Usable (accessibility).

**Scenario (Q42 quality scenario).** > follows [[Q42]]

- **Source.** A visitor who uses no mouse: a keyboard user, a screen reader user, or someone using a device that acts like a keyboard.
- **Stimulus.** Does one of the core tasks of [[GOAL-002-excellent-usability|GOAL-002]] with the keyboard alone, for example finding an accredited training in the [[DT-028-training-finder|training finder]] up to the booking link.
- **Environment.** Normal operation, on the public site and in the [[DT-029-admin-apps|admin apps]].
- **Response.** atrium lets the visitor reach and operate every control the task needs by keyboard, and always shows clearly where the focus is.
- **Measure.** For each core task, an automated end-to-end test that uses no mouse passes. At every step, the test also checks that the focused element shows a visible focus indicator that is not hidden by other content (WCAG 2.4.7, 2.4.11).

**Applies to.** Every core task of [[GOAL-002-excellent-usability|GOAL-002]]; [[FR-008-operate-the-search-by-keyboard|FR-008]] is one concrete case.
**Tensions.** —

> [!note] Notes
> - The [[DT-029-admin-apps|admin apps]] are in scope, but they have no core tasks yet: maintaining the provider profile is no core task. The admin apps may have lower accessibility requirements than the public site. Core tasks added later, also from [[ISS-008-core-tasks-for-alumni-members-and-employers|ISS-008]], fall under this requirement. Set by the human, 2026-12-07.
> - The visible-focus check in the measure and the priority Must were set by the human, 2026-12-07.
> - Overlaps with the iSAQB's aim of WCAG 2.2 AA (2.1.1 Keyboard, 2.4.7 Focus Visible), which is not captured yet. This requirement adds a test per core task.
