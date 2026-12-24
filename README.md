# Homepage

Personal homepage for Hilman Fikry, built with vanilla JavaScript Web
Components, plain CSS, and Webpack.

Live: <https://gofhilman.my.id/>

## Features

- Single-page, hash-routed sections: Home, About, Projects, Blog, Contact, and
  Changelog
- Design inspired by <https://steinberg.nu/> with Silkscreen and Quicksand
  typography, a centered layout, and soft section transitions
- Data-driven placeholder content for all sections
- Image optimization for production builds via `image-minimizer-webpack-plugin`
  and imagemin (including WebP generation)
- Placeholder blog and changelog sections

## Tech Stack

- JavaScript Web Components (no framework)
- Plain CSS
- Webpack 5 (dev server, production build, image optimization)
- ESLint + Prettier
- Knip + npm-check-updates

## Project Structure

- `src/index.js` entry point and component registration
- `src/template.html` base HTML shell
- `src/styles.css` site styles and responsive layout
- `src/components/` custom elements for the header, footer, and sections
- `src/data/` placeholder content for each section
- `src/modules/section-router.js` hash-based section navigation
- `src/assets/` portrait and favicon
- `webpack.common.js`, `webpack.dev.js`, `webpack.prod.js` build config
- `dist/` production output

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server with live reload:

```bash
npm run dev
```

Open the site in a browser automatically:

```bash
npm start
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Content Updates

Edit the data files to change site content:

- `src/data/site-data.js` — site title, footer navigation, social links
- `src/data/home-data.js` — avatar and home intro
- `src/data/about-data.js` — about content blocks (`paragraph`, `image`, `subheader`)
- `src/data/projects-data.js` — placeholder project content blocks
- `src/data/blog-data.js` — placeholder blog content blocks
- `src/data/contact-data.js` — contact copy and form placeholders
- `src/data/changelog-data.js` — year-grouped changelog entries

## Scripts

| Script                 | Description                                     |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Start the Webpack dev server                    |
| `npm start`            | Start the dev server and open the browser       |
| `npm run build`        | Create an optimized production build in `dist`  |
| `npm run build:dev`    | Create a development-mode build in `dist`       |
| `npm run preview`      | Serve the production config with the dev server |
| `npm run lint`         | Lint JavaScript with ESLint                     |
| `npm run lint:fix`     | Fix auto-fixable ESLint issues                  |
| `npm run format`       | Format files with Prettier                      |
| `npm run format:check` | Check formatting without writing changes        |
| `npm run knip`         | Find unused files, exports, and dependencies    |
| `npm run update-deps`  | Upgrade dependencies to their latest versions   |
| `npm run check`        | Run lint, format check, and knip                |
| `npm run deploy`       | Build and push `dist` to the `gh-pages` branch  |

> Note: npm 12 blocks dependency install scripts by default. The required
> imagemin binaries are approved in `package.json` via `allowScripts`; if you
> reinstall on a fresh machine, approve them if npm asks:
> `npm install-scripts approve cwebp-bin gifsicle mozjpeg pngquant-bin`.

## Deployment

The site is deployed to GitHub Pages from the `dist` folder using a subtree:

```bash
npm run deploy
```
