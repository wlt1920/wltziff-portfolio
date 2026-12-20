![wltziff.nl: how I built my portfolio](screenshots/banner.png)

**Live site: [wltziff.nl](https://wltziff.nl)**. I'm Walter (wLt), a software and creative developer in the Netherlands.

This repository shows how my portfolio is made: the idea, the design, the technical choices and some of the real
code. The full source is private. The [`snippets/`](snippets) folder holds real excerpts from it.

![Homepage](screenshots/home.jpg)

## In short

- **A WordPress theme I wrote by hand.** No page builder and no bought theme. A small companion plugin holds the
  projects, so they stay even if the theme changes.
- **PHP 8, plain JavaScript and CSS.** [GSAP](https://gsap.com) (with ScrollTrigger and SplitText) does the
  motion, [Lenis](https://lenis.darkroom.engineering) the smooth scroll and [Swup](https://swup.js.org) the page
  transitions. There is no front-end framework.
- **Each project has a page in its own look.** A candle shop, a taxi website, a Windows app, a game, a game studio,
  music and soap operas each get a page that fits them.
- **Liquid glass.** Buttons, menus and panels are glass whose edges bend what's behind them, like a thick lens.
- **My story.** A page where one line draws my life while you scroll.
- **Privacy first.** The site has its own analytics, and they only run after you press Accept. YouTube and Spotify
  load nothing until you press play.

## What's new (December 2026)

### A new design
The site is now black and ember (`#ff5b2e`), with one family of type: [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk),
very heavy and tight for the headings, calm for the text. The big **wLt** on the homepage is the logo.

| Work | About |
|---|---|
| ![Work](screenshots/work.jpg) | ![About](screenshots/about.jpg) |

### Project pages that fly open
When you open a project, its cover flies from the list into place and turns 3D on the way. It does the same from
Next and Previous and from the browser's back button. Each page then takes the colours of its project.

| LVMINNA | AxisNex |
|---|---|
| ![LVMINNA](screenshots/lvminna.jpg) | ![AxisNex](screenshots/axisnex.jpg) |

### Liquid glass, everywhere
The buttons, the phone menu, the cookie notice, the project picker and the bars are panes of glass. CSS draws the
pane: a clear fill and light caught on the rim. JavaScript adds what CSS can't do. Each pane gets an **SVG
displacement map made for its exact size**, used inside its `backdrop-filter`, so the edges bend the page behind
them. The light on the glass follows the pointer, and pressing a button makes the glass squish a little.
Browsers that can't use an SVG filter as a backdrop (Safari, Firefox) keep the clear frosted pane. People who ask
for less transparency get solid panels.
→ [`snippets/08-liquid-glass-lens.js`](snippets/08-liquid-glass-lens.js)

On the Privacy and Cookies pages, each section is its own pane, and "On this page" has a mark of light that slides
to the section you're reading.

![Privacy page](screenshots/privacy.jpg)

### My story
A new page with no header and no footer: just **one line, drawn while you scroll**. The page travels sideways, and
in each chapter the line slows down to draw what the chapter is about. That's a toy car in a shop window in Onești,
where I was born, then my first PC, a house in AutoCAD, a bike in the Netherlands, my projects, a basketball hoop
and a microphone. Photos stand on the line, and the colours change from chapter to chapter. At the end, all the
photos slide past in two rows that never stop.

- Every path gets a lookup table from how far you've scrolled to how much of it is drawn, so the pen moves at the
  same pace on straight lines and inside drawings. → [`snippets/09-story-line-drawing.js`](snippets/09-story-line-drawing.js)
- Going in and out of the story has its own page change: a thick band waves across the screen in four rows, a thin
  line rides on it and a pen leads the way. Ember with a black line going in, black with an ember line coming out.
- A glass bar at the bottom always lists the chapters, so you can jump to any of them.
- The first screen says how many people opened the story. It's **one number and nothing else**: no cookie, no
  address, no time. → [`snippets/10-story-view-counter.php`](snippets/10-story-view-counter.php)
- With reduced motion, the chapters simply stand one under the other, fully drawn.

| A toy car in a shop window | The kid who danced |
|---|---|
| ![My story: the car](screenshots/story-car.jpg) | ![My story: basketball](screenshots/story-dance.jpg) |

### On phones
Every page is designed for a 390 px screen too. The phone menu is a dark sheet with glass tiles that tip up one
after another, close to your thumb. On a touch screen the glass is drawn the cheap way: no blur behind it, borders
instead of soft shadows and flat tones on the big cards, so scrolling stays smooth in Safari on an iPhone.

| Home | Menu | Work | Drama RO | My story |
|---|---|---|---|---|
| ![Home](screenshots/mobile-home.jpg) | ![Menu](screenshots/mobile-menu.jpg) | ![Work](screenshots/mobile-work.jpg) | ![Drama RO](screenshots/mobile-drama.jpg) | ![My story](screenshots/mobile-story.jpg) |

### Projects on the site now
Drama RO and DramaRO Studio (soap operas about fruit), wltziff Analytics, AxisNex, LVMINNA, VioTaxi, KroneeQ,
The World Below and MOOD99.

## How it's built

```text
WordPress (PHP 8)
├── Companion plugin "WLT Projects"   projects, categories and their fields (the data stays if the theme changes)
└── Theme "WLT" (classic PHP templates)
    ├── front-page.php, page-about.php, page-my-story.php, page.php, archive-wlt_project.php
    ├── single-wlt_project.php          picks the page for each project
    ├── inc/
    │   ├── pages/                      one file per project page (axisnex, lvminna, viotaxi, drama, mood99, ...)
    │   ├── story.php, story-art.php    the project covers and the shared parts of project pages
    │   ├── analytics.php               first-party analytics (after consent), the dashboard, the story counter
    │   ├── reviews.php                 reviews without accounts, with anti-spam
    │   ├── github.php, spotify.php     live data, cached on the server
    │   └── seo.php                     structured data and sitemap extras
    └── assets/
        ├── css/   proof.css (the design), glass.css (liquid glass), story.css, my-story.css
        └── js/    proof.js (motion, page flight), glass.js, my-story.js, consent.js
```

- **Page transitions** with Swup: links swap only the content. Everything a page starts (GSAP tweens,
  ScrollTriggers, observers, the glass) is cleaned up when you leave it.
- **Motion** changes only `transform` and `opacity`, and loops pause when they're off screen.
  `prefers-reduced-motion` turns the movement off everywhere.
- **Hosting** on Hostinger.

## Features worth a look

### Reviews without accounts, and without spam
On the [AxisNex page](https://wltziff.nl/projects/axisnex/) anyone can leave a star rating and a short review.
There's no sign-up, so the anti-spam works without one:

- One review per person, checked with a salted hash of the IP address and a random token in the browser.
- A honeypot field, a minimum time on the form, no links and length limits.
- At most 30 new reviews per hour for the whole site.

→ [`snippets/02-reviews-no-account-anti-spam.php`](snippets/02-reviews-no-account-anti-spam.php)

### Analytics I wrote myself
Visits are only counted after you press Accept. No IP addresses are stored, and visits are deleted after 30 days.
Anyone can delete their own visits with their visit number. Read more in [wltziff-analytics](https://github.com/wlt1920/wltziff-analytics).

### Live data, cached carefully
The AxisNex page always shows the newest release from GitHub, and the MOOD99 page lists every song as soon as
it's on Spotify. Each source is cached on the server and has a fallback, so a slow API never slows the page down.
→ [`snippets/06-live-github-release.php`](snippets/06-live-github-release.php),
[`snippets/07-spotify-api-cache.php`](snippets/07-spotify-api-cache.php)

### Privacy-first embeds
YouTube and Spotify players are a poster with a play button. Nothing loads from them until you press play.
→ [`snippets/03-privacy-first-embeds.php`](snippets/03-privacy-first-embeds.php)

## Accessibility

- `prefers-reduced-motion` and `prefers-reduced-transparency` are respected.
- Keyboard focus is always visible. The story's chapter list works with the keyboard and closes with Esc.
- Text colours are chosen for WCAG AA contrast on each page's own colours.

## Snippets

| File | What it shows |
|---|---|
| [`02-reviews-no-account-anti-spam.php`](snippets/02-reviews-no-account-anti-spam.php) | REST API for reviews, one per person, anti-spam |
| [`03-privacy-first-embeds.php`](snippets/03-privacy-first-embeds.php) | Click-to-load YouTube and Spotify with cached oEmbed |
| [`04-critical-css.php`](snippets/04-critical-css.php) | Inlined critical CSS with a non-blocking full stylesheet |
| [`06-live-github-release.php`](snippets/06-live-github-release.php) | Newest release from the GitHub API, cached, with a fallback |
| [`07-spotify-api-cache.php`](snippets/07-spotify-api-cache.php) | Spotify Web API (Client Credentials) with a cached token |
| [`08-liquid-glass-lens.js`](snippets/08-liquid-glass-lens.js) | Liquid glass: an SVG displacement map per pane, used as a backdrop filter |
| [`09-story-line-drawing.js`](snippets/09-story-line-drawing.js) | My story: drawing one SVG line at an even pace while you scroll |
| [`10-story-view-counter.php`](snippets/10-story-view-counter.php) | A view counter that stores one number and nothing about who |

---

**Contact**: [wltziff.nl](https://wltziff.nl), [LinkedIn](https://www.linkedin.com/in/walter-argint-636b53263/),
wltcollabs@gmail.com

© 2026 Walter (wLt). The code excerpts are shown for reference. Please don't reuse them without asking.
