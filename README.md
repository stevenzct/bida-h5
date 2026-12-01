# BIDA Hong Kong H5

BIDA’s mobile landing page for the Hong Kong event is served at `/`. It contains the campaign artwork, download badges, feature descriptions, and booth assistance copy. The page fills the available width on phones and is centered within a 480px column on larger screens.

## Getting started

Use Node.js 24 to match the development environment used for verification. The project declares Node.js `>=20.9.0` in [package.json](package.json). Use npm with the committed lockfile. Store destinations and other page settings live in the source files.

From the repository root, install dependencies and run the development server.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) or use the URL printed by Next.js. The development server reloads as source files change.

## Stack and commands

| Tool | Role |
| --- | --- |
| Next.js 16 App Router | Routing, metadata, and prerendering for `/` |
| React 19 | Server Components for page content and a Client Component for badge interaction |
| TypeScript 5.9 | Strict type checking |
| Tailwind CSS 4 and PostCSS | Layout and spacing utilities alongside custom CSS for the campaign artwork |
| ESLint 9 with `eslint-config-next` | Next.js, React, and TypeScript lint rules |

Use [package-lock.json](package-lock.json) for exact installed versions.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the dependencies recorded in the lockfile |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint across the project |
| `npm run type-check` | Run TypeScript without emitting files |
| `npm run build` | Generate the production build in `.next/` and check TypeScript |
| `npm run start` | Serve an existing production build locally |

To smoke-test the production build, run the following and open the printed local URL.

```sh
npm run build
npm run start
```

## Project structure

```text
.
├── app/
│   ├── layout.tsx          # Document language, metadata, theme color, and global CSS
│   ├── page.tsx            # Home route, hero, feature list, and footer
│   ├── store-badges.tsx    # Store configuration, download badges, and native dialog
│   ├── icon.png            # Square BIDA mark used as the browser tab icon
│   └── globals.css         # Tailwind import, local font, focus styles, and campaign gradients
├── public/
│   └── assets/            # Campaign WebP images, Inter WOFF2, and the font license
├── eslint.config.mjs       # ESLint flat configuration using the Next.js presets
├── next.config.mjs         # Turbopack and output file tracing roots
├── postcss.config.mjs      # Tailwind’s PostCSS plugin
├── tsconfig.json           # Strict TypeScript and generated Next.js types
├── package.json           # Dependencies and npm scripts
├── package-lock.json      # Locked dependency versions
└── README.md
```

Next.js generates `.next/` and `next-env.d.ts`. npm installs packages into `node_modules/`. These paths are ignored by Git.

## Rendering and assets

- [app/layout.tsx](app/layout.tsx) and [app/page.tsx](app/page.tsx) are Server Components. The production build prerenders `/`, so the hero, features, and footer are visible before hydration. [app/store-badges.tsx](app/store-badges.tsx) is the only application Client Component.
- Tailwind handles layout and spacing. [app/globals.css](app/globals.css) owns the hero crop, gradients, responsive intro type, and focus ring. `cqw` values scale with the width of the page container. Keep the hero and purple feature section flush while preserving the padding around the download badges.
- Files under [public/assets/](public/assets/) are served at `/assets/`. Keep image dimensions current when replacing the logo, slogan, badges, or icons so the browser can reserve space. Badge and feature icon images use native lazy loading.
- The hero background is the page’s Largest Contentful Paint image in Chrome. If its path changes, update both `preload()` in `page.tsx` and the CSS background URL in `globals.css` so the browser can reuse the preload. The page loads the supplied Inter WOFF2 locally with `font-display: swap`. See the [Inter license](public/assets/OFL-1.1.txt).

## Updating the page

### Store destinations

Edit the `stores` array in [app/store-badges.tsx](app/store-badges.tsx). Each entry defines the store name, destination URL, badge asset, and accessible badge text. A full listing URL renders as a standard link. An empty `url` renders a button that opens the store-specific coming-soon dialog. The native dialog handles Close and Escape, and focus returns to the triggering badge when it closes.

### Copy and event artwork

- Edit the hero introduction, feature titles and descriptions, and booth assistance copy in [app/page.tsx](app/page.tsx).
- When the event date changes, update the hero artwork, the screen-reader text and `<time dateTime>` in [app/page.tsx](app/page.tsx), and the document title in [app/layout.tsx](app/layout.tsx). The artwork supplies the visible date.
- When replacing the slogan artwork, update its alternative text to match the wording in the image. The Filipino slogan is marked with `lang="fil"`.

## Verification checklist

1. Run `npm run lint`, `npm run type-check`, and `npm run build`. Check that the build marks `/` as static.
2. Serve the production build and inspect `/` at 320px, 390px, 430px, and 1280px. Check the hero crop, text wrapping, badge proportions, zero gap above the purple section, and horizontal overflow.
3. Use the keyboard to reach and activate each badge. Follow the Google Play link. For a badge with an empty URL, confirm its message, dismiss it once with Close and once with Escape, and verify that focus returns each time.
4. Check the browser console and network panel for errors, hydration warnings, and failed asset requests. On a fresh load, confirm the hero artwork fetches once and the Inter request is same-origin. Disable JavaScript and reload to confirm the main content remains visible.
