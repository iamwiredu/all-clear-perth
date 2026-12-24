# General Rubbish Removal Services: sample website

First sample of a static site (HTML, CSS and JavaScript, no build step) for Frank's business.

- Tagline: "Your clean space, our priority"
- Phone: 0420 493 946 (Frank)
- Service area: Perth region, Western Australia, within about 200 km of Perth city
- Planned domain: general-rubbish-removal-services.com.au (not live, not connected)

## How to open

Double-click `index.html`, or open it in any browser. No server or install needed.
To check the mobile layout, open the browser dev tools and switch to a phone view.

## Pages

| File | Page |
|------|------|
| `index.html` | Home: tagline, services, Call and Get a Quote buttons, sticky call bar on mobile |
| `services.html` | Services in more detail |
| `quote.html` | Quote form (placeholder, not connected, nothing is sent) |
| `about.html` | About and Contact |
| `credits.html` | Photo credits (linked from every footer) |

Shared files: `css/styles.css`, `js/main.js`, `images/favicon.svg` (simple tab icon; no logo yet, the header uses a text wordmark), `images/photos/` (stock photos, see `CREDITS.md`).

The font (Archivo) loads from Google Fonts, so it needs an internet connection. Offline, the site falls back to the system font.

If you change the header or footer, change it in every page (they are plain copies).

Design notes: the look is based on the real van and crew (bold signwriting-style headings, the orange band, hi-vis stripes) rather than generic template effects. Motion is kept small: menu, button and link feedback, a header shadow on scroll, photos easing in, and smooth page-to-page transitions in browsers that support them. All of it switches off for visitors who turn on reduced motion.

## Placeholders

Anything still to be confirmed is shown in a yellow dashed box (CSS class `ph` or `ph-block`) and photo spots
still needing real photos (van, crew, Frank) are striped grey boxes (`photo-ph`). Search the HTML for `ph` to find them all.
See `DETAILS-NEEDED.md` for the list of what to ask Frank.

## Not done yet (on purpose)

- The quote form does not send anything. It needs a form service or email set up.
- No hosting, domain or deployment.
- Photos are free-licence stock images (sources and licences in `CREDITS.md`). Swap in real job photos when Frank has them.
- The site has `noindex` set so search engines skip it while it is a draft. Remove that line from each page before going live.
