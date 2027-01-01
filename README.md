# SMR — Portfolio

Live site: https://smrx.vercel.app/

Hi — I'm Shekh Mohibur Rahman, Founder & CEO of Piccoit. This repository
contains my personal portfolio, showcasing my products — Talk2Air, IT
Inventory, Clipmaker and Free Online Tools by Piccoit — plus Made Store 2.0,
a client project, selected earlier work and contact links.

## Architecture

Plain static site — hand-written HTML + CSS + vanilla JavaScript. No
framework, no build step, no node_modules. Vercel serves the repo root
directly (`buildCommand` is a no-op echo, `outputDirectory` is `.`).

- `index.html` — the whole site, with SEO meta, Open Graph and JSON-LD
- `styles.css` — all styling (bold dark grid: near-black, electric lime,
  hard 2px borders, Space Grotesk + IBM Plex Mono)
- `main.js` — mobile menu, scroll reveal, GitHub repo fetch, live preview
  modal, EmailJS contact form
- `thank-you.html` — shown after the contact form sends
- `assets/logo.webp` — favicon / site mark
- `smr-cv.pdf` — CV download (`/resume` redirects here)
- `sitemap.xml`, `sitemap-projects.xml`, `robots.txt` — SEO files

## Quick Links

- LinkedIn: https://www.linkedin.com/in/shekhmohiburrahman/
- GitHub: https://github.com/shekhmohibur
- X: https://x.com/mdmohibur_

## Local preview

No build needed — serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/

## Deployment

The site deploys to Vercel. Connect the repository to Vercel with no
framework preset; every push to `main` auto-deploys.

## SEO Notes

- The site includes meta tags (`description`, `canonical`, `robots`), Open
  Graph and Twitter meta, and JSON-LD person/website data.
- `sitemap.xml` and `robots.txt` are at the site root; verify the site in
  Google Search Console.

## Contact

Shekh Mohibur Rahman

- LinkedIn: https://www.linkedin.com/in/shekhmohiburrahman/
- GitHub: https://github.com/shekhmohibur
- X: https://x.com/mdmohibur_

## License

MIT
