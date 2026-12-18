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
