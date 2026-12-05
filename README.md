# Yuan's Portfolio

A bilingual (English / Bahasa Indonesia) personal portfolio about photography, technology and music. Vanilla HTML, CSS and JavaScript with no dependencies or build step.

## Structure
```
index.html          page markup (text comes from language.js)
css/style.css       design tokens (dark/light) and layout
js/language.js      ALL site text, English and Indonesian
assets/fonts/       self-hosted Space Grotesk and Inter (latin subset)
assets/icons/       sprite.svg: brand icons (Simple Icons, CC0) and interface icons (Lucide, ISC); inlined in index.html
js/main.js          links, theme, drawer, nav, gallery lightbox
assets/images/      hero.webp, photo-1.jpg ... photo-5.jpg
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Update images
Add `hero.webp` and `photo-1.jpg` to `photo-5.jpg` to `assets/images/`. The gallery adopts each photo's natural aspect ratio once loaded. Until a file exists, a "to be added" placeholder is shown. Photo alt text is generic ("Photograph 1 of 5"); edit `photo.alt` in `language.js` or add per-photo text once you decide what to describe.

## Edit text
Open `js/language.js` and edit the `en` and `id` objects. Both must keep the same keys. Project names, artist names and song titles stay in `index.html` because they are not translated.

## Change project, music and social links
At the top of `js/main.js`, replace `null` in `LINKS` with a full `https://` URL. Links set to `null` render as disabled placeholders. Non-https values are ignored.

## Deploy on Vercel
Push the folder to GitHub, import the repository in Vercel, and choose the "Other" framework preset with no build command and the root as the output directory.

## AI-assisted development disclosure
This website was developed with the assistance of AI tools. AI assistants were used to help generate and refine code, while project direction, content decisions, file organization, repository management, testing, and deployment were handled by the project owner.

## Icons
Brand icons come from Simple Icons and interface icons from Lucide, both inlined as an SVG sprite at the top of `index.html`. ChatGPT/OpenAI is no longer offered by Simple Icons, so it appears as a text wordmark (`.wordmark` in the AI chain). To use an official logo, add an SVG `<symbol>` to the sprite and replace the wordmark `<span>`.
