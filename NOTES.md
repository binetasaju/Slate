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
- **Dark text on amber** (active pill, primary buttons, shoot day card): white on it would be unreadable.
- **Several shoot days per browser** (added on request). Share and print act on the day on screen. "Edit a copy" adds a day, never overwrites. The old single sheet is migrated.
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
- **The opening screen is its own page**: any key or tap replaces it with the call sheet (no scrolling between them). The logo goes back to it.
- **Renamed to Slate** (titles, logo, tab, print). Taps count as well as keys, since phones have no keys.
- **Replaced "Load sample" with a "How to create" tutorial**: the sample was saved as the user's own data, which was unwanted.
- **Edit mode is two columns** on wide screens (live preview left, form right) with Print below; phones stack them, form first.
- **Accent changed from orange to amber yellow** (requested). Colours are theme tokens, so it was a change in `tailwind.config.ts` and the favicon.
- **Timeline cards match the shoot day card** (requested): solid amber, dark text, replacing the dark cards with tag chips.
- **Calmer layout**: all-amber cards competed with each other, so amber is now the shoot day card plus accents, and the timeline is one column of rows at the same width as that card.
- **Edit and Delete live on the preview rows** (requested): the separate scene and cast lists repeated the preview.
- **Decluttered edit page** (requested): errors appear after a field is left, the paste box is collapsed, one action row replaces the footer, and an empty day shows one placeholder.
- **Shorter share links**: values are packed as lists, without field names. Older links still open. Getting much shorter would need a server to store sheets.
- **Button places swapped** (requested): "Delete this day" and "Edit"/"Done" are in the day bar, and "New shoot day" is in the footer (not the top bar).
- **Top navigation bar removed** (requested). Share, Print and New shoot day are reached from the buttons at the bottom of the page.
- **"New shoot day" sits beside Edit; "Delete this day" is with the bottom buttons** (requested).
- **The how-to guide shows itself once**, on a first visit with nothing saved, and has no button (requested). Share-link viewers never see it.
- **No delete button on a lone blank day**: there is nothing to delete.
- **A blank first visit shows no day bar or bottom buttons** (requested): they appear once something has been entered.
- **Scene description is optional** (requested). Only the number is required; an undescribed scene is titled "Scene 12".
- **"New shoot day" is hidden while editing** (requested); it returns after pressing Done.
- **"How to create" is on the start card** (requested), so the guide can be reopened from an empty sheet.
- **Nothing pops in while typing**: the edit page shows its day bar, preview card and buttons from the start, and fades in.
- **Phone alignment**: the day bar buttons share a full-width row, and date/time inputs are reset so iOS does not size them differently.
- **On phones, Edit and Done are with the bottom buttons** (requested); wider screens keep them beside the shoot days.
- **No bottom buttons under the "Start your slate" card** (requested), even when other days have data: those buttons act on the day on screen.
