# CTP University — Hugo site (GitHub Pages)

Hugo scaffold for CTP University, built from the real content of the
[ctp-university](https://github.com/ctp-university) GitHub organization:
`ctpsci-courses` (CTPSci curriculum framework — catalog + Phase I source texts) and `ctp-sci` (the CTPSci
knowledge base, CC BY-NC 4.0).

**Repo (created Dec 7, 2026, on Resofactor's approval; moved to the hyphenated org Dec 7, 2026, on his "i want hyphenated version"):**
`ctp-university/ctp-university.github.io` → https://ctp-university.github.io/

## What is in place (Dec 7, 2026)

- Repo `ctp-university/ctp-university.github.io` created and live on GitHub Pages (moved from `CTPUniversity/CTPUniversity.github.io`, Dec 7, 2026).
- Homepage hero with a 3-slide rotator banner (left/right arrows, wrap-around, 5s auto-rotation restarting on manual click) — CTP content only.
- `hugo.toml` — baseURL, title, Goldmark unsafe (raw HTML in content passes through).
- `content/` — home, about, `courses/` (8 Phase I framework source texts + catalog index — the courses themselves come later),
  `library/` (CTPSci reading docs grouped by core / applications / investors).
- `layouts/` — minimal base/list/single templates in the CTP University dark
  style (gold accent, Orbitron for brand/headings only). Full Nuke-theme
  integration is still owed — this scaffold renders cleanly but is not yet
  themed to the shared CTPVerse theme.
- `static/css/main.css` — the portal stylesheet; `static/fonts/` — Orbitron.

## Still owed

- Nuke/shared-theme integration to match the other 12 CTPVerse Hugo sites.
- Courses come later: the pages present the curriculum framework; course pages open as the full curriculum system is developed and their lessons are written.
