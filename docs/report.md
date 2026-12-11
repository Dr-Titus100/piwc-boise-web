# PIWC Boise website: progress report and way forward

Date: Sunday, December 6, 2026

## Summary

The first version of the PIWC Boise website is built. It copies the Church of Pentecost Buffalo site (copbuffalo.org) in colors, fonts, page list, layout and section order. Every page is done and checked on desktop and phone. The photos are free placeholders, and church details we don't have yet say "coming soon".

The site isn't online yet. GitHub didn't let me create the `piwc-boise-web` repository from my side, so it needs one quick step from you (see "What I need from you" below). Once the repository exists, I push the code and it goes live on GitHub Pages.

## What the Buffalo site has, and what I copied

**Colors and type**

| Item | Buffalo site | Boise site |
|---|---|---|
| Main navy | #0A1A7F | Same |
| Yellow | #F4D400 | Same |
| Footer | Near-black | Same (#212121) |
| Inner-page background bands | Light gray | Same (#C9C9C9) |
| Headings | Poppins | Poppins |
| Body text | Lato | Lato |
| Event titles | Playfair Display | Playfair Display |
| Buttons | Square corners, navy or yellow | Same |

**Header:** the emblem with "CHURCH OF PENTECOST" over the branch name on the left, then the menu (Home, About Us, Leadership, Sermons, Visit, Donations, Blog) with thin lines above each item and a thick line over the current page, then a navy Give button. On phones the menu folds into a three-line button.

**Home page, top to bottom (same order as Buffalo):**

1. Hero photo with a dark overlay, the curved white arc at the top, "WELCOME TO CHURCH OF PENTECOST BOISE", a short welcome line, yellow "Contact Us" and navy "Visit Us" buttons, and social icons in the bottom left.
2. "Who We Are" text.
3. Four alternating tiles beside photos: Our Tenets (navy), Our Vision (navy), Our Mission (white with navy border), Core Values (navy).
4. Navy "Latest Sermon" band with a large video picture and "Play Video".
5. "Our Ministries" tile beside a photo.
6. Yellow section with the group photo, the white "Pastoral Team" card and the large "LET'S TALK" lettering filled with a photo.
7. Navy "Upcoming Events" band with three event cards (Sunday Service, Bible Study, Friday Prayer Meeting).
8. Navy contact section with address, phone, email, social links and a message form, then a map.
9. Dark footer with the emblem, Terms, Privacy and Accessibility links, and the copyright line.
10. A floating "Let's Chat!" button in the bottom right.

**Other pages:**

- **About Us:** gray band with photo and text tiles for History, Values, Vision, Mission and Tenets. The "Read More" buttons on the home page jump to these.
- **Leadership:** Senior Pastor and First Lady at the top, then a grid of elders, deacons and deaconesses on gray. Each has a "photo coming soon" outline until real photos arrive.
- **Sermons:** a short welcome, a large featured video and a grid of eight video tiles.
- **Visit:** welcome text with address and service times, Join Our Church and Join Our Choir tiles, and the contact form with map.
- **Donations:** "Give Generously" with the one time or monthly choice, amount buttons ($10, $50, $100, $200, Other) and a Donate button.
- **Blog:** "Check back soon", the same as Buffalo's empty blog.
- **Event pages:** one page per event with time, location, description and an RSVP button.
- **Terms, Privacy, Accessibility and a 404 page.**

## What I filled in for Boise

From the public Facebook page "The Church of Pentecost PIWC Idaho" I used:

- Sunday service, 10:00 AM to 12:00 PM
- The Facebook link for the social icons

I wrote the Boise text based on Buffalo's wording. The vision and mission statements are the Church of Pentecost's own and are the same on both sites.

## Placeholders that need real details

| Item | Now shows | Where to change it |
|---|---|---|
| Phone | "Phone coming soon" (top bar and contact section) | `site.json`: `phone` |
| Email | "Email coming soon" | `site.json`: `email` |
| Office hours | "Coming soon" in the footer | `site.json`: `officeHours` |
| Photos | Free Unsplash photos | Save photos in `assets/img/` and point the pages at them |
| Pastor and leaders | "Name coming soon" with an outline | `site.json`: `pastors` and `leaders` |
| Bible study and prayer meeting times | "Day and time to be announced" | `site.json`: `events` |
| Sermon videos | Link to Facebook | `site.json`: `latestSermon` and `sermons` (YouTube links) |
| X (Twitter), Instagram, YouTube | Faded icons in the top bar, hidden in the footer | `site.json`: `social` |
| Ministry and Media photos | Free Unsplash photos | `site.json`: `ministries` and `media` |
| Contact form | Says the form is coming soon | `site.json`: `formEndpoint` (see below) |
| Online giving | Says giving is coming soon | `site.json`: `giveUrl` |
| Scripture references in the tenets | Copied from copusa.org, with a few garbled ones fixed | Check the list in "December update" below |

## December update

Changes made after looking at https://www.copusa.org/:

- The address is now 7646 Lemhi St. #2, Boise, ID 83705, on every page and on the map.
- The About page carries the national church's Who We Are, mission, vision, all 11 tenets and all 12 core values. The home page tiles use the same wording. The text lives in `src/data/beliefs.json`.
- New Ministries page with Evangelism, Youth, Women, Men, Children and Chaplaincy, using the national church's descriptions.
- New Media page with a photo grid and filters for Sunday Services, Prayer Meetings, Youth and Outreach.
- Every page except Home has a dark contact bar at the top: phone, email, address, a search box and social icons. The search box opens a search results page.
- The menu now marks the current page with a line under its name.
- The contact section and footer at the bottom are unchanged.
- The header, footer and browser tab now use the official church emblem (`assets/img/logo.png`).
- The footer follows the copusa.org layout: logo, "We are a Bible-believing church.", X, Instagram, Facebook and YouTube icons, then Quick Links, Other Links (PBS, COP USA and COP HQ websites) and Get In Touch. The legal links sit in a white bar at the bottom.
- The contact section no longer shows social icons.
- A Brief History of The Church of Pentecost, with the photo of Pastor James McKeown and his wife, sits on the About page. The home page has a short version with a Read More link. The text lives in `src/data/beliefs.json`.

Some Bible references on copusa.org looked garbled, so I used the reference that fits the text. Please check these: 1 Corinthians 15:3-8, John 20:28, Romans 4:25, 2 Timothy 4:1, 1 Corinthians 7:1-2, Philippians 2:6-11, 2 Timothy 3:16-17, and for Divine Healing 2 Kings 20:7, Matthew 8:17, Luke 10:34 and Colossians 4:14.

## How the site is built

- Plain HTML and CSS with a small script for the phone menu and forms. There's no framework or paid service.
- Church details sit in one file, `src/data/site.json`, so anyone on the media team can update the address, times, leaders or events without touching the page layout.
- `node build.mjs` assembles the pages into `_site/`. A GitHub Action runs it on every push to `main` and publishes to GitHub Pages.
- Work goes to the `dev` branch, and you merge it into `main` with a pull request. Merging publishes the site.

## What I need from you

1. **Create the repository.** Open https://github.com/new?name=piwc-boise-web&visibility=public, tick **Add a README file**, and click **Create repository**.
2. **Give Claude access to it.** If the Claude GitHub App only has access to selected repositories, add `piwc-boise-web` at https://github.com/apps/claude/installations/select_target.
3. **Tell me in this thread** once it's done. I'll push the site to the `dev` branch and open a pull request into `main`.
4. **Turn on GitHub Pages.** In the repository go to Settings, then Pages, and set Source to **GitHub Actions**.
5. **Merge the pull request.** The site goes live at https://dr-titus100.github.io/piwc-boise-web/ a minute or two later.

## Way forward

**Next few days**

- Send the address, phone, church email, service times, the emblem file, and names and roles of the pastor and leaders. I'll put them in.
- Send photos: the church building, a congregation photo for the pastoral team section, and leader portraits. Square photos work best for leaders, and wide landscape photos for the hero and tiles.

**Next few weeks**

- **Contact form:** sign up for a free Formspree or Web3Forms account with the church email and send me the form address. Messages will then land in the church inbox. GitHub Pages can't send email on its own.
- **Online giving:** choose a giving service (Tithe.ly, Givelify, PayPal Giving or the one the national church uses) and send me the link. The Give buttons will open it. The site should never take card details itself.
- **Sermons:** if the church starts a YouTube channel, send the link. I can show the latest videos.
- **Check with the district** that the Boise branch name and emblem are used the way the national church wants.

**Later, when you buy a domain**

- Buy the domain (for example `piwcboise.org`) from a registrar such as Namecheap, Cloudflare or Squarespace Domains.
- In the repository go to Settings, then Pages, then Custom domain, and enter it. GitHub shows the DNS records to add at the registrar. Then tick **Enforce HTTPS**.
- About making the repository private: GitHub Pages on a private repository needs a paid GitHub plan (Pro, Team or Enterprise). On a free plan, a private repository's site stops publishing. If you want both a private repository and a free plan, the usual answer is to keep the code private and host on Netlify or Cloudflare Pages, which deploy from private repositories for free. The code works on either without changes.

## Files

- The site code is backed up in this project at `piwc-boise/piwc-boise-web.bundle` until the repository exists.
- A full-page screenshot of the Buffalo home page I worked from is at `piwc-boise/buffalo-home-reference.png`.
