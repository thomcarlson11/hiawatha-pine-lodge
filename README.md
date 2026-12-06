# Hiawatha Pine Lodge

A marketing site for **Hiawatha Pine Lodge**, a family lakeside lodge on Round Lake in Michigan's Upper Peninsula. The lodge is being prepared as a short-term rental.

Live draft: [https://hiawathapinelodge.com/](https://hiawathapinelodge.com/) (still `noindex`; booking is not open yet).

Exact location is shared with confirmed guests only and is not published in this repository.

## Built with Grok Bot

The site was designed and built by **Thom Carlson**, a retired physician, working with his Grok Bot team: a primary assistant plus about a dozen specialist bots, including roles for operations (COO), finance, design, engineering, archiving, health, legal organization, education, hobbies, and family assistance.

Typical design and quality-check workflow:

1. Write down the facts to keep — copy, rates, photo crop, and layout constraints.
2. Start from the last approved version and change only what was requested.
3. Check the result against source photos at phone size and full size for clipped edges, stray marks, and misspellings.
4. A second bot (operations) reviews before anything is shown as final.

The same team also supports day-to-day lodge work, such as renovation punch lists, furnishings, pricing, and inquiry handling. This repository is the public marketing site, not those internal tools.

## Stack

- Static HTML, CSS, and a small `site.js` (mobile nav, reduced-motion-aware video, YouTube tour lightbox)
- Pages: home (`index.html`), summer, photos, and a thank-you page for inquiries
- Google Fonts: Oswald and Source Sans 3
- Inquiry forms use [Netlify Forms](https://docs.netlify.com/forms/setup/) (`data-netlify="true"`). They collect a guest's name, email, phone, and dates; they do not publish a contact number or email.
- Pages include `noindex, nofollow` until go-live. The primary call to action is **Booking opens soon**.
- Winter rates already shown on the home page: $800 weekday, $1,000 weekend, and $1,400 holiday, with a 3-night minimum, no pets, and a summer-only hot tub.

## Run it locally

From this directory:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/](http://localhost:8080/).

The inquiry forms will not actually submit unless the site is served by Netlify (or another host that implements the same form contract). Everything else works as static files.

## Sign and badge design

Opie, the COO bot, coordinated the lodge sign project from start to finish. Art designed the circular badge (summer and winter) and the 40×24 inch driveway sign; Kit specified the cedar post frame, solar caps, and installation guide; and Thom approved at each gate. A five-stage case study — concept, creation, procurement, installation instructions, and a placeholder for a photo of the installed sign — is in [design/hpl-sign/](design/hpl-sign/README.md).

The property-identification plaque that appears on the physical driveway sign is omitted from the public images in that folder.

## License

MIT License. Copyright (c) 2026 Thomas Carlson. See [LICENSE](LICENSE).
