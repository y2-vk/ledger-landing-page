# Ledger landing page

A responsive product landing page for a made-up invoicing app, built with plain HTML, CSS and 30 lines of JavaScript. No framework, no build step, no dependencies: open `index.html` and it works.

![Desktop screenshot](docs/desktop.png)

## What is in it

- Sticky header with a nav that collapses into a menu button under 46rem
- Hero with a CSS-only dashboard mock (the bar chart is flexbox, not an image)
- Feature grid, testimonial, two-card pricing table, `<details>` FAQ, closing CTA
- Light and dark theme from `prefers-color-scheme`, all colours in custom properties
- Skip link, focus rings, `aria-expanded` on the menu button, `prefers-reduced-motion` respected
- Works with JavaScript off; the only script is the mobile menu

| Desktop | Phone |
| --- | --- |
| ![Desktop](docs/desktop.png) | ![Mobile](docs/mobile.png) |

Full page, all sections: [`docs/full-page.png`](docs/full-page.png)

## Run it

There is nothing to install.

```bash
open index.html          # macOS
xdg-open index.html      # Linux
```

Or serve it, which is closer to how it would ship:

```bash
python3 -m http.server 8000
# then http://localhost:8000
```

## Files

```
index.html      the page
css/styles.css  all the styling, including the dark theme
js/main.js      mobile menu only
docs/           screenshots taken with headless Chrome at 1440x900 and 390x844
```

## Notes

- The screenshots in `docs/` were captured from the real page with `google-chrome --headless --screenshot`, so they match what the code renders.
- Ledger is a fictional product; the page exists as a portfolio piece. The copy, layout and code are all original.
- Tested in Chrome and Firefox at 390px, 768px, 1280px and 1440px wide.

## Licence

MIT. See [LICENSE](LICENSE).

---

Part of my portfolio: **[7ussein-hup.github.io](https://7ussein-hup.github.io)** · all projects and their code on [GitHub](https://github.com/7ussein-hup).
