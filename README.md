# Afifi Dental Clinic demo site

A static Arabic (RTL) demo landing page with an English toggle. No build step, no dependencies.

## Publish on GitHub Pages

1. On GitHub, create a new public repository named `afifi-dental` (no README, no .gitignore).
2. Upload the contents of this folder to the repo root: `index.html`, `README.md` and the `assets` folder. Use "Add file > Upload files" and drag them in, then commit to `main`.
3. Open Settings > Pages. Under "Build and deployment" choose Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`, then Save.
4. Wait about a minute. The site goes live at:
   https://saifeldeenelsherbiny-sys.github.io/afifi-dental/

## If you name the repo differently

Open `index.html` and replace `https://saifeldeenelsherbiny-sys.github.io/afifi-dental/` with your real Pages URL in these four places: `canonical`, `og:url`, `og:image` and `twitter:image`. The image URL must stay absolute and end with `assets/preview.png`.

## Before you send it to the clinic

- Opening hours and street address are not on the page because they are not known. Add them in `assets/app.js` (the `hh` and `aa` strings, Arabic and English) once you have them.
- The page says the price is set after the examination and told to the patient before treatment. Check this with the clinic or remove the `pnote` line in `assets/app.js`.
- The footer says it is a sample design. Change the `ft` string when the clinic approves it.
- WhatsApp caches link previews per URL. If you change the card image after sharing, add `?v=2` to the link you send.

## Files

- `index.html`: page and link-preview tags
- `assets/style.css`, `assets/app.js`: styles, texts (both languages), form and toggle
- `assets/preview.png`: 1200x630 link-preview card
- `assets/favicon.svg`: icon
