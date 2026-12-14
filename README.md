# Missale Mixtum

A static reading edition of the Hispano-Mozarabic (Visigothic) rite: the Ordinary of the Mass and the general calendar, Latin on the left, English or Spanish on the right. The whole interface (nav, titles, notes, buttons, footers) switches to Spanish when Spanish is selected, and each item's number sits at the same height in both columns (one grid row per item).

Texts are from the 1991 typical edition of the *Misal Hispano-Mozárabe* as digitised by mercaba.org. The English translation of the Ordinary and of the calendar's Latin entries is original to this site.

## Pages

| File | Contents |
|---|---|
| `index.html` | Landing page with links to the four sections |
| `ordinary.html` | The 47-item Ordinary in Latin + (English or Spanish), eight navigable parts |
| `calendar.html` | General calendar, month by month; English, Spanish, or Latin-only view |
| `chant.html` | Notes on the rite's chant and its undeciphered neumes |
| `about.html` | History of the rite and of this edition |

All content lives in `assets/js/data.js` (one ~126 KB file, no framework, no build step). Preferences (theme, language) are kept in the browser's local storage; nothing is sent anywhere.

## Deploying on Render.com

1. Push this directory as a git repository.
2. In Render: **New + → Static Site**, connect the repo.
3. Build command: leave empty (or `echo "no build"`; `render.yaml` already sets it). Publish directory: `.` if this directory is the repo root, `site` if not.
4. Deploy. `render.yaml` in this directory sets the caching and security headers; Render picks it up automatically when it sits at the repo root.

Any other static host (GitHub Pages, Netlify, Cloudflare Pages) serves the same files unchanged.

## Local preview

```sh
cd site
python3 -m http.server 8123
# open http://localhost:8123
```

## Regenerating `data.js` from the sources

The pipeline lives in `scripts/` (repo root, above this directory if you received the full project):

```sh
python3 scripts/parse_ordinary.py     # mercaba HTML -> ordinary.json
python3 scripts/parse_calendar.py      # mercaba HTML -> calendar.json
python3 scripts/build_english_ordinary.py  # adds the English translation
python3 scripts/build_english_calendar.py  # adds English calendar entries
python3 scripts/mark_rubrics.py         # hand-classified rubric markers -> data.js
python3 scripts/build_data_js.py       # bundles everything into assets/js/data.js
```

### Rubric classification

Rubrics (grey instructions) vs spoken/sung text is **manually classified**: every
paragraph of all 47 items in the three languages was read by hand and recorded in
`scripts/mark_rubrics.py` (`RUBRICS` table). The script prefixes `[R]` to each
classified rubric paragraph directly in `assets/js/data.js`; the renderer
(`assets/js/site.js`) strips the marker and styles the paragraph. There is no
keyword heuristic anywhere in the rendering path.

The raw HTML pages are in `sources/raw/` for reference.

## Licence and credit

Latin and Spanish liturgical texts: courtesy of mercaba.org's digital library of the *Misal Hispano-Mozárabe* (Conferencia Episcopal Española, 1991). English translation and site code: released for free use; attribution welcome.
