# JaiminiMakes

Static single-page site. No build step, no dependencies, no framework.

    index.html      the whole site (HTML + CSS + JS inline)
    assets/         product photography (optimised, max 980px)
    fonts/          Zodiak + Sentient, self-hosted woff2 (Fontshare)
    vercel.json     caching + security headers

## Deploy to Vercel

Framework preset **Other**, build command **none**, output directory **./**

**Git (recommended)** — import this repo at vercel.com. Every push to `main`
redeploys automatically.

**Drag and drop** — vercel.com > Add New > Project > drop this folder.

**CLI**

    npm i -g vercel
    vercel          # preview deploy
    vercel --prod   # production

## Booking form

Posts to Web3Forms, which relays submissions to jaiminisharma90@gmail.com.
The destination address is stored on their server and never appears in the
page source. Reply-to is set to the enquirer's address.

The access key is already wired in. It is a public, client-side key by design
(Web3Forms only accepts submissions from a browser, not from a server), so it
is safe in a public repo.

**Verify after the first deploy:** open the live site, submit the form, confirm
the email arrives. It cannot be tested from the command line.

**Recommended once a domain is attached:** in the Web3Forms dashboard, restrict
the key to that domain. Otherwise anyone who reads the page source can post to
the form from elsewhere.

Free tier is 250 submissions/month.

## Known gaps before this goes public

- **Testimonials are placeholder copy.** The "In their words" section contains
  three invented quotes. Replace with real ones or delete the section.
- **No custom domain** — running on a vercel.app subdomain.
- **No Open Graph tags** — link previews render a blank card.
- **Product copy is partly inferred** from Instagram captions and needs
  checking for accuracy (layer counts, lead times, provenance claims).
- **"Registered domestic kitchen"** appears in the provenance section. Confirm
  the council food-business registration is in place, or remove the line.
- **Image upload was removed** from the booking form. Restoring it needs a
  relay that accepts multipart uploads (Formspree or Basin); Web3Forms free
  tier does not.

## Editing

Everything is in `index.html`. The design system sits at the top of the
`<style>` block: colour tokens, type scale, 8px spacing scale, radius scale,
shadows, motion easing. Change the tokens, not the individual rules.
