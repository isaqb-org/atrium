# DIWAN briefing for Atrium: training data and the public training calendar

As of 2026-11-10. From the DIWAN Product Owner (PO) to the Atrium project.

## Reading note

- Purpose: inform Atrium about DIWAN, as input for an LLM knowledge base, and as a basis for Atrium to tell us which data a public training calendar needs that DIWAN does not hold yet.
- "In the prototype" means the contractor reports it as built (reports of 2026-10-02 and 2026-10-05). "Planned" means the project round of 2026-11-02 named it as next work. "Not reported" means the contractor's reports do not say. "Open" means nobody has settled it.
- IDs like REQ-039 are stable handles into DIWAN's requirements record. Ask for any of them.
- Nothing here is a commitment about the final system.

## 1. DIWAN in brief

- DIWAN is iSAQB's register of trainings and their participants, and it issues the official iSAQB participation certificate (FL trainings and AL modules) as a PDF with an online verification (Open Badges 2.0, hosted).
- Rule: no training record in DIWAN, no official iSAQB certificate (REQ-031). The membership meeting of 2026-09-29 carried a motion that makes the use of DIWAN binding for accredited providers, from its productive launch.
- Pilot: real use from January 2027 with up to 5 providers.
- Not in scope now: examination certificates, certification bodies.
- Users: training providers (enter and maintain their trainings), iSAQB staff (see all, maintain master data), trainers (confirm attendance via a one-time mail link, no account), participants (retrieve their certificate via a mail link, no account).
- Login: iSAQB Keycloak (a DEV realm exists; the prototype uses mocked users).
- Builder: an external contractor. The project lead and the contractor own the architecture and decide how things are built.

## 2. DIWAN and the training calendar

In a telco on 2026-11-09, the PO and Atrium agreed: **DIWAN becomes the authoritative source of the data of the public training calendar** (REQ-066). Providers get one place to enter and maintain their trainings, by hand or by connecting their own systems.

| DIWAN | Atrium |
|---|---|
| holds the training data; the provider enters and changes it | reviews entries before publication |
| marks each training as public or in-house | renders the calendar |
| supplies public trainings only, never in-house trainings | distributes the calendar |

- A review result goes back to the provider, who changes the data in DIWAN. Example: two providers publish the same training; it has to become one training with a lead provider and a cooperating provider.
- The review workflow and its edge cases are open.
- The supply route is the project lead's and the contractor's call. The project round of 2026-11-02 discussed a cached JSON feed with a last-modified time, rendered by the website. Nothing is built.
- The earlier plan (the calendar pre-fills DIWAN) is dropped. Providers no longer enter trainings in the calendar.

## 3. How training data enters and changes

1. **Create.** The provider creates a training in the web interface, alone or together with its participants in one step (REQ-014, REQ-056). In the prototype.
2. **Before the start.** A training is registered before it starts. A late registration is possible with a reason and is flagged as an exception; the flag is system-set and the provider cannot remove it (REQ-039).
3. **Entry routes.**
   - Web interface: in the prototype.
   - Upload of a training list (a year's programme, participants later): planned as the first machine route for large providers. CSV; JSON possible; no Excel. Fields named so far include lead provider, cooperating provider, public or in-house. The fields should follow what the calendar captures (round of 2026-11-02, REQ-049).
   - Upload of a participant list, from before the start until completion, updatable: planned (REQ-057).
   - A real API for providers' own systems: wanted by large providers, not in the first stage (REQ-049). Both interviewed large providers already feed the current calendar by tool, and one asked how to avoid duplicates when DIWAN and a provider's CRM are synchronised.
4. **Change.** The provider can change its trainings. Values pre-filled from module master data stay editable. Every change to a training, participant or completion record is kept append-only: who, when, old value, new value, reason (REQ-038). In the prototype.
5. **Completion report.** After the training, the provider (or iSAQB staff) reports completion: the trainers who actually delivered it, and per participant a yes/no attendance meaning at least 75 % (REQ-023). Completion triggers the certificates and the retrieval mails. Attendance locks after completion. In the prototype.
6. **Correction after issuance.** No path today. A correction path will very likely enter the pilot; who may correct is open (REQ-038).

**Who may see and change what.**
- A provider sees and edits only its own trainings; iSAQB staff sees all. In the prototype (REQ-014).
- Cooperation trainings (REQ-064), proposed in the round of 2026-11-02, not built: the lead provider maintains the training data (date, place, and so on); the cooperating provider sees them but cannot change them; it may change the trainer, attendance and completion; both may report completion.
- The authorisation concept (all roles and rights) does not exist yet (REQ-063).

## 4. Data DIWAN holds about a training

Source: the minimum field set (REQ-039). The field set is the working basis of the build; the contractor asked for its confirmation before it hardens.

| Field | Set by | When | In the prototype | Public calendar |
|---|---|---|---|---|
| provider (from the login identity) | system | creation | yes | candidate |
| training type: Foundation, or the AL module | provider | creation | yes | candidate |
| start date, end date | provider | creation | yes | candidate |
| number of training days | provider | creation | yes | candidate |
| duration in hours | provider (pre-filled from master data) | creation | yes | candidate |
| credit points (AL modules) | provider (pre-filled from master data) | creation | yes | candidate |
| delivery mode: in person, online, hybrid | provider | creation | not reported | candidate |
| location (one free field "Ort") | provider | creation | yes | candidate; see gaps |
| public or in-house | provider | creation | no (planned) | decides publication |
| cooperating provider | provider | creation | no (planned) | candidate |
| planned trainers (name and e-mail) | provider | creation | yes | name: open, see gaps; e-mail: never |
| planned participant count | provider | creation | no (planned) | internal |
| created at | system | creation | yes | internal |
| late-registration flag and reason | system / provider | creation | yes | internal |
| trainer accreditation status | system | creation | placeholder only, never checked | internal |
| trainers who actually delivered | provider | completion | yes | internal |
| attendance per participant | provider or trainer | until completion | yes | never (personal data) |
| completion reported at, first certificate issued at, retrieval times | system | after the training | not reported | internal |
| participants (name, e-mail) | provider | before or after the start | yes | never (personal data) |

**Module master data** (maintained by iSAQB staff only): module code, name, level (FL/AL), and per validity period the credit points, target hours and participant cap (12 per trainer, 24 with two trainers). A training is judged by the values valid on its delivery date (REQ-040).

**DIWAN holds no prices.** iSAQB may not set, cap or coordinate training prices (REQ-008).

## 5. Known gaps for a calendar feed

Only gaps that DIWAN's record already names. The calendar's own field list is Atrium's to give.

- **Public or in-house is not built.** Without it the build cannot tell which trainings may be published.
- **Location.** One free field. For in-house trainings a provider may not record a location that identifies its customer (REQ-061). Online trainings also need a place for the certificate (for example the seat of the trainer or provider). No granularity rule exists.
- **No training status.** The requirements have no status such as planned, cancelled or delivered, and no deletion rule. The build has a cancelled state.
- **No merge of duplicates.** The review example (two records become one cooperation training) needs a rule DIWAN does not have.
- **No fixed training identity.** Whether a training is identified by a generated key or by trainer and date is open. A stable public ID for the feed is not discussed.
- **Trainers are free text** (name and e-mail). A maintained trainer list with a selection field is in the backlog; who maintains trainer data at iSAQB is open.
- **Publishing trainer names needs a legal basis.** Publication is a new purpose for personal data. The data protection officer has to assess it; the e.V. seat is being filled.
- **Cooperating provider and planned participant count** are not built (planned).

## 6. What we ask Atrium for

1. The fields a public calendar needs that are not in section 4, each with a short reason.
2. How a review result reaches the provider: inside DIWAN (for example a status on the training) or outside it.
3. The edge cases the review produces besides the duplicate case.
4. What the calendar needs from the feed: update frequency, change and deletion signals, a stable ID.

Nothing in this briefing is a commitment about the final system.
