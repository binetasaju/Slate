# Slate

A tiny call sheet web app for a shoot day. No backend and no sign-in.

**Live demo:** _add your Vercel URL here_

## What it does
- Shoot day details: title, date, location, general call time.
- Scenes (number, description, time, INT/EXT, DAY/NIGHT) and cast (name, character, call time): add, edit, delete.
- A read-only call sheet with one timeline of scenes and cast calls, earliest first, general call on top.
- Autosaves to `localStorage`.
- **Copy share link**: the whole sheet is compressed into the URL, so it opens read-only on any phone.
- **Print** to a clean one-page table.
- **Paste a scene list** (`12 - INT. KITCHEN - Maya argues with Dev - 09:30`) with a preview before adding. Plain regex, no AI API.
- **How to create** opens a floating step-by-step guide, and **New sheet** starts over (it asks first).

## Run
Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type check + production build into dist/
npm run preview   # serve the build
```

## Test
```bash
npm test
```
Covers time sorting (12h/24h, missing times), the scene parser, share link round trips and bad input, and validation.

## Structure
```
src/
  lib/         pure logic and its tests (time, timeline, validation, share, parser, storage)
  components/  UI
  App.tsx      state and view/edit/shared modes
tailwind.config.ts  colours, font and radii as theme tokens
```
Stack: Vite, React, TypeScript, Tailwind CSS 3, lz-string, Vitest. Decisions are logged in [NOTES.md](NOTES.md).

## Good to know
- A share link is a snapshot: later edits need a new link.
- Anyone with the link can read the sheet, so treat it like the document itself.

## AI usage
- **Claude Code (Claude Sonnet 5.5)** wrote the code, tests, README and notes from my written brief, and ran a headless-browser walkthrough with screenshots to check the UI.
- _Add here what you reviewed, changed or decided yourself, and any other tools you used._
- The app itself calls no AI service.

## What I cut
- Accounts, a database and live sync.
- Multiple saved shoot days.
- Schedules that run past midnight.
- Component tests (the logic is unit tested; the UI was checked in a browser).

## What I'd do next
- Handle night shoots, where 01:00 should sort after 23:00.
- Multiple sheets, plus "duplicate for tomorrow".
- Undo for delete and "New sheet".
- A QR code for the share link.
- End-to-end tests in CI.
