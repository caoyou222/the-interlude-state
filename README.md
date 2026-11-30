# The Interlude State — website

A static site built with Jekyll, which GitHub Pages runs automatically on every push. No build step on your side.

## Structure

```
_config.yml            Site title, tagline, Kit form settings
_data/navigation.yml   Menu links (used by header and footer)
_layouts/default.html  The page shell every page uses
_includes/             Shared templates
  head.html            <head>: meta, fonts, stylesheets
  header.html          Wordmark + menu
  footer.html          Footer
  signup.html          Mailing-list card
  hang-tag.html        Hang tag  {% include hang-tag.html name="…" note="…" %}
  step-card.html       Colour-block card
  journal-card.html    Journal teaser card
index.html             Home page content
assets/
  css/
    tokens.css         Colours, fonts, spacing (edit the palette here)
    base.css           Reset and typography
    layout.css         Containers, grids, header, footer
    components.css     Buttons, ticking stripe, cards, tags, sign-up
    pages/home.css     Home-only styles
  designs/             Illustrations, motifs, favicon (SVG)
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

## Mailing list

The sign-up form is your Kit form, set by `kit_subdomain` and `kit_form_uid` in `_config.yml`. Its look is matched to the site in `assets/css/components.css` (the "Kit form" block).

## Preview locally (optional)

```
gem install jekyll
jekyll serve
```
