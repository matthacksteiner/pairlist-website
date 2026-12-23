# Pairlist website

The landing page of [Pairlist](https://github.com/matthacksteiner/pairlist), a free and open-source task manager for web and Android. This repository contains only the website. The app, its documentation and the Android releases are in the [app repository](https://github.com/matthacksteiner/pairlist).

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

## Good to know

- **Address:** canonical links, the sitemap and social previews use `https://pairlist.app`. Set `SITE_URL` during the build to use another address.
- **Release date:** the build reads the date of the latest Pairlist release from GitHub. If GitHub does not answer, the page leaves that line out. A new release shows up after the next build.
- **Screenshots:** the images in `src/images` show the real app with example data. When the app changes visibly, retake them together with the social image `public/pairlist.png`.

## Contributing

Found a typo or something that no longer matches the app? Open an issue or a pull request here. For the app itself, use the [app repository](https://github.com/matthacksteiner/pairlist/issues).

The Geist font is under the SIL Open Font License, see [`public/OFL.txt`](public/OFL.txt).
