# sstradingcorp.com

Website for S S Trading Corporation, built with [Jekyll](https://jekyllrb.com/) and served by GitHub Pages. GitHub builds the site automatically on every push to `main`; there is no separate build step.

## Where things live

| To change… | Edit |
| --- | --- |
| Phone, email, WhatsApp number, address, hours, headline stats | `_config.yml` |
| Product groups, categories and product lines | `_data/catalog.yml` |
| Authorized brands, "what we stock", other brands | `_data/brands.yml` |
| Awards and certificates | `_data/recognition.yml` |
| Home page sections | `index.html` |
| Header, footer, WhatsApp link | `_includes/` |
| Product category page design | `_layouts/category.html` |
| Colours, fonts, spacing | `assets/css/site.css` |

### Adding a product line
Add an entry under the right category in `_data/catalog.yml` with a `name`, optional `materials` and an `img`. Save images as `.webp`, around 720 px wide, under `assets/img/products/`.

### Adding a category
Add it to `_data/catalog.yml`, then create a page such as `products/milling/shoulder-mills.html` containing only:

```
---
layout: category
title: Shoulder Mills
group: milling
category: shoulder-mills
---
```

## Preview locally

```
gem install jekyll -v 3.10.0 webrick
jekyll serve
```
Then open http://localhost:4000.
