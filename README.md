# Reel That Moment

Website for Reel That Moment, wedding and event content creators in Malaysia.
Plain HTML, CSS and JavaScript. No build step: open `index.html` through any web server.

| To change | Edit |
|---|---|
| WhatsApp number, prices, packages, add-ons, events, terms | `js/data.js` |
| Headlines and other page text | `index.html` |
| Colours (top of the file), layout, movement | `css/style.css` |
| Hero reel, celebration tabs, estimate calculator | `js/app.js` |
| Pictures and fonts | `assets/` |

The WhatsApp number is also in the `href` links in `index.html`, as a fallback when JavaScript is off.

Run locally:

```bash
python3 -m http.server 8000
```

Fonts: Dancing Script and Poppins, both under the SIL Open Font License, hosted in `assets/fonts`.
