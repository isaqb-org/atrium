# Concept: Training Dates Interface (`trainings.v1.json`)

- **Status:** Draft `v2` (inbox for review with CTO / Ops / Atrium / DIWAN)
- **Date:** 2026-12-30
- **Changelog:**
  - `v2` — added cooperating providers (`cooperating_provider_ids`), the list of validation rules, unpublished changes with Publish for all of them, linked first and last day, summary and email after every publication, own repository, test hosting. The export stays at `schema_version: 1`, because no producer or consumer uses it yet.
  - `v1` — added required `duration_days` field (and calendar-span sanity rule) to Training records.
- **Implementation status (2026-12-30):** Working prototype in [training-dates-self-service](https://forgejo.isaqb.org/atrium/training-dates-self-service), whose README describes the current behaviour. Steps 1, 2 and 4 of section 5 are open; step 3 is built except for the Keycloak login and the deployment at Hetzner. Two differences from this concept for now:
  - `provider_id` is the address name of the provider on isaqb.org (e.g. `arc42-dr-gernot-starke`), until the LDAP attribute is decided (section 6, question 1).
  - The bulk import accepts dates without `booking_url`. They stay out of the export until the provider adds the link.
- **Scope:** Interface between training-date producers (interim self-service app → future DIWAN) and the static `isaqb.org-site` Astro build.
- **Related context:** `isaqb.org-site` static build (DR-002), Hetzner hosting (CON-004), pull-at-build export pattern established by `tools/glossary-export.mjs` (DR-010 / EIF-010).

---

## 1. Problem & Architectural Approach

After Atrium / `isaqb.org-site` launches (~January 8), DIWAN will need at least 30+ additional days before it can deliver live training dates. During that bridge period, Atrium will operate a small **training-data self-service app** so accredited training providers can maintain their own upcoming dates.

Rather than creating a separate Forgejo repository for training dates—which introduces multi-tenant git authorization risks, permanent git history for high-churn operational data, and a throwaway CI-push pipeline—we define **one stable, read-only HTTP JSON export contract (`trainings.v1.json`)**:

```text
                        ┌─────────────────────────┐
                        │      iSAQB LDAP         │
                        │  (provider_id + auth)   │
                        └──────┬───────────┬──────┘
                               │ auth &    │ canonical
                               │ identity  │ provider_id
                               ▼           │
  Phase 1 (Jan–Feb+):   ┌──────────────┐   │
  66+ Providers ───────▶│ Self-Service │   │
                        │ App (SQLite) │   │
                        └──────┬───────┘   │
                               │           │
  Phase 2 (DIWAN):             │           │
  DIWAN ───────────────────────┼───────────┘
                               │
                               ▼  GET /exports/trainings.v1.json
                               │  (HTTPS, read-only, internal net / token)
                        ┌──────┴──────────────────┐
                        │  isaqb.org-site Build   │
                        │  tools/trainings-export │
                        │  + Zod validation       │
                        │  + join content/providers│
                        └──────┬──────────────────┘
                               │ static HTML (dist/)
                               ▼
                         isaqb.org (Hetzner)
```

### Why this design
- **Zero lock-in:** Cutting over from the interim self-service app to DIWAN is a single environment-variable switch (`TRAININGS_EXPORT_URL`). No changes to Astro templates or site build logic.
- **Minimal security surface:** Providers authenticate exclusively against the self-service app using their existing LDAP credentials. They never receive Forgejo accounts, git write access, or CI trigger secrets.
- **Proven site pattern:** Mirrors `tools/glossary-export.mjs` (`GLOSSARY_EXPORT_URL` → cache → Astro build, with a committed local fallback snapshot `content/data/trainings.json` for offline development).
- **Right storage for the data:** SQLite handles row-level provider ownership, uniqueness constraints, validation, and audit logs cleanly; a ~600–1,500 row JSON export is ~300–800 KB (~50–100 KB gzipped) and parses in milliseconds.

---

## 2. Provider Identity via LDAP Primary Key

Every accredited training provider already has an LDAP account. That account supplies the **single canonical foreign key (`provider_id`)** shared across the self-service app, DIWAN, and `isaqb.org-site`:

1. **Immutable key:** Use an immutable LDAP attribute (e.g., `entryUUID` or an existing stable iSAQB provider ID attribute—to be confirmed with Ops; **do not** use mutable company names or email addresses).
2. **Strict server-side authorization:** The self-service app resolves `provider_id` from the authenticated LDAP/OIDC session and scopes every create/update/delete query to `WHERE provider_id = :session_provider_id`. Providers cannot read drafts or modify dates of any other provider.
3. **Join on `isaqb.org-site`:** Add `provider_id` (matching the LDAP primary key) to each profile in `content/providers/*.md` (enforced in `src/content.config.ts`). During build, `isaqb.org-site` joins `training.provider_id` → provider profile to resolve display name, slug, and profile route. Company renames or slug changes never break training links.

---

## 3. Interface Definition (`trainings.v1.json`)

### 3.1 HTTP Transport & Caching
- **Method & URL:** `GET <TRAININGS_EXPORT_URL>` (e.g. `https://trainings.internal.isaqb.org/exports/trainings.v1.json`)
- **Access control:** Served over Hetzner private network and/or protected by a read-only `Authorization: Bearer <token>` header (`TRAININGS_EXPORT_TOKEN`). Never requires write credentials.
- **Headers:**
  - `Content-Type: application/json; charset=utf-8`
  - `ETag` and `Last-Modified` supported (enables cheap CI polling / `304 Not Modified`)
  - `Content-Encoding: gzip` (optional)
- **Scope of records:** Only active, non-cancelled upcoming trainings (`end >= today`). The site build still filters `start >= today` defensively.

### 3.2 Payload Example

```json
{
  "schema_version": 1,
  "source": "self-service",
  "generated_at": "2027-01-10T08:15:00Z",
  "trainings": [
    {
      "id": "ss-6119",
      "provider_id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "cooperating_provider_ids": ["b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e"],
      "level": "advanced",
      "module": "AGENTA",
      "start": "2027-01-26",
      "end": "2027-01-28",
      "duration_days": 3,
      "format": "online",
      "language": "de",
      "location": null,
      "booking_url": "https://www.wps.de/schulungen/isaqb/agenta/2027-01-26",
      "trainer": "Benjamin Brachert",
      "updated_at": "2027-01-09T14:22:00Z"
    },
    {
      "id": "ss-6120",
      "provider_id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "cooperating_provider_ids": [],
      "level": "foundation",
      "module": null,
      "start": "2027-02-09",
      "end": "2027-02-12",
      "duration_days": 4,
      "format": "classroom",
      "language": "en",
      "location": {
        "country": "DE",
        "city": "Hamburg"
      },
      "booking_url": "https://www.wps.de/schulungen/isaqb/cpsa-f/2027-02-09",
      "trainer": null,
      "updated_at": "2027-01-09T14:25:00Z"
    }
  ]
}
```

### 3.3 Field Specification

#### Envelope
| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `schema_version` | integer | Yes | Must be `1`. Breaking changes bump version (`v2`). |
| `source` | enum | Yes | `"self-service"` \| `"diwan"` \| `"snapshot"` |
| `generated_at` | string | Yes | ISO 8601 UTC timestamp (`YYYY-MM-DDTHH:MM:SSZ`). |
| `trainings` | array | Yes | Array of Training records, sorted by `(start, id)`. |

#### Training Record
| Field | Type | Required | Rules & Rationale |
| --- | --- | --- | --- |
| `id` | string | Yes | Unique opaque string, namespaced by producer (`ss-<id>`, `diwan-<id>`). Prevents integer collisions across migration. |
| `provider_id` | string | Yes | Immutable LDAP primary key of the **main** training provider. Must match a known profile in `content/providers/`. |
| `cooperating_provider_ids` | array of strings | Yes | 0 to 3 keys of cooperating training providers, in the order entered. `[]` if there are none. No repeats, never the main provider. Each must match a known profile. |
| `level` | enum | Yes | `"foundation"` \| `"advanced"`. |
| `module` | string \| `null` | Yes | `null` when `level === "foundation"`. Canonical iSAQB module code (e.g. `"DDD"`, `"AGENTA"`) when `level === "advanced"`. |
| `start` | string | Yes | ISO date `YYYY-MM-DD`. |
| `end` | string | Yes | ISO date `YYYY-MM-DD`, must satisfy `end >= start`. (No pre-formatted `date_text`; Astro formats per page locale.) |
| `duration_days` | integer | Yes | Actual number of training days (`>= 1`, must satisfy `duration_days <= (end - start + 1)`). Explicit rather than derived from `start`/`end`: Foundation is commonly 3 or 4 days, Advanced modules are often 3 or extended to 4 days by providers, and courses spanning weekends or split-week online blocks cover more calendar days than actual training days. |
| `format` | enum | Yes | `"online"` \| `"classroom"`. |
| `language` | string | Yes | ISO 639-1 lowercase code (`"de"`, `"en"`, `"fr"`, …). Enables proper localized display in EN/DE/future languages. |
| `location` | object \| `null` | Yes | Required `{ "country": "<ISO-3166-1 alpha-2>", "city": "<string>" }` when `format === "classroom"`. `null` when `format === "online"`. Fixes untranslated `"Cologne, Germany"` strings. |
| `booking_url` | string | Yes | Valid `https://` (or `http://`) URL pointing to the provider's booking/course page. **Never empty** (prevents inert booking links). |
| `trainer` | string \| `null` | No | Optional display name. Omit or `null` if not published (verify GDPR consent). |
| `updated_at` | string | Yes | ISO 8601 UTC timestamp of last modification. |

### 3.4 Validation, Uniqueness & Fault Isolation
- **Producer-side (SQLite):**
  - Enforce all field rules on write; reject missing/invalid `booking_url`, `end < start`, `duration_days < 1`, `duration_days > (end - start + 1)`, or classroom rows without `location`.
  - Enforce uniqueness on `(provider_id, level, module, start, end, format, language, COALESCE(city, ''))` to prevent duplicate entries (rule R1 in 4.4). Check rule R2 across providers when publishing.
  - Keep an internal `audit_log` table (`timestamp`, `actor_ldap_dn`, `provider_id`, `action`, `record_id`, `diff_json`, `publication_id`) that is **never** exported.
- **Consumer-side (`isaqb.org-site` build):**
  - Validate envelope and records with a shared **Zod schema** (exported as JSON Schema for DIWAN & the self-service app).
  - **Fail closed** (abort build, keep live site unchanged, alert maintainers) if:
    - HTTP fetch fails / times out / returns non-200,
    - JSON or envelope is invalid or `schema_version !== 1`, or
    - valid upcoming count drops below a configurable sanity floor (e.g. `TRAININGS_MIN_COUNT=50`, protecting against accidental table wipe).
  - **Row-level quarantine (production resilience):** If a single row has an unknown `provider_id` or malformed field (e.g. during DIWAN cutover), log a prominent build warning / metric entry and skip that row rather than blocking the other 65 providers—while keeping strict-fail mode in staging/CI tests. If only a cooperating provider is unknown, drop that key and keep the row.

### 3.5 Rebuild Triggering & Freshness
1. **On every push to `main`:** CI fetches the latest `trainings.v1.json` as part of `astro build`.
2. **On data changes (debounced):** Either:
   - **Polling (simplest, zero inbound webhook surface):** A lightweight CI cron runs every 30 minutes, sends a conditional `GET` with `If-None-Match` (`ETag`), and triggers a build+deploy **only** on `200 OK` (skipping on `304 Not Modified`), **or**
   - **Debounced webhook:** Self-service app pings Forgejo workflow dispatch at most once per 15 minutes when changes are saved.
3. **Nightly expiry build (00:05 UTC):** Rebuilds the static site so yesterday's trainings disappear cleanly each morning even if no edits occurred.

---

## 4. Interim Self-Service App (Minimal Scope)

Keep the interim app intentionally small and disposable:
- **Code:** a repository of its own on iSAQB's Forgejo.
- **Stack:** Single container on Hetzner behind Traefik; SQLite in WAL mode on a persistent volume + automated encrypted nightly backups.
- **Auth:** iSAQB's Keycloak, backed by LDAP; session maps strictly to `provider_id`.
- **UI:** Login → list own upcoming dates → Add / Change / Duplicate / Remove → unpublished changes → Publish → summary.
- **Export endpoint:** Serves `/exports/trainings.v1.json` directly from SQLite (cached in memory with an `ETag` invalidated on every publication). Unpublished changes are never exported.
- **Non-goals:** No profile editing (remains in `content/providers/`), no accreditation administration, no payments or exam bookings.

### 4.1 Pages

1. **Your training dates:** paginated list, with filters for date, training, place and status. Every row offers Change, Duplicate and Remove. Cooperating providers appear below the training name in a smaller font.
2. **Not published yet**, a box below the list: every new, changed or removed date with its old and new values, and Undo for each. **Publish** and **Discard all** always apply to the whole box.
3. **Rules for training dates**, a box below the other two: names the validation rules of 4.4.
4. **Edit page**, for Add, Change and Duplicate, with OK and Cancel. OK only adds the change to "Not published yet".
5. **Summary**, after every publication (4.5).

Every page shows the iSAQB logo, the provider's logo and the username. Yellow and black stripes on the left and right edges warn that live data is being edited. Removing a date takes two confirmations: one on the row, one when publishing.

### 4.2 First and last day set each other

- When the user chooses the first day, the app sets the last day: `end = start + duration_days - 1`. Example: 4 training days from 2 March end on 5 March.
- When the user chooses the last day first, the app sets the first day: `start = end - duration_days + 1`.
- The calculation counts calendar days, including weekends. The user can correct the calculated day, for example for a course in two parts.
- A day the user has chosen is never overwritten. Once both have been chosen, the app calculates nothing more.
- If the number of training days changes after one day was chosen, the app calculates the other one again.

### 4.3 Main provider and cooperating providers

- The provider who enters a date is its **main provider** (`provider_id`). Only the main provider can publish, change or remove it.
- The main provider can name up to **3 cooperating providers** (`cooperating_provider_ids`). The field is optional.
- They are picked from a dropdown with incremental search over all training providers. Free text is not accepted. Each one can be removed again.
- The main provider itself and providers already picked are not offered.

### 4.4 Validation rules

More rules will follow. Each rule therefore has one entry in a rule list in the code: an ID, a name and explanation in every language, and its check. The rules box and the checks both use this list, so a new rule appears in the box automatically.

| ID | Rule | Check |
| --- | --- | --- |
| R1 | No duplicates | The provider has no other date with the same level, module, start, end, format, language and city. |
| R2 | Only the main provider publishes a date | Refused if another provider has published the same date (the fields of R1) and names this provider as cooperating, or if a provider named as cooperating has published the same date itself. |

- Rules are checked when the user chooses OK, and again on the server when publishing, because other providers may have published in the meantime.
- If one change breaks a rule on publishing, nothing is published. The app names the change and the rule.
- R2 compares only published dates, so no provider learns about another's unpublished changes.
- The field rules of 3.3 (required fields, valid link, sensible days) apply as well. Their errors appear at the field; the rules box does not list them.

### 4.5 Summary and email after every publication

- **Summary for the user:** lists every new, changed and removed date with old and new values, who published it and when.
- **Email:** the same summary goes to a configurable address (`PUBLISH_MAIL_TO`), one email per publication. An empty value switches it off.
- **Reliability:** the email is stored in the same database transaction as the publication and sent afterwards, with retries. A failing mail server never blocks or undoes a publication. An email that finally fails is logged as an error.
- **Reviews:** the email makes a review *after* publication possible. It does not hold a change back, in line with DR-006, which so far covers profiles only.
- **Mail server:** EIF-004 lists three kinds of email today. This would be a fourth.

### 4.6 Test hosting until the Hetzner machine exists

The container can run on Fly.io for a limited test: one machine in Frankfurt with one volume. Conditions:

- Test only. CON-004 rules out a separate hosting service for production.
- The test login checks no password, and the demo is open to everyone with its address. So it holds test data only, never dates that must stay correct.
- Test data without trainer names, and `PUBLISH_MAIL_TO` set to a team address.
- The iSAQB site build never reads the export of the test app.

---

## 5. Implementation & Testing Plan

### Step 1 — Align LDAP Key & Freeze `v1` Schema (1–2 days)
- [ ] Confirm with Ops/CTO which immutable LDAP attribute serves as `provider_id` (e.g. `entryUUID` or iSAQB provider number) and confirm DIWAN uses the same key.
- [ ] Populate `provider_id` in all `content/providers/*.md` profiles and add `provider_id: z.string()` to `src/content.config.ts`.
- [ ] Publish the canonical `trainings.v1.schema.json` (and matching Zod schema) so Atrium, the interim app, and DIWAN validate against the exact same definition.

### Step 2 — Build `isaqb.org-site` Consumer Integration (1–2 days)
- [ ] Add `tools/trainings-export.mjs` (parallel to `tools/glossary-export.mjs`) supporting `TRAININGS_EXPORT_URL`, optional `TRAININGS_EXPORT_TOKEN`, `TRAININGS_EXPORT` local override, and fallback to `content/data/trainings.json`.
- [ ] Register `trainingsExport()` in `astro.config.mjs`.
- [ ] Migrate `content/data/trainings.json` fixture and `src/lib/site.ts` (`getTrainings()`, `getFacets()`) to the `v1` schema: join by `provider_id`, display `duration_days` (e.g. `"3 days"` / `"4 Tage"`), format dates/months/languages/countries per page locale, remove reliance on `date_text`.
- [ ] Show cooperating providers in the training finder, each linked to its profile.
- [ ] Surface `generated_at`, `source`, row count, and any quarantined rows in `tools/site-metrics.mjs` (`/site-metrics/`).

### Step 3 — Build Interim Self-Service App (3–5 days)
- [ ] Create the repository on Forgejo.
- [ ] Implement SQLite schema (`trainings`, `cooperating_providers`, `pending_changes`, `audit_log`, `mail_outbox`), migrations, and strict constraints (`booking_url`, `end >= start`, `duration_days`, classroom `location`, uniqueness).
- [ ] Wire LDAP/OIDC login and enforce `provider_id` ownership middleware on all routes.
- [ ] Implement the pages of 4.1, the linked days of 4.2 and the provider search of 4.3.
- [ ] Implement the rule list of 4.4 with R1 and R2.
- [ ] Implement publication with summary and email (4.5).
- [ ] Implement the `/exports/trainings.v1.json` endpoint with `ETag`.
- [ ] Seed SQLite with the cleaned current trainings snapshot (fixing the 41 missing URLs and duplicate rows during import).
- [ ] Deploy behind Traefik on Hetzner with private-network / bearer-token access for the CI runner and nightly SQLite backups.

### Step 4 — Wire CI Rebuild Cadence (0.5–1 day)
- [ ] Configure `TRAININGS_EXPORT_URL` (and token secret if needed) in Forgejo CI for `isaqb.org-site`.
- [ ] Add 30-minute `ETag`-checked rebuild cron + nightly 00:05 UTC expiry rebuild workflow.

### Step 5 — Test Matrix (Before Go-Live & Before DIWAN Cutover)

| Category | Test case | Expected result |
| --- | --- | --- |
| **Contract** | Validate export output against `trainings.v1.schema.json` | 0 schema errors; 100% valid `booking_url` & `duration_days` (`1..calendar_span`); 0 duplicate keys. |
| **Auth / Security** | Provider A attempts `PUT`/`DELETE` on Provider B's training ID | HTTP `403`/`404`; audit log untouched for B. |
| **Auth / Security** | Unauthenticated `GET /exports/trainings.v1.json` from public internet | Blocked by network policy or HTTP `401`. |
| **Rules** | Provider enters a date it already has | Refused with R1, on OK and on publishing. |
| **Rules** | B enters a date that A has published with B as cooperating provider | Refused with R2; the message names A. |
| **Rules** | B's date becomes a duplicate after OK, because A publishes first | Publishing refused as a whole; the app names the change and the rule. |
| **Cooperation** | Pick a fourth cooperating provider, the main provider itself, or free text | Not possible in the form; the server refuses it too. |
| **Linked days** | 4 training days, first day 30 March 2027 | Last day becomes 2 April 2027. A day the user chose is never overwritten. |
| **Publication** | Publish 3 changes | Summary shows all 3; exactly one email goes to `PUBLISH_MAIL_TO`. |
| **Publication** | Mail server is down | Publication succeeds; the email is sent once the server is back. |
| **Site Build (Happy)** | Local offline `npm run build` without `TRAININGS_EXPORT_URL` | Succeeds using `content/data/trainings.json`. |
| **Site Build (Happy)** | Build with live `TRAININGS_EXPORT_URL` | All rows join to `content/providers/`, localized DE/EN months & countries render, `check-links.mjs` passes. |
| **Fault Tolerance** | Export URL returns `500` / times out / invalid JSON / `< 50` rows | Build exits non-zero; previous live site remains deployed. |
| **Fault Tolerance** | 1 row carries an unknown `provider_id` or bad URL | Staging build fails; production build quarantines row with warning and publishes remaining valid rows. |
| **Freshness** | Provider adds a date in self-service app | Appears on staging/live site within rebuild window (≤30 min) and disappears automatically after `start` passes on nightly build. |
| **DIWAN Cutover** | Point staging `TRAININGS_EXPORT_URL` at DIWAN's `trainings.v1.json` | Full `make check` + visual diff passes with zero code changes to `isaqb.org-site`. |

---

## 6. Open Questions to Confirm

1. **Exact LDAP primary key attribute:** `entryUUID`, `uid`, or an existing iSAQB-specific attribute (and is it already stored in DIWAN)?
2. **Accreditation check:** Should the self-service app restrict a provider's module dropdown to modules they are accredited for (sourced from LDAP/DIWAN), or allow selection with a warning?
3. **Trainer names:** Is GDPR consent in place to publish trainer names publicly, or should `trainer` default to `null`?
4. **Update latency:** Is a 30-minute `ETag`-polled rebuild fast enough for providers, or do we need a debounced publish webhook (5–15 min)?
5. **Undated e-learning:** Current snapshot has 2 undated e-learning entries—should `v1` stay strictly dated courses, or add an optional `self_paced: boolean`?
6. **Naming a cooperating provider:** Does it have to agree first? Proposal: no agreement step; it can object to the main provider or iSAQB. Should it get an email when it is named?
7. **View for cooperating providers:** Should a date also appear, read-only, in the list of each cooperating provider, and on its provider page on isaqb.org? Proposal: yes to both.
8. **Accreditation of cooperating providers:** Does each one need accreditation for the module, or only the main provider?
9. **Review by email:** Is a review after publication enough, or should some changes wait for approval? The second would need a new decision, because DR-006 publishes profile changes without review.
