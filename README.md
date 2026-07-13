# damia.dev — Portfolio

Personal portfolio of **Damia Syafiqah** — junior mobile & web developer (Flutter · Python · Firebase), based in Putrajaya, Malaysia.

Single-page static site, no frameworks and no build step: plain HTML, CSS, and vanilla JavaScript.

## Structure

```
web_portfolio/
├── index.html          Markup for all sections
├── css/
│   └── style.css       All styling (design tokens as CSS custom properties)
├── js/
│   └── main.js         Site data + interactivity
└── assets/
    └── images/         Profile photo
```

The skills marquee and project cards are rendered by `js/main.js` from data arrays at the top of that file — to add a skill or a project, edit the array; no markup changes needed.

## Features

- Animated hero with text-scramble effect and floating gradient orbs
- Custom cursor with magnetic buttons (mouse devices only — disabled on touch)
- Infinite dual-direction skills marquee
- Drag-to-scroll horizontal project cards
- Scroll-triggered reveal animations via IntersectionObserver
- Experience timeline
- Fully responsive with a full-screen mobile menu

## Development

No tooling required — open `index.html` in a browser, or serve locally:

```
python -m http.server 8321
```

## Deployment

Hosted on **Netlify**. Deploy by dragging the project folder onto the site's Deploys page (or connect this repo for automatic deploys).
