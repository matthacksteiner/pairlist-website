# Pairlist website

The website of [Pairlist](https://github.com/matthacksteiner/pairlist), a free and open-source task manager for web and Android: the pages and the documentation in six languages and a demo that runs in the browser. The app itself, its documentation files and the Android releases are in the [app repository](https://github.com/matthacksteiner/pairlist).

![Pairlist on desktop and mobile](public/pairlist.png)

The site is built with [Astro](https://astro.build) and runs on Cloudflare Workers.

## Development

You need Node 22.23.4 or later and pnpm.

```sh
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the site for production |
| `pnpm preview` | Serves the production build locally |
| `pnpm exec cf deploy` | Builds the site and deploys it to Cloudflare |

The Worker is configured in `cloudflare.config.ts`. To deploy a copy to your own account, change the values there first.

`pnpm dev` and `pnpm build` first download the app from GitHub, for the documentation and the demo. To use a local checkout instead, set `APP_DIR`, for example `APP_DIR=../pairlist pnpm dev`.

## How it is put together

- **Pages:** `src/routes.ts` lists every page with its address in each language. Canonical links, `hreflang`, the language menu and the sitemap come from there. Every page exists in all six languages. `src/components/LanguageBar.astro` suggests the page in the language of the visitor's browser.
- **Texts:** they are in `src/text`, one file per page, with all languages next to each other. `{android}the app{/}` in a text becomes a link, see `src/links.ts`.
- **Documentation:** the English pages under `/docs/` are the Markdown files from `docs/` in the app repository. Change them there. The translations are in `src/docs/<language>`. The first line of each one holds the version of the English file it was made from, and every heading ends with the English anchor, such as `{#updates}`, so links work in all languages. When the English file changes, the build prints a warning with the new version, and the page points to the English original until the translation and its first line are updated. A new file needs an entry in `src/docs.ts`, `src/routes.ts` and `src/text/docs.ts`, and a translation in each language.
- **Demo:** `scripts/app.mjs` bundles the unchanged web app together with its server for the browser. SQLite runs as WebAssembly and everything stays in the tab. The example household is in `src/demo/samples.js`.

## Good to know

- **Address:** canonical links, the sitemap and social previews use `https://pairlist.app`. Set `SITE_URL` during the build to use another address.
- **Release:** the build reads the date, size and download address of the latest APK from GitHub. If GitHub does not answer, the buttons lead to the release page and the details are left out. A new release and changed documentation show up after the next build.
- **Screenshots:** the images in `src/images` show the real app with example data. When the app changes visibly, retake them together with the social image `public/pairlist.png`. `today-*.webp` (950 × 666) and `groceries-*.webp` (375 × 790) come from the demo in each language, in light mode at double resolution. The phone views of each theme (`lemon-light-*.webp` and so on) and the Android app (`android-*.webp`) also exist once per language.

## Contributing

Found a typo or something that no longer matches the app? Open an issue or a pull request here. For the app itself, use the [app repository](https://github.com/matthacksteiner/pairlist/issues).

The Geist font is under the SIL Open Font License, see [`public/OFL.txt`](public/OFL.txt).
