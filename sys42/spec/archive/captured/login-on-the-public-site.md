# Login on the public site

Status: note, 2026-12-23, written by Claude at the product owner's request.

Every page of isaqb.org offers one login for everybody with an account.

- Now: training providers and academic partners, to maintain their profiles.
- Later: members, for several self-service actions. The executive board, the
  CTO and atrium members, for statistics.

## Proposal

- The link "Log in" is the last line of the More panel and of the phone menu,
  and stands in the bottom bar of the footer. The header bar has no room.
- It leads to a login page with a brief explanation, "Log in" and "Cancel".
- For testing, the page has fields for username and password. They are
  connected to nothing, and entries are neither sent nor stored.
- In the real version Keycloak asks for the password (CON-003), and the page
  only leads there.

Related: CON-003, EIF-008 (Keycloak), FR-012 and FR-025 (edit the own
profile), QR-005 (the public site works without the admin app).

## Open questions

1. Which self-service actions do members get?
2. Where does each group land after the login?
3. Brand guide 1.0 gives the More panel exactly two groups. Does the guide
   get the login line?
