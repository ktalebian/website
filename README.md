# Kousha Talebian’s portfolio

Run `npm ci` and `npm run dev`, then open [localhost:4041](http://localhost:4041).

## Updating content

- Edit `src/app/page.tsx` for the homepage introduction and `src/lib/profile.ts` for the current role.
- The project and experience lists, detail pages and sitemap use `src/app/projects/store.ts` and `src/app/experiences/store.ts`. The first two projects appear on the homepage. Keep IDs stable because they form public URLs and appear in links between pages.
- The résumé viewer and download both use `public/resume.pdf`. Changes to the profile don’t update the PDF.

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
