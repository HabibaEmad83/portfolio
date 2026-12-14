# Portfolio site

Source for my portfolio: **[files.instinct.com/il5cecsiadv4-habiba-ai-creative-bold-edition](https://files.instinct.com/il5cecsiadv4-habiba-ai-creative-bold-edition)**

One page, bilingual Arabic and English, Vite + React. It shows three case studies (BŪNŌ, CRIME, Al Shami), a WhatsApp spec ad, what I do, and a way to reach me.

![The portfolio home page](preview.jpg)

The same build is served by GitHub Pages from `docs/`: **[habibaemad83.github.io/portfolio](https://habibaemad83.github.io/portfolio/)**

## Run it

Needs Node 18 or newer.

```
npm install
npm run dev      # dev server
npm run build    # static build in dist/
                 # then copy dist/ over docs/ to publish
```

## How it is built

- `src/App.tsx` holds the whole page. All copy sits in one object with an `ar` and an `en` side, so one state change swaps the text, the layout direction (`dir="rtl"` / `ltr`) and the typeface together. Nothing is duplicated per language.
- Three case-study views (`buno`, `heist`, `shami`) are full sub-pages with their own scroll position. The other pieces open in a lightbox.
- `src/style.css` is the only stylesheet. The type scale, the pill and sticker shapes, the dotted grids and the card grid all come from it.
- Fonts are self-hosted woff2: Archivo Black for Latin headings, Cairo 400/700/900 for Arabic, DM Sans for Latin body. Cairo ships as separate Arabic and Latin files and each declares a `unicode-range`, so an Arabic page never downloads Latin glyphs and the other way round.
- Films are plain `<video>` elements with a poster frame. A card plays muted and loops only while it is on screen, and pauses when it scrolls away.

## Colour

| Token | Value | Used for |
| --- | --- | --- |
| `--blue` | `#1d3bff` | hero field, the accent that carries the page |
| `--blue2` | `#0f1fa8` | deep blue for shading and hover |
| `--orange` | `#ff5a1f` | one thing at a time: a word, a button, the live dot |
| `--paper` | `#f3e9d6` | page ground |
| `--ink` | `#10113a` | text and the 3px rules |
| `--pink` | `#ff9ec4` | small highlights |

Archivo Black sets the Latin headlines in caps with tight tracking; Cairo 900 does the same job in Arabic, where caps and tracking do not exist. DM Sans and Cairo 400/700 carry the body text.

## The work in it

| Piece | What it is |
| --- | --- |
| BŪNŌ | Concept coffee brand: identity, packaging, character, interior, and a 24-second ad on top. |
| CRIME · THE HEIST BOX | Concept burger brand and a heist campaign: identity, packaging, six boards, a 10-second cut. |
| Al Shami | A menu site for a real restaurant in Minya. The only non-concept piece here. |
| WhatsApp ad | A 20-second spec ad inside the WhatsApp interface. |

## Rights

The code is MIT (see `LICENSE`). The films, photographs and brand work are mine, all rights reserved. The three typefaces are under the SIL Open Font License.
