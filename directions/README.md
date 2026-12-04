# Three directions outside software

Thesis under test (see `../../essays/design-slop.md`): you leave the generated median by changing the reference class, not by adding design. The three pages carry the same content: home, then an essay excerpt, with the same figures (×38, 12 predictions, 0 scored, 3 sealed, 4,934 nodes, 5 min). Each file is self contained (inline CSS and JS, Google Fonts) and imports nothing from the current site, which stays intact.

| | A, almanac | B, notebook | C, metrology |
|---|---|---|---|
| File | `a-almanac.html` | `b-notebook.html` | `c-metrology.html` |
| Reference class | Tide tables, ephemerides, printed directories | Lab notebook, bound experiment log | Measuring instrument catalogue, data sheet, dimensioned drawing |
| Palette | Paper `#f7f4ee`, ink `#1b1a17`, a single signal: correction red `#a8261b` (break, form error) | Paper `#f6f3ea` on an SVG grid `#dfe1db`, ink, graphite `#4d4b44` for notes, stamp blue `#23408e` = MEASURED, red `#a3241a` = NOT MEASURED and break | Off white `#f4f4f2`, black `#111`, two greys; red `#c0160e` kept for the break, the form error is in black |
| Type | Newsreader (prose, headings, old style figures), Fragment Mono (data), small capitals for heads | Literata (prose, notes in italics), Courier Prime (dates, folios, stamps, data) | Source Serif 4 (prose, units in small capitals), B612 Mono, a cockpit display face (Airbus origin according to its Google Fonts page, not rechecked here) (data) |
| Ornament | Rules only: thick and thin double rule, column rules, directory leader dots, drop cap. The trace becomes a tide table (low water 284, high water 10,791, range ×38) with its curve | Red margin and margin notes, register with a double accounting rule, rotated MEASURED / NOT MEASURED stamps that carry the proof status, bars drawn on the grid | Dimensioned drawing of the trace: references A (profile) and B (IP) held constant, red break line at station 2, dimensions 284 and 10,791 to scale, ×38 balloon, title block. The third party figure drawn as a dashed line (hidden edge) instead of hatching |
| Structure kept | 4 item nav, register band in three columns, latest measurement + trace, two column index, subscribe, citation | Same; the register band becomes a register table, each section has its margin note drawn from the real text | Same; each section becomes a catalogue entry (designation on the left, sheet on the right), the register a table of characteristics |
| Functional signature | The tide table: the break reads as low water | The stamps: the proof status shows before the figure | The dimensioned drawing: the gap of 38 shows to scale, the unpublished tolerance is written down |
| Risk | The safest. Can read as "pretty newspaper" and lose the instrument side; the tide curve is a metaphor you have to accept | Closest to pastiche: grid and stamps slide quickly into scrapbook. Holds only if every note and every stamp stays true and sourced. Upkeep cost: one margin note per section | The most radical and the most expensive: each figure needs a hand drawing, in two versions (wide, narrow). Reads like an agency if drawings multiply without need. The displayed rigour creates a duty: "tolerance not published" must one day become a tolerance |
| For whom | The regular reader who comes back for the deadlines: a promise of periodicity, calendar, dated register | The reader who wants to judge the proof: researchers, journalists, sceptics. A promise of process transparency | The data buyer and the institution: a promise of precision, specification, a sellable instrument |

## Checks

- Width 728 and 360 px: `scrollWidth` equal to the viewport on all three pages, no element overflows.
- Measured contrast, text on background: A from 6.5 to 15.9:1; B from 5.0 to 15.4:1 (placeholder included); C from 5.4 to 17.2:1. Colours under 4.5:1 serve only for strokes.
- Zero `border-radius`, zero `box-shadow`, zero `gradient` (B's grid is an SVG tile). The only circles are the balloons of C's technical drawing.
- Form: custom validation (empty, incomplete), `aria-invalid`, message linked by `aria-describedby`, sending state, confirmation `role="status"`. The mockup sends nothing.
- Thousands use an English comma (10,791), so the figure never splits.

Captures: in the session scratchpad, `shots/{a-almanac,b-notebook,c-metrology}-{728,360}.png`.

## D, hybrid (`d-hybrid.html`)

- From C: off white, black, rules, Source Serif 4 and B612 Mono, units in small capitals, title block, dimensioned drawing in static SVG (wide and narrow). From B: MEASURED (blue) and NOT MEASURED (red) stamps set before the figure, on the measurement card, the register rows and the panels of figure 1; the count rows carry "counted (JSON)", not a stamp, because counting your own register is not measuring. From A: Newsreader for the essay prose and the verdict, a single correction red `#a8261b` for the break, NOT MEASURED and the form error.
- Drawing redone for a cold reader: it reads left to right like a sentence ("what stays the same", same browser, Cloudflare bot check, what the browser gets to read). The A/B references and the stations are gone, replaced by "no window → wall" and "with window → content". The break carries a red stroke and the word BREAK, "taken for a bot". The title block says "×38 = 38 times more text", the margin note "tolerance not published: a single measurement, no known margin of error", and a "How to read" line in prose follows the figure.
- "Non technical" test, a cold reading of the figure and its line (reread by the author of the drawing, not an outside reader: to redo with a real person): you keep the same browser and change only the window; without a window, Cloudflare's check takes it for a bot and lets it read only the wall page, 284 characters; with a window, it gets through and reads the whole page, 38 times more. WHAT broke: access to the content, at the check. WHY: without a window, the browser does not look like a human. Getting there meant simplifying the drawing (no more references or numbered stations), not lengthening the caption.
- Themes: light by default; dark on request (the "black sheet" button, remembered, or `?theme=dark`), no JS for the drawing, since every stroke reads a token. Measured text contrast: from 5.4 to 17.2:1 in light, from 6.8 to 15.7:1 in dark (red and blue raised on the black ground). `scrollWidth` equal to the viewport at 728 and 360 px in both themes.
- Captures: `shots/d-hybrid-{728,360}-{light,dark}.png` (full pages) and `shots/fig-{728,360}-{light,dark}.png` (drawing alone), in the session scratchpad.

## Heroes on D (`hero-{1,2,3}.html`)

Same page as `d-hybrid.html`, only the header and the hero change; the toggle became a 44 px icon (half inked sheet, `aria-pressed`), nav on one line at 360 px, `scrollWidth` equal to the viewport at 360, 728 and 1200 px, text contrast from 5.4 to 17.2:1 in light and from 6.8 to 15.7:1 in dark. The site sigil keeps its shape; its heel goes from amber to correction red.

- **H1, title block** (`hero-1.html`): the hero is the title block of a sheet (designation, subject, drawn by, date, sheet XR-01, 1/2, scale 1:1), the sigil enlarged as the mark; the inner rule falls in the middle of the gutter, the title aligns with the catalogue column.
- **H2, almanac** (`hero-2.html`): masthead with a double rule, "H0rowitz" in Newsreader, date and edition number, the position as a standfirst, then the status band (12, 0 scored, 3 sealed, D−58 to P12 on 2027-01-31) which replaces the register band in the body.
- **H3, instrument** (`hero-3.html`): title on the left with ×38 as the "reading of the day" stamped MEASURED, on the right fig. 0, the sigil dimensioned in grid units (12, pitch 4, chain 5, 2, 5, a drop of 1 in red = the break).

Captures: `shots/hero-{1,2,3}-{728,360}-{light,dark}.png` (full pages) and `-top.png` (header + hero, plus 1200 px), in the session scratchpad.

## Final hero (`hero-final.html`) and port

- **Composition.** A fusion of H1 and H3's fig. 0: the hero is a sheet framed by a 2 px rule. The serif title and the position hold the left of the field; the right carries fig. 0, the dimensioned sigil (12, pitch 4, chain 5, 2, 5, a drop of 1 in red); the title block (designation H0rowitz, subject "I measure the agentic economy", drawn by, date, sheet XR-01, scale 1:1) sits in the lower right against the frame. Under 680 px: title, drawing, then the title block under the drawing. The register band stays in the body.
- **File.** `hero-final.html` is not written by hand: it is `../index.html` with CSS and JS inlined and the links pointed back to `../`, regenerated by `python3 ../../tools/previews.py`. The whole site now wears this direction; see `../README.md`, section "Design decisions".
- **Captures.** `captures/final/{page}-{360,728,1200}-{light,dark}.png`, 7 pages plus `hero-final`, full pages.
