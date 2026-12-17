# JaiminiMakes

Static one-page site. No build step: Vercel redeploys on every push to `main`.

- `content.js`: cakes, ingredients, how-it-works steps and form settings. Edit this for most changes.
- `img/`: photos. `frames/`: stills from the hero video, shown by scroll position (`d` desktop, `m` phone).
- `index.html`: layout, styles and the remaining wording.

## Before launch

- Replace the AI-generated hero video with footage of one of Jaimini's own cakes.
- Jaimini to check all wording, ingredient origins, notice period and allergen note.
- Register the food business at least 28 days before trading.
- Turn the form on: in `content.js` set `live: true` and add the Web3Forms access key.
- Remove `<meta name="robots" content="noindex">` from `index.html` so search engines can list the site.
