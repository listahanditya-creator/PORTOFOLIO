# Eliesta Handitya — CV & Portfolio

Next.js site with three pages: landing (`/`), CV (`/cv`) and portfolio (`/portfolio`).

## Run locally

```powershell
npm install
npm run dev
```

Then open http://localhost:3000 (or the port shown in the terminal).

## Edit content

- CV: `src/data/cv.ts`
- Portfolio posts: `src/data/portfolio.ts` — images go in `public/portfolio/` and are referenced as `image: "/portfolio/file.jpg"`.

## Design

- Font: **DM Sans** (Google Fonts) for titles and content, loaded in `src/app/layout.tsx`.
- Colours: `src/lib/palette.ts` and the variables at the top of `src/app/globals.css`, taken from `colour pallete.jpg`.
