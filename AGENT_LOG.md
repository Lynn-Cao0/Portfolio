# Agent log

## 2026-12-14: Initial portfolio site

Built a static portfolio site (plain HTML, CSS and JavaScript, no build step) that GitHub Pages serves from the repository root.

**Pages**
- `index.html`: name, positioning statement and a grid of project cards.
- `about.html`: education, interests and LinkedIn contact.
- `projects/semiconductor.html`, `projects/ai-investment.html`, `projects/rental.html`: one page per project, built from `portfolio_project_assets/<project>/project-page.md`.

**How the project pages were made**
- The text of each `project-page.md` was converted to HTML word for word. A check confirmed that every line of each markdown file appears on its page, and that no file names are visible.
- Images appear in the order of the "Slides" or "Charts" list, each captioned with that list's description. The two automotive slides share one caption. Each image links to its full-size file.
- Every link under "Sources" or "Data sources" is clickable and opens in a new tab.
- The AI investment page links to the PDF as "Full report (Chinese, PDF)", in the page header and in its Files section. Both links open in a new tab.
- Home cards use each page's first heading as the title and the first sentence of "What this is" or "The question" as the blurb. Thumbnails: slide 04 for semiconductor, the net yield heatmap for rental, and a text-only panel for AI investment.

**Shared files**
- `css/style.css`: one teal accent color, system sans-serif font, responsive layout. Images use `max-width: 100%` and `height: auto`.
- `js/main.js`: the navigation menu that collapses on phones (toggle button, Escape to close, closes when a link is chosen).
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

**Checks**
- Tested in headless Chromium at 375px and 1280px wide. No horizontal scrolling, the phone menu opens and closes, and all images, pages and the PDF load without errors.

**Commits**
1. Site skeleton and navigation
2. About page
3. Semiconductor project page
4. AI investment project page
5. Rental project page
6. Styling
7. This log

## 2026-12-14: Context Vocab project page

- Pull request #1 had been merged, so the working branch was restarted from the latest `main`.
- Moved `portfolio_project_assets 2/vocab/` to `portfolio_project_assets/vocab/` with `git mv` and removed the empty `portfolio_project_assets 2` folder.
- Added `projects/vocab.html`, built from `portfolio_project_assets/vocab/project-page.md` with the text and numbers as written and no file names shown.
- The "Try it" section embeds `demo.html` in an iframe (width 100%, height 640px, no border) with an "Open full screen" link that opens it in a new tab.
- Added a Context Vocab card to the home grid, using `prototype-fill-the-blank.png` as the thumbnail.
- Added small styles for the embedded demo to `css/style.css`. The other project pages and About page were not changed.
- Checked in headless Chromium: no horizontal scrolling at 375px or 1280px, the demo loads and runs inside the frame, and there are no failed requests.

## 2026-12-14: College-Town Home Sales project page

- Saved the supplied page text as `portfolio_project_assets/college-town/project-page.md` and built `projects/college-town.html` from it, with the text as written.
- The "Try it" section embeds https://lynn-cao0.github.io/College-Town-Home-Sales/ in an iframe (width 100%, height 700px, no border) with an "Open full site" link that opens in a new tab.
- Added a text-only card to the home grid, in the same style as the AI investment card.
- No other pages or shared files were changed.
- Checked in headless Chromium: no horizontal scrolling at 375px or 1280px. The live site could not be loaded in this session because its host is blocked by the session's network, so the embed itself was not tested.

## 2026-12-14: Cook County home value project page

- Pull requests #2 and #3 had been merged, so the working branch was restarted from the latest `main`, which already contained `portfolio_project_assets/cook-county/`.
- Added `projects/cook-county.html`, built from `project-page.md` with the text and numbers as written and no file names shown.
- Both tables are real HTML tables with column and row headers. Numbers never break across lines, and the tables fit without sideways scrolling at 375px (also checked at 320px and 1280px).
- The "Figure" section shows `model-comparison.png` with its caption. The "Files" section has an "R Markdown code" download link for `property_price_model.Rmd`, followed by the description from the page.
- Added a card to the home grid using `model-comparison.png` as the thumbnail.
- Added table styles to `css/style.css` (rules only added, none changed). The other pages were not edited.

## 2026-12-14: APA cat adoption page and debate essay page

- Pull request #4 had been merged, so the working branch was restarted from the latest `main`, which already contained `portfolio_project_assets/apa-adoption/` and `portfolio_project_assets/debate-persuasion/`.
- Added `projects/apa-adoption.html` from its `project-page.md`, with the text and numbers as written and no file names shown. The results table is an HTML table that fits 375px. The five phone screenshots appear in the listed order with their captions, three across on desktop (each about 300px wide) and stacked on phones. The home card uses `cover.jpg` as its thumbnail.
- Added `projects/debate-persuasion.html` from its `project-page.md` as a blog-style page: article text with a line width of about 70 characters, slightly larger type and numbered points set as subheadings. Its home card is text-only, in the same style as the AI investment card.
- Added styles for the image grid and the essay layout to `css/style.css` (rules only added, none changed). The other pages were not edited.
- Checked in headless Chromium: no horizontal scrolling at 375px or 1280px, no failed requests, and every text line and table cell from both markdown files appears on its page.

## 2026-12-14: Updated semiconductor and vocab pages

- Pull request #5 had been merged, so the working branch was restarted from the latest `main`, which already held the updated files in `portfolio_project_assets/semiconductor/` and `portfolio_project_assets/vocab/`.
- `projects/semiconductor.html`: new tools line, slide 09 added between slides 08 and 10 with its caption, and the revised slide note. The slide images were replaced in the assets folder and the page points at the same file names.
- `projects/vocab.html`: text updated to the revised `project-page.md` (core loop, design decisions, prototype list). `prototype-read-passage.png` is now shown before `prototype-fill-the-blank.png` under "Screenshots" with the new captions, and the demo iframe height is 760px.
- Regenerated only these two pages. The home page, other project pages and shared files were not changed, so the two home cards still match the first sentence of each page and use the updated thumbnail images.
- Checked in headless Chromium: every line of both markdown files appears on its page, no horizontal scrolling at 375px or 1280px, all images load, and the updated demo runs inside the frame.

## 2026-12-14: Home grid filters, tags and order

- Pull request #6 had been merged, so the working branch was restarted from the latest `main`.
- Reordered the home cards: Context Vocab, Cook County, APA adoption post, Semiconductor, AI investment, LA rental, College-Town Home Sales, debate essay.
- Added a tag chip to each card (AI Product, Analytics, Go-to-Market, Supply Chain or Writing) and a `data-tag` attribute used for filtering.
- Added a row of filter buttons above the grid: All (selected by default), AI Product, Analytics, Supply Chain, Go-to-Market, Writing. The row wraps inside its own container, so nothing scrolls sideways at 375px (also checked at 320px).
- The filter script is `js/filter.js`, loaded only by `index.html`. The buttons are hidden in the HTML and shown by the script, so without JavaScript every card still shows. The selected button uses `aria-pressed`, and a screen-reader status line announces how many projects are shown.
- Added styles to `css/style.css` (rules only added, none changed). No project page text and no other pages were changed.
- Checked in headless Chromium: each filter shows the right cards (2, 3, 1, 1, 1 and 8 for All), keyboard activation works, and there are no failed requests.
