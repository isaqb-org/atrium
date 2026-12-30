# Story: check training dates by rules

Related: "Maintain training dates in atrium until DIWAN goes live" (FR-034).
Priority: must.

**As** a training provider **I want** atrium to check my training dates while
I enter them, **so that** prospects find correct dates without duplicates.

| Rule | Content | Effect |
|---|---|---|
| R1 | A provider cannot enter the same training twice with the same days, format, language and city. | refuses |
| R2 | Only the main provider publishes a date. Its cooperating providers, up to 3, do not enter it again. | refuses |
| R3 | Another provider lists the same classroom training on the same days, in the same language and city, and neither names the other as cooperating provider. | warns |
| R4 | Main and cooperating provider list the same classroom training on the same days, but in different cities. | warns |
| R5 | Every date has a booking link. If an import has none, it takes the provider's homepage. | refuses |
| R6 | A course that runs over more than 7 days states how many of them are training days. | refuses |
| R7 | The city field names a city, not a country. | refuses |
| R8 | Accreditation. | open |
| R9 | The main provider of a date cannot be its cooperating provider too. | refuses |

**Acceptance criteria.**
- Given a date breaks a rule that refuses, when I enter or publish it, then
  atrium does not accept it and names the rule and the reason.
- Given a date breaks a rule that warns, when I enter or publish it, then
  atrium shows the warning, and I can still publish.
- Given I edit a training date, then I can read all rules there.

More rules may follow.

Origin: email from the executive board, 2026-12-30, and the discussion of it.
