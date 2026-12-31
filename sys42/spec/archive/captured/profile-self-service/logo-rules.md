# Rules for uploaded logos

Copied on 2026-12-31 from the draft "Self-service for the profiles of training
providers and academic partners" (parts "Decided" and "Logo"):
https://github.com/isaqb-org/atrium/blob/659aba1/sys42/spec/inbox/profile-self-service/organisation-profile-self-service.md
The draft was written by Claude on request of Gernot Starke.

15. Logos: files up to 1 MB. The app resizes and converts them during the upload. Existing logos stay as they are until someone uploads a new one.

**Logo**

- **Given** I upload a file **then** the app checks its real content, not only its name, and refuses what does not fit, with the reason.
- **Given** a valid logo **then** I see how it looks in the white circle, in the list and on the profile before I publish.
- **Given** a new logo **then** the previous one is kept and can be restored.
- **Given** a valid logo **then** the app makes the sizes the site needs from it. It keeps the uploaded file, but never publishes it.
- **Given** an SVG **then** it cannot bring scripts or external references to isaqb.org.

**Rules for new logos.** They replace those of FR-012 (landscape only, at most
500 KB). Decided by Gernot on 2026-12-31:

| Check during the upload | If it fails |
|---|---|
| The content really is PNG, JPG or SVG | refused |
| At most 1 MB | refused |
| Landscape or square, not portrait | refused |
| PNG, JPG: the longer side has at least 600 px | refused, with the measured size. The app never enlarges a logo |
| SVG without scripts and external references | refused |
| Not wider than 4:1 | hint: hardly readable in the circle |
| PNG with transparent background | hint only |

**What the app does with the file:** cut off empty margins, scale the longer side
down to at most 1200 px, convert to WebP, remove notes in the file such as place
and camera. An SVG is converted as well, so no SVG from outside gets onto isaqb.org.

**Why square is fine.** The home page shows logos in white circles of 120 px, and
a square fills a circle better than a wide logo does. There a square logo is to
appear at 80 × 80 px. Until now the site gave every logo a box of 84 × 48 px, so
a square one appeared at only 48 × 48 px. This can change again if people complain.

**No rule for dpi.** It is only a note in the file on how large to print it. On a
screen only the number of pixels counts.

**Today's logos,** measured on 2026-12-31, 109 files without the one SVG: none is
portrait, 9 are square, 18 are wider than 4:1. In 46 the longer side has less than
600 px. All of them stay.
