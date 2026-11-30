# The Interlude State — website

A static site built with Jekyll, which GitHub Pages runs automatically on every push. No build step on your side.

## Structure

```
_config.yml            Site title, tagline, your name, Instagram, section on/off switches, Kit form
_layouts/default.html  The page shell every page uses
_includes/             Shared templates
  head.html            <head>: meta, fonts, stylesheets
  header.html          Wordmark + Join the list
  footer.html          Footer
  signup.html          Mailing-list card
  hang-tag.html        Hang tag (used by the Pairing section)
  journal-card.html    Journal teaser card (used by the Journal section)
index.html             Home page content
assets/
  css/
    tokens.css         Colours, fonts, spacing (edit the palette here)
    base.css           Reset and typography
    layout.css         Containers, grids, header, footer
    components.css     Buttons, ticking stripe, cards, tags, sign-up
    pages/home.css     Home-only styles
  designs/             Illustrations and favicon (SVG)
  images/              Photography
  js/main.js           Small interactions
  images/illustrations/ Earlier illustrations (kept, not used on the new home page)
```

## Adding a page

Create `about.html` (or `.md`) at the top level:

```
---
layout: default
title: About
slug: about
css: /assets/css/pages/about.css   # optional
---
<section class="section"><div class="container">…</div></section>
```

The header, footer and styles come from the shared templates automatically.

## Settings in `_config.yml`

- `owner_name`: your first name, shown as the handwritten signature
- `instagram`: your handle (no @), shown in the footer
- `show_pairing` / `show_journal`: turn those sections on when they're ready

## Mailing list

The sign-up form is your Kit form, set by `kit_subdomain` and `kit_form_uid` in `_config.yml`. Its look is matched to the site in `assets/css/components.css` (the "Kit form" block).

## Preview locally (optional)

```
gem install jekyll
jekyll serve
```
