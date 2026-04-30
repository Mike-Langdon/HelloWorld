# Byline: "Created by Claude & Mike Langdon"

## Context

The Earth Rise page is a full-screen hero (100vh) with a photograph and title. It has no attribution. Adding a byline credits both collaborators (Claude and Mike Langdon) without disrupting the visual impact of the hero image.

## Design

A thin footer bar placed directly below the hero section. The footer is outside the hero div so it sits beneath the full-screen image rather than overlaying it.

**Placement:** `<footer>` element after `.hero` in `public/index.html`

**Text:** `Created by Claude & Mike Langdon`

**Styles:**
- `background: #111`
- `color: rgba(255, 255, 255, 0.6)`
- `font-family: Georgia, 'Times New Roman', serif`
- `font-size: 0.75rem`
- `letter-spacing: 0.12em`
- `border-top: 1px solid rgba(255, 255, 255, 0.07)`
- `padding: 9px 0`
- `text-align: center`

## Files Changed

- `public/index.html` — only file modified

## Verification

1. Run `docker compose up --build` (or `docker compose up` if already built)
2. Open `http://localhost:8080`
3. Scroll to bottom — a thin dark bar should appear below the hero image with the byline text in small, faint serif type
4. Confirm font is clearly smaller than the "EARTH RISE" title
