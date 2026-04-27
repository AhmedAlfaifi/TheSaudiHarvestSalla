# The Saudi Harvest Twilight Theme

Twilight-compatible Salla theme setup for:

- Arabic brand name: `المحصول السعودي`
- English brand name: `The Saudi Harvest`

This repository is built from the official [SallaApp/theme-raed](https://github.com/SallaApp/theme-raed) starter and keeps the required Twilight structure intact, including `twilight.json` in the repository root.

## Project purpose

This repo supports two separate workflows:

1. Local front-end development on `http://localhost:3000`
2. Official Salla store-connected preview through `salla theme preview`

The localhost mode is a local-only developer harness for quick visual iteration.
The official Salla preview mode is the real store-connected workflow and remains required for validating Twig rendering, live store data, and store behavior.

## Prerequisites

- Node.js `20+`
- npm `10+`
- [Salla CLI](https://docs.salla.dev/422774m0)
- Salla Partners account
- GitHub account
- GitHub Personal Access Token with `repo` scope for Salla theme preview/import workflows

## Repository requirements

This repo intentionally preserves the Twilight theme structure:

- `twilight.json` stays in the root
- `src/views/` contains the Twig theme templates
- `src/assets/` contains source CSS/JS/images
- `public/` contains the built theme assets that are shipped with the repo

Do not move `twilight.json` out of the repository root.
Salla detects the imported theme from the GitHub repository using that root file.

## Local setup

```bash
cd "C:\Users\Ahmed Alfaifi\OneDrive\Desktop\Coffee Package\Salla Store 2\saudi-harvest-twilight-repo"
npm install
```

After install, validate the repo:

```bash
npm run lint
```

## Local development on localhost:3000

Run:

```bash
npm run dev
```

What this does:

- starts webpack in watch mode for the Twilight theme assets
- serves the local developer harness on `http://localhost:3000`
- reloads the browser when built assets or the local dev page change

The local harness is available at:

- `http://localhost:3000/`
- `http://localhost:3000/dev/index.html`

Important:

- `localhost:3000` is the local development mode only
- it is useful for front-end iteration on styles, assets, and general brand direction
- it is **not** a replacement for store-connected Salla preview

## Production/theme build

Run:

```bash
npm run build
```

This rebuilds the theme assets into `public/`.

Run this before pushing to GitHub so the committed `public/` output matches the current source.

## Official Salla preview

Run:

```bash
salla login
npm run preview:salla
```

Equivalent direct command:

```bash
salla theme preview
```

Notes:

- you must run this from the theme repository root
- the CLI may ask you to choose a demo store
- the CLI may open its own preview browser/session
- the official Salla preview may **not** use port `3000`, and that is expected
- Salla CLI requires you to be logged in to your Salla Partners account
- Salla CLI theme workflows also require GitHub access via PAT when working with synced theme repositories

Optional preview with a specific demo store:

```bash
salla theme preview --store=your_demo_store_name
```

You can list demo stores with:

```bash
salla store list
```

## npm scripts

```json
{
  "dev": "node scripts/dev-runner.js",
  "dev:assets": "webpack --mode development --watch",
  "serve:local": "live-server public --host=127.0.0.1 --port=3000 --entry-file=dev/index.html --no-browser --quiet",
  "build": "webpack --mode production",
  "preview:salla": "salla theme preview",
  "lint": "node scripts/validate-theme.js",
  "format": "prettier --write --ignore-unknown \"README.md\" \"package.json\" \"twilight.json\" \".gitignore\" \".prettierrc.json\" \"webpack.config.js\" \"tailwind.config.js\" \"postcss.config.js\" \"scripts/**/*.js\" \"src/dev/**/*.html\" \"src/assets/styles/04-components/saudi-harvest-brand.scss\""
}
```

## Git workflow

Check repository status:

```bash
git status
```

Stage everything:

```bash
git add -A
```

Create commits:

```bash
git commit -m "Bootstrap Twilight theme from Theme Raed starter"
git commit -m "Add localhost dev workflow for Twilight theme"
git commit -m "Customize Saudi Harvest brand foundation"
git commit -m "Prepare theme for GitHub import into Salla"
```

Add your GitHub remote:

```bash
git remote add origin https://github.com/AhmedAlfaifi/TheSaudiHarvestSalla.git
```

Push:

```bash
git branch -M main
git push -u origin main
```

## What to check before pushing

- `twilight.json` exists in the repository root
- `npm install` completed successfully
- `package-lock.json` exists and is committed
- `npm run build` completed successfully
- `public/` contains the latest built assets
- `npm run lint` passes
- `README.md` still explains both preview modes clearly
- `twilight.json` placeholder values such as author email are updated to your real values before import/publish

## Import into Salla Partners Portal

After local approval and GitHub push:

1. Log in to Salla Partners Portal
2. Go to Themes
3. Choose `Import Theme`
4. Select the connected GitHub account
5. Choose this GitHub repository
6. Complete the import form with icon/category/screenshots if needed
7. Confirm import

Salla detects the theme using `twilight.json` from the repository root.

## Post-import preview flow

After the repo is connected/imported, you can still work locally:

```bash
npm install
npm run dev
npm run preview:salla
```

Use:

- `npm run dev` for fast local styling iteration
- `npm run preview:salla` for the official Salla demo-store preview

## Troubleshooting

### `npm install` fails because the original starter expected pnpm

This repo has already been adapted for npm, and `package-lock.json` should be committed after install.

### `salla theme preview` asks for authentication

That is expected.
Run `salla login`, then make sure your GitHub PAT is connected for theme workflows.

### `localhost:3000` does not exactly match the live Salla storefront

That is expected.
The localhost page is a local-only harness.
Use `salla theme preview` for the actual store-connected theme preview.

### Theme is not detected on import

Check the following first:

- the GitHub repo contains `twilight.json` in the root
- the repo is the one connected/selected in Partners Portal
- the import is pointed at the repository root, not a parent folder

### I changed source files but the committed output still looks old

Rebuild before pushing:

```bash
npm run build
git add -A
git commit -m "Rebuild theme assets"
```
