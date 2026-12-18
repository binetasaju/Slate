# Notes: decisions log

## Setup
- **Tailwind 3.4, not v4.** The brief asks for theme tokens in the Tailwind config; v4 moves tokens into CSS.
- **lz-string** for share links (requested).
- **Muted text is #8C8C8C**, not #777, so 11px meta text passes WCAG AA on the card colour.
- **index.css** holds only the Tailwind directives and a few base rules (focus ring, print colours, page margin).

## Data and logic
- **Times are stored as 24h "HH:MM"** and compared as minutes, never as text.
- **Scene time is optional** (shown as "TBC", sorted last). Cast call time is required.
- **Ties**: cast calls sort before scenes at the same time (people arrive, then shoot).
- **One sanitiser (`toSheet`)** cleans both share links and localStorage, since both are untrusted.
- **base64url on top of lz-string**: its URI-safe mode uses `+` and `$`, so I convert its base64 output instead.

## UI
- **Shoot day autosaves as you type** and flags missing required fields. Scenes and cast save on submit, after validation.
- **24h times** everywhere on screen. Native date and time inputs follow the device's own format.
- **Dark text on orange** (active pill, primary buttons): white on #FF4500 is only about 3.4:1.
- **One sheet per browser.** "Edit a copy" and "Load sample" ask before replacing a non-empty sheet.
- **Shared view never writes to storage**, so opening someone's link cannot overwrite your sheet.
- **Share is blocked only for a completely empty sheet**; partial sheets are still useful to send.
- **Print uses its own table layout** instead of restyling the cards, so it fits one A4 page for a normal day.
- **Footer wordmark stacks one word per line on phones** to stay large.
- **No router**: the only route is the `#s=` hash, so Vercel needs no rewrite rules.

## Parser
- A line must start with a scene number.
- A time is read only from the end of the line or right after the number, so numbers in descriptions survive.
- A bare "9" or "0930" is not treated as a time.
- DAY/NIGHT is a tag only when it stands as its own segment ("Night shift" stays in the description).
- **The app name gets the whole first screen** in view mode, then an orange shoot day card. Scroll or tap the arrow to reach it. Edit mode and an empty sheet skip the full screen.
- **Renamed to Slate** (titles, logo, tab, print). The opening screen adds a one-line description; any key or a tap moves on, since phones have no keys.
