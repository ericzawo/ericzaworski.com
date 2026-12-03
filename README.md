# ericzaworski.com

Source for [Eric Zaworski's personal website](https://ericzaworski.com).

A small static site built with HTML, CSS, and vanilla JavaScript. No package installation or build step is required.

## Site structure

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage |
| `awards.html` | Awards |
| `published.html` | Published work |
| `contact.html` | Contact page |
| `underdog.js` | Interactive homepage dog |
| `underdog.css` | Dog animation and supporting homepage styles |
| `assets/` | Images, animation frames, and fonts |
| `CNAME` | Custom domain |
| `robots.txt` and `sitemap.xml` | Search crawler configuration |

Page-specific styles and scripts live in the HTML files. The homepage includes a dark-mode toggle, clocks for three cities, and a clickable dog that interacts with page elements.

## Local preview

With Git and Python 3 installed:

```sh
git clone https://github.com/ericzawo/ericzaworski.com.git
cd ericzaworski.com
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). Preview the other pages at `/awards.html`, `/published.html`, and `/contact.html`.

The navigation uses absolute production URLs, so those links take you to the live site. Use the local URLs above when checking edits. Some images and the analytics script load from external services.

## Editing

Edit the HTML files directly. Keep shared navigation and repeated page elements consistent across pages. Update `sitemap.xml` when adding or removing public pages.

Before publishing changes, check:

- Desktop and mobile layouts.
- Navigation, images, and links.
- Light and dark appearance.
- Keyboard controls and reduced-motion behavior when changing interactive elements.

The bundled Gaegu font license is in [assets/fonts/gaegu-license.txt](assets/fonts/gaegu-license.txt).
