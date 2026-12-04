# H0rowitz site: design system and pages

Static HTML plus one stylesheet. No framework, no build step for the pages. `site.js`
holds the only scripts (theme toggle, copy citation, day counter, 404 path echo,
subscribe error wiring and the GitHub issue body); every page reads correctly with it blocked.
One inline script per page sits in `<head>`: it applies the stored theme (or `?theme=dark`) before paint.

## Files

| File | Role |
|---|---|
| `styles.css` | Metrology skin: tokens (`light-dark()` pairs, paper first), type, catalogue grid, sheet and title block, stamps, dimensioned drawings, states, responsive rules. Paper by default, black sheet on request. |
| `index.html` | Home: the sheet (title, fig. 0, title block), register band with stamps, latest finding with the wall drawing, compact index, subscribe. |
| `instruments.html` | Two major instruments (woro, barometer), two minor (mnema, skillproof). |
| `writing.html` | Writing index with CSS only type filter, hook line and reading time per entry. |
| `essay.html` | Essay template, filled with "A click costs 68,000 tokens". |
| `design-slop.html` | First published essay, "Your site looks like Claude", rendered from `../essays/design-slop.md`. |
| `predictions.html` | Public register: empty scored state, legend, 12 rows sorted by deadline, hash spec. The rows between `<!-- register:start -->` and `<!-- register:end -->` are generated. |
| `method.html` | "How to contradict me" first and dominant, then rules. |
| `404.html` | The visit shown as a one row trace: the requested path returned 404. The page logs nothing; the host does. Uses root absolute paths, so it only renders styled when served from the site root. |
| `favicon.svg` | Brand sigil on its own dark tile, legible on light and dark browser chrome, stub in the lifted correction red of the black sheet. |
| `llms.txt` | Machine entry point. |
| `data/register.json` | Register data generated from `../predictions-wave1.md`. Every entry carries its sha256. Sealed entries carry no text: only `id`, `registered`, `deadlines`, `reveal`, `status`, `verdict`, `held_out` and the hash. |
| `data/verifier.py` | Recomputes the register hashes. Its docstring is the hash spec. |
| `data/runs/fatou-2026-11-24/results.jsonl` | Byte copy of woro `runs/2026-11-24T17-24-55/results.jsonl`: 6 records, one per pass, no trailing newline (so `wc -l` says 5), no domain (sha256 `ad2490a1…0200`, shown on `instruments.html`). The run's `report.md` names the site and is not published. |
| `*.preview.html` | Self contained copies (CSS and JS inlined) for file previews, plus `index.light` and `index.dark` with the theme forced. **Never deploy them.** Regenerate with `python3 ../tools/previews.py`, which also writes `directions/hero-final.html`. |

Tooling lives outside `site/` so it never ships:

| Command (from `observatoire/`) | Does |
|---|---|
| `python3 tools/register.py` | Rebuilds `register.json` and the register rows from the markdown. `--check` exits 1 when either is stale. |
| `python3 site/data/verifier.py site/data/register.json` | Recomputes the 9 public hashes and compares. |
| `python3 tools/contrast.py` | WCAG ratio of every text pair, both themes, on paper, targeted row and pressed surfaces. Checks the static fallback equals the light half. Exits 1 under the floor. |
| `python3 tools/previews.py` | Rewrites the `*.preview.html` files and `directions/hero-final.html`. |
| `python3 tools/version.py` | Stamps the `styles.css` and `site.js` links of every page with `?v=` and the first 8 hex of the file's sha1, since GitHub Pages caches both for 10 minutes. **Run it before every commit that touches `styles.css` or `site.js`**, or visitors keep the old file. Idempotent. |

## Deployment

Deploy `site/` minus `*.preview.html`, `README.md` and the capture folders. `directions/*.html` is published (the essays link to the hero variants); only `directions/captures/` is excluded. Three files of the parent folder
must stay private while P5, P10 and P11 are sealed: `predictions-wave1.md` and its French
original `predictions-wave1.fr.md` hold their text, and `tripwires.md` describes them closely enough to guess them. The sealed set is
valid only as long as neither is published before the reveal date.

## Register integrity

**Verbatim.** The prediction, the falsifiable condition and the deadline shown on
`predictions.html` and in `register.json` are the cells of `predictions-wave1.md`,
copied by `tools/register.py`. Nothing is paraphrased. The deadline column shows the
verbatim cell, so every public hash can be recomputed from the page alone: a single
date cell is the visible text of its `<time datetime="ISO">` (`31 Jan 2027`); a cell
with more than one date (P3, P6, P9) shows the ISO of the first date, then the verbatim
cell below it.

**Registration dates.** 2026-12-02 for every entry except P12, registered 2026-12-03
because it cites the ShopDuck announcement of that day. The markdown header says so.

**Hash spec.** sha256, lowercase hex, of `ID|REGISTERED|PREDICTION|CONDITION|DEADLINE`:

- `REGISTERED` in ISO 8601.
- The three text fields are the markdown cells, verbatim, minus the spaces that pad
  them inside the table.
- Normalisation: Unicode NFC and nothing else. Dates inside the cells stay in English
  as written ("31 Dec 2027"). Symbols (→, ≥, ×) and straight quotes are kept.
- UTF-8, `|` separator, no trailing newline.

Check after a reveal: `python3 verifier.py predictions-wave1.md P5`. Or by hand, with
the line in an NFC file: `printf '%s' "$(cat line.txt)" | shasum -a 256`.

**Translation (2026-12-04).** The register was written in French and translated to
English before any deadline, meaning, dates and conditions unchanged. The hashed cells
are now the English ones, so all 12 hashes changed. The French hashes, public until that
day, stay valid commitments: `predictions-wave1.fr.md` is kept byte for byte and private,
`verifier.py` reads its French headers, and every `register.json` entry carries its
French hash as `superseded_sha256`. `method.html#verify-hash` shows both for the sealed set.

Current sealed hashes: P5 `4f04ab1d…09e0`, P10 `e05c4d0d…570b`, P11 `9ee3fb33…76d0`.
French, superseded on 2026-12-04: P5 `494ccd36…206a`, P10 `180077f3…06d0`, P11
`79bbd49a…6de7`. The earlier hashes (`f18ebfe6…`, `32f11441…`, `579bccac…`) used an unwritten spec and
never shipped; they are void.

**Reflexivity flags** live in the "Reflexivity flags" table of the markdown, each
with its source: `documented` (P1, P6, grounded in `edition-schema.md`), `decided`
(P12: the desk runs the measurement that settles it), `proposed` (the rest).

## Renamed on 2026-12-04

The code moved to English: `donnees/` is `data/`, `registre.json` is `register.json`, the
French class names are gone (`.planche` is `.sheet`, `.tampon` is `.stamp`, `.cartouche` is
`.title-block`, the hero's `.cartouche-titre` is `.sheet__title-block`, `.carac` is
`.characteristics`, `.contradict` is `.contradiction`, `.desig` is `.designation`), and the
redirect stubs `essai.html`, `ecrits.html`, `methode.html` were deleted: those URLs now
answer 404 on purpose. The register line under each claim, `small.stamp` before, is
`small.registration`, so it no longer collides with the stamp component.

## Design decisions

The terminal skin (Plex, amber, dark first, trace table as signature) is retired. The
site now wears direction D of `directions/` (hybrid metrology) with the hero H1 × H3
fusion. What changed against the terminal version:

| | Terminal (until 2026-12-04) | Metrology (now) |
|---|---|---|
| Ground | Dark first, light on toggle, follows the system | Paper `#f4f4f2` first whatever the system says; black sheet `#131312` on the toggle or `?theme=dark` |
| Type | IBM Plex Sans and Plex Mono | Source Serif 4 (furniture, headings), Newsreader (essay prose, verdict, epistemic note), B612 Mono (every number, label of data, date in tables) |
| Colour | Amber "look here", teal pass, red rupture, hatched blue third party | Ink and greys only. Correction red `#a8261b`: rupture, NOT MEASURED, MISSED, form error. Stamp blue `#23408e`: MEASURED, HELD. Third party figures are drawn as a dashed outline (hidden edge), not hatched |
| Furniture | Radius, tints, amber bars | Hairlines and frames only. Zero radius, zero shadow, zero gradient. Small capitals for every label |
| Grid | Mono rail numbering sections | Catalogue entry: designation column (number in mono, name in bold) and a hairline above each section, same markup (`.block`, `.rail`) |
| Signature | The trace table, played on load | The dimensioned drawing: fig. 0 (the mark, dimensioned), the wall drawing with its title block (home and essay fig. 2). The trace table stays as the protocol record and on the 404 |
| Toggle | Text button "Thème clair" (French UI then) | 44px icon (half inked sheet), `aria-label="Black sheet"`, `aria-pressed="true"` = black sheet. Hidden without JS or without `light-dark()` |

**Hero (the sheet).** The home opens as a drawing sheet (`.sheet`) framed in a 2px
rule. The serif title and the position line hold the left of the field, so the title
stays the first thing read; the right of the field carries fig. 0, the mark dimensioned
in grid units (overall 12, pitch 4, chain 5, 2, 5, the drop of 1 in red = the
rupture). The title block (`.sheet__title-block`) docks in the lower right corner against
the frame, as on a real plate, with four fields and no repeated fact: the drawing
("The mark"), the author, the date, and the unit that reads the dimensions
(1 case = 1/16, the grid of fig. 0). Only date and unit carry a visible label. The title block (kicker,
title, lead, links) starts at the inner edge of the frame and takes the whole left of
the field, with no designation rail: an empty rail inside the frame reads as a dead
band. From 680px the sheet is two columns; under 680px it stacks title, drawing, then
the title block under the drawing. The register band stays in the body, as section 01.

**Stamps.** `.stamp`, set before the figure it qualifies, never decorative.

| Stamp | Means | Where |
|---|---|---|
| MEASURED (blue) | the desk measured it | ×38 on the home, essay fig. 1 B, woro card |
| NOT MEASURED (red) | a figure exists but the desk did not measure it, or no figure yet | essay fig. 1 A (Reduck, self declared), barometer (ed. #0 not out), skillproof (counters do not reconcile) |
| PENDING (grey, single rule, upright) | prediction not yet due | every open register row, P12 on the home |
| SEALED (grey, dashed) | text hashed, revealed at the deadline | P5, P10, P11, sealed count on the home |
| HELD (blue) | HIT | none yet |
| MISSED (red) | MISS; EARLY (half miss) and INVALID say so under the word | none yet |

A pending prediction is never NOT MEASURED: that stamp qualifies a measure, and a
prediction is not scored until its deadline. Counts of H0rowitz's own ledger carry
their source (`counted (JSON)`, `counted (scripts/metrics.py)`), not a stamp. The
register stamps are emitted by `tools/register.py` from `status`, `verdict` and
`held_out`; the hashed cells are untouched.

**Figures in the essay.** Fig. 1: two panels with their own scale and their stamp,
solid bar = measured, dashed outline = third party, red bar = the one that breaks.
Fig. 2 (in `#protocol`, above the protocol table): the wall drawing, read left to
right, both bars on one origin and one scale, with its title block, the margin note
"tolerance not published" and a "How to read" line. Every stroke reads a token, so the
drawings redraw themselves on the black sheet without script.

**Contrast.** Measured by `tools/contrast.py`, text on paper / targeted row / pressed:

| Token | Paper | Black sheet |
|---|---|---|
| `--ink` | 17.15 / 15.51 / 13.73 | 15.70 / 14.10 / 12.14 |
| `--grey` | 7.46 / 6.75 / 5.98 | 8.92 / 8.02 / 6.90 |
| `--grey-2` | 5.83 / 5.27 / 4.67 | 6.82 / 6.12 / 5.28 |
| `--red` | 6.45 / 5.83 / 5.16 | 7.45 / 6.69 / 5.77 |
| `--blue` | 8.69 / 7.86 / 6.96 | 9.18 / 8.24 / 7.10 |

`--grey-2` moved from the hybrid's `#64645f` to `#5f5f5a` so it clears 4.5 on the
pressed surface too. `--hair-soft` is a non text hairline and is not measured.

**Dates.** Prose `4 Dec 2026`, tables and data ISO, every date in
`<time datetime>`, the verbatim register cells and the citation blocks excepted. The
day counter (`J−58`) is a JS enhancement.

**Forms.** Unchanged behaviour (`:user-invalid` without JS, `aria-describedby` and
`aria-invalid` with it). The error takes the correction red with a 4px rule and a 3px
red field border, so the state never rests on colour alone.

**Checked on 2026-12-04.** 7 pages and `directions/hero-final.html` at 360, 728 and
1200px in both themes: `scrollWidth` equal to the viewport, the nav on one line at
every width (header on one row from 700px, nav centred on the page between brand and
toggle, at least 46px clear of the brand at 700px). Captures in
`directions/captures/final/`, header and hero alone in `directions/captures/header-hero/`
(also at 960 and 1440px).

## Sources of the figures

| Figure | Source |
|---|---|
| ×38, 284 and 10,791 characters | woro README, section "Ouvrir une page derrière Cloudflare" (French heading in the woro repo), commit `460dfdf` (2026-11-26). |
| 6 passes, 11 steps, budget abandonment | `data/runs/fatou-2026-11-24/results.jsonl`. |
| mnema 4,934 nodes, 66% drafts accepted (55 of 83 reviewed) | `scripts/metrics.py` in the mnema repo, run 2026-12-04. The mockup said 4,900 and 64%; both were stale. |
| 0.73 points out of 6 between two generations | Writing bench protocol, round 3 (2026-12-03), `skills/vitalik/out3/noise_generation.csv` and `out3/summary.json`. |
| 68,400 vs 9,800 tokens | reduck.ai home page, self declared, read 2026-12-04. |

## PLACEHOLDERS

Only one placeholder remains. Counts are occurrences per file, previews excluded.

| Placeholder | Occurrences | Status |
|---|---|---|
| `PLACEHOLDER:woro-public` | `instruments.html` 2, `index.html` 2, `essay.html` 3, `method.html` 1, plus 2 JSON-LD spots without a marker (see below) | woro is **private** with no licence file. The copy says so today; flip it the day the repo is public. |

Resolved on 2026-12-04:

| Was | Now |
|---|---|
| Domain `h0rowitz.xxx` | `https://h0rowitz.github.io` everywhere, `../tools/register.py` `BASE_URL` included. No custom domain yet. |
| Contact `contradiction@h0rowitz.xxx` | A prefilled GitHub issue: `issues/new?title=Contradiction&body=…` (`method.html`), `title=Dead%20link` (`404.html`). |
| Subscribe endpoint `/abonnement` | No backend. The form GETs `issues/new` in a new tab with `title=Subscription`; `site.js` writes the address into `body`. Without JS the email field is itself named `body`. The issue is public and the hint says so. |
| `skillproof.dev` | `https://skillier.ai`, the instrument's real domain (skillproof was a copy). |

Still a third party call: Google Fonts, 2 links per page. Self hosting would remove it.

### Flip for `PLACEHOLDER:woro-public`

Do this only once `github.com/H0rowitz/woro` is public **and** carries a licence file.
`grep -rn "PLACEHOLDER:woro-public" site --include=*.html --exclude=*.preview.html`
lists every marker; delete each marker with its edit. `README` link below means
`https://github.com/H0rowitz/woro/blob/460dfdfb3595e9a1497fb84fef58ceaee528cdb4/README.md#ouvrir-une-page-derri%C3%A8re-cloudflare`.

| File | Today | After publication |
|---|---|---|
| `instruments.html` status chip | `private repository, opening planned` | `OSS, <licence>` |
| `instruments.html` links | `Repository and README: on request` | `<a href="https://github.com/H0rowitz/woro">Repository</a>` and `<a href="README link">README: Turnstile measurements</a>` |
| `instruments.html` JSON-LD (no marker) | `"license": "proprietary"` | `"codeRepository": "https://github.com/H0rowitz/woro", "license": "<licence URL>"` |
| `index.html` finding action | `<a href="essay.html#protocol">The protocol</a>` | `<a href="README link">The protocol (woro README)</a>` |
| `index.html` woro row | `private (opening planned), run …` | `OSS, run …` |
| `essay.html` figure source | `woro, README (private repository, on request)` | `<a href="README link">woro, README</a>` |
| `essay.html` protocol head | `<span>woro README, …; private repository, on request</span>` | `<a href="README link">woro README, <time …>2026-11-26</time></a>` |
| `essay.html` sources list | `woro, README (private repository, on request)` | `<a href="README link">woro, README</a>` |
| `essay.html` JSON-LD citation (no marker) | no `url` | add `"url": "README link"` |
| `method.html` reproducibility | `seeds and scripts in the repository, to be opened` | `Seeds and scripts published, run hashed, traces kept.` |

Optional at the same time: `method.html` "with the same protocol" can go back to "with
the same scripts and the same seeds", and its link text to "woro scripts and traces".
Then rerun `python3 tools/previews.py` and check no github link answers 404.

## Open items

- **skillproof pause reason.** Worded from the desk's own audit (2,172 verified on the
  site vs 106 bench tested on GitHub). Needs the author's sign off.
- **Reflexivity flags.** Eight are still `proposed`; the author should confirm them in
  the markdown table, then rerun `tools/register.py`.
- **mnema.** No public link exists; the card says so. Decide whether a public schema
  page should exist.
- **CSS validation.** The W3C CSS checker bundled with vnu does not know `light-dark()`
  and flags every token use. The HTML validates; browsers render both themes.

## Deployment

- **URL:** https://h0rowitz.github.io (GitHub user Pages, repo `H0rowitz/H0rowitz.github.io`).
- **Source:** branch `main`, folder `/` (root). Pushing to `main` deploys; there is no build step.
- **`.nojekyll`:** present, so Pages serves files as is (no Jekyll pass).
- **Not deployed** (`.gitignore`): `*.preview.html` (inlined file previews) and
  `directions/captures/` (review screenshots). `directions/*.html` do ship: the
  design-slop essay links the three class studies and the H1 and H3 heroes.
- **Tooling** (`../tools/`) stays outside the repo. After a register change, run
  `python3 ../tools/register.py` from `site/`'s parent, then commit the two files it writes.

