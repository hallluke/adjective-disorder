# Adjective Disorder

_A procedurally generated grammar zine._

**[Read the zine](https://lukehall.co/adjective-disorder/)**

**Adjective Disorder** is a generative eight-page mini-zine exploring the order of adjectives in English. It combines adjectives, nouns, examples and explanations using a [Tracery](https://github.com/galaxykate/tracery) grammar. Each edition has a reproducible seed, so you can revisit it or share its URL.

Created by [Luke Hall](https://lukehall.co) for the [2026 Lingthusiasm Linguistics Zine Challenge](https://lingthusiasm.com/post/829947863269294080/announcing-the-linguistics-zine-challenge).

## Use

Open `index.html` in a browser, or serve the folder with a simple local web server (for example, `python3 -m http.server 8000`, then visit `http://localhost:8000/`). No build step is required.

- Select **New edition** for a new generated booklet.
- Enter a seed and select **Load edition** to recreate one. The seed is also stored in the URL.
- Use the page controls or left/right arrow keys to read the zine.
- Toggle the optional screen-only **Photocopy effect**.
- Select **Print edition** to print or save the eight-page layout as a PDF.

For a paper booklet, print **A4 landscape, single-sided, at 100% scale**, with browser headers and footers disabled, then fold and cut the sheet to make an eight-page mini-zine. Detailed folding instructions are available in the site's **About** panel.

## How it works

- `js/grammar.js` defines the Tracery grammar and edition structure.
- `js/generator.js` generates reproducible edition data from a seed.
- `js/edition-data.js` contains a small collection of predefined editions, accessible through special seed aliases.
- `js/reader.js` renders the pages and manages navigation and screen effects.
- `js/print.js` and `css/print.css` arrange those pages for printing.
- `css/style.css` handles the reader and zine presentation; `js/info.js` manages the information dialog.
- `css/404.css` styles the custom error page.
- `js/lib/` contains third-party JavaScript libraries.
- `assets/` contains fonts, favicons and other visual assets.

Most seeds generate a unique edition using Tracery. A small number of seeds instead load predefined editions. Different aliases may reproduce the same content while retaining their own edition identifiers and shareable URLs.

## Credits and licensing

The project uses Tracery, an indefinite-article helper, and the Manrope, Courier Prime and Zilla Slab fonts. See the licence files in `js/lib/` and `assets/fonts/` for their respective terms.
