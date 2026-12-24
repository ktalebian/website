# Kousha Talebian’s portfolio

Run `npm ci` and `npm run dev`, then open [localhost:4041](http://localhost:4041).

## Updating content

- Edit `src/app/page.tsx` for the homepage introduction and `src/lib/profile.ts` for the current role.
- The project and experience lists, detail pages and sitemap use `src/app/projects/store.ts` and `src/app/experiences/store.ts`. The first two projects appear on the homepage. Keep IDs stable because they form public URLs and appear in links between pages.
- The résumé viewer and download both use `public/resume.pdf`. Changes to the profile don’t update the PDF.
- Add research by inserting an object at the top of [research.json](src/data/research.json). The homepage shows the first two visible entries in file order. Research and Projects each show ten items per page.

Give each entry a unique, stable URL slug as its `id`. The site generates `/research/{id}`, its sitemap entry and links from the list automatically. A paper with two versions can use one record.

```json
{
  "id": "paper-slug",
  "type": "Journal article",
  "date": "2026",
  "authors": ["Kousha Talebian"],
  "citation": { "journal_title": "Journal name", "doi": "10.…/…" },
  "title": "Paper title",
  "summary": "A concise statement of the problem, method and main result.",
  "links": { "arXiv": "https://arxiv.org/abs/…", "Journal": "https://doi.org/…" }
}
```

For publications, use `authors` in byline order, `date` as the publication year and `citation` for [Google Scholar fields](https://scholar.google.com/intl/en/scholar/inclusion.html) without the `citation_` prefix. Include a DOI only for the work itself. An optional `abstract` displays the complete author-written abstract in place of the short summary and note. Use `related` to list other entry IDs. The site links them in both directions.

For OEIS entries, include the sequence number in `pageTitle` and `description` for search results. Other optional fields include `tags` (homepage topics), `teaser` (short preview), `note`, `questions` (a list of strings) and `plot` (a list of numbers). Only A401971 uses `"plot": "memory"` to calculate its terms. Use `"previewOnly": true` to show an entry in development only.

## Checking a production build

Run the following commands from the project root. The browser installation is needed once per Playwright browser version.

```sh
npx playwright install chromium webkit
npm run lint
npm run build
npm start -- --hostname 127.0.0.1 --port 4042
```

With the server running, open another terminal in the same directory.

```sh
npm run seo:check
npm run ui:check
```

Both checks default to `http://127.0.0.1:4042`. To use a different local server, append its origin, for example `npm run ui:check -- http://127.0.0.1:4169`.

The SEO check verifies metadata, the sitemap and internal links. The UI check exercises Chromium with larger default text and WebKit at its default size. It covers page layouts, keyboard scrolling, rotation, the résumé dialog, clipboard feedback and 404 pages without JavaScript. It also checks that hovering preloads only the selected destination, tapping avoids duplicate prefetches and copy confirmations leave the contact rows in place.
