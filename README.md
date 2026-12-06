# PIWC Boise website

The website for The Church of Pentecost, PIWC Boise. Its look and page layout follow the Church of Pentecost Buffalo site (copbuffalo.org).

## How it works

This is a plain static site with no frameworks and nothing to install except Node.

- `src/data/site.json` holds the church details: address, phone, email, service times, social links, events, leaders and sermons. Most updates happen here.
- `src/pages/` holds the text of each page.
- `src/partials/` holds the header, footer and contact section shared by every page.
- `assets/` holds the stylesheet, script and images.
- `build.mjs` puts it all together into `_site/`.

To preview on your computer:

```
node build.mjs
cd _site && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Common updates

- **Address, phone, email:** edit `address1`, `address2`, `mapQuery`, `phone` and `email` in `site.json`.
- **Logo:** save the official emblem as `assets/img/logo.png` and change `logo` in `site.json` to `assets/img/logo.png`.
- **Photos:** save them in `assets/img/` and point the `src` (or the `image` in `site.json`) at them, for example `assets/img/sunday.jpg`. The current photos are free Unsplash placeholders.
- **Leaders:** fill in `name`, `role` and add `"photo": "assets/img/elder-name.jpg"` for each person in `pastors` and `leaders`.
- **Sermons:** put YouTube links in `latestSermon.url` and each item in `sermons`.
- **Contact form:** create a free form at Formspree or Web3Forms and paste its address into `formEndpoint`.
- **Online giving:** paste the giving page link (Tithe.ly, Givelify, PayPal and so on) into `giveUrl`.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/pages.yml`. Work happens on the `dev` branch and reaches `main` through a pull request.
