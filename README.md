# Tamil Sudharson Productions — Portfolio Website

A cinematic, single-page portfolio site built for **Tamil Sudharson Productions**, an independent Tamil short-film production house. The site introduces the studio, showcases its director, and hosts a growing reel of Instagram and YouTube work.

**Live site:** https://ts-productions-website.vercel.app/
**Repository:** https://github.com/sasivarman-s/TS-productions-website

---

## Overview

This was built as a real client project — a friend running his own short-film production house needed a simple, professional web presence to showcase his work and make it easy for people to connect with him. The brief called for a cinematic feel with a memorable intro, since the client is a director.

## Features

- **Clapperboard intro animation** — a film slate animates in and "claps" shut before revealing the site, echoing the client's world as a filmmaker
- **Studio section** — bio, mission, and what the production house specializes in
- **Reels & Films showcase** — 4 Instagram reel card slots + 4 YouTube video card slots, each embeddable via `iframe` and linked to the client's channels
- **Connect section** — Instagram, YouTube, phone, and email as quick-access cards
- Fully **responsive** — works across mobile, tablet, and desktop
- Respects `prefers-reduced-motion` for accessibility
- No backend, no build tools, no dependencies to install — pure HTML/CSS/JS

## Tech Stack

- **HTML5**
- **Tailwind CSS** (via CDN, no build step)
- **Vanilla JavaScript** (intro sequence, scroll-reveal animations)
- **Google Fonts** — Bebas Neue, Playfair Display, Inter

## Project Structure

```
TS-productions-website/
├── index.html      # All page markup and sections
├── style.css        # Clapperboard animation, film textures, card styling
├── script.js         # Intro sequence, scroll-reveal, footer year
├── logo.jpeg          # Production house logo
├── profile.png         # Director's photo
└── README.md
```

## Running Locally

No installation needed — it's a static site.

1. Download/clone the folder
2. Open `index.html` directly in a browser

or, for a local dev server:

```bash
cd ts-production
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deploying

Live on **Vercel**, deployed directly from this GitHub repository — pushes to the repo trigger an automatic redeploy.

1. Push this folder to a GitHub repository
2. In Vercel, import the repo as a new project (no build command needed — it's a static site, framework preset: "Other")
3. Vercel deploys it and assigns a live `*.vercel.app` URL automatically

## Adding New Reels / Videos

There's no admin panel or database by design — updates are made directly in `index.html`, since the client isn't a developer and this keeps the site free and simple to host.

**Instagram Reel:** find the relevant `<iframe class="reel-iframe" src="about:blank">` in the *Instagram Reels* section and set `src` to:
```
https://www.instagram.com/reel/REEL_ID/embed
```

**YouTube Video:** find the relevant `<iframe class="reel-iframe" src="about:blank">` in the *YouTube Films* section and set `src` to:
```
https://www.youtube.com/embed/VIDEO_ID
```

(`REEL_ID` / `VIDEO_ID` come from the reel's or video's own URL.)

## Credits

- **Client:** Tamil Sudharson Productions
- **Design & Development:** Sasivarman
