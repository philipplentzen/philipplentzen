[![Schriftzug mit einer Karte von Aachen und dem Text "kreativer entwickler. digitaler tüftler & öcher jong" in der Mitte, daneben die initialen PL für Philipp Lentzen](https://philipplentzen.dev/opengraph-image.jpg "kreativer entwickler. digitaler tüftler & öcher jong")](https://philipplentzen.dev/)

## Requirements

- Node.js 26 (see `.node-version`)
- pnpm, through [Corepack](https://github.com/nodejs/corepack): `corepack enable` picks the version from `packageManager` in `package.json`.
  Node.js 25 and later don't bundle Corepack, so install it first with `npm install --global corepack`.

## Setup

```sh
npm install --global corepack
corepack enable
pnpm install
pnpm dev
```

`pnpm install` also installs the Git hooks through Lefthook.

## Scripts

| Script           | What it does                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `pnpm dev`       | Starts the Next.js dev server                                        |
| `pnpm build`     | Builds the static export into `apps/philipplentzen/out`              |
| `pnpm typecheck` | Generates the Next.js route types and runs `tsc`                     |
| `pnpm e2e`       | Builds the site in E2E mode and runs the Playwright screenshot tests |
| `pnpm format`    | Lints and formats the code with Biome and applies safe fixes         |

## Releases

[Release Drafter](https://github.com/release-drafter/release-drafter) keeps a draft release up to date from the titles of the merged pull requests.
Publishing that draft deploys the release to production.
