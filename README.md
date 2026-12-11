# Saniya Steel and Industries

A responsive, static website for Saniya Steel and Industries. It uses HTML, CSS and vanilla JavaScript; no build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. For example, from this folder run:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add original company photographs

Copy original, approved company photographs into `public/images/` using these filenames:

- `workshop.jpg` — About section
- `fabrication-work.jpg` — Gallery
- `steel-door-1.jpg` — Gallery
- `machinery.jpg` — Gallery
- `steel-door-2.jpg` — Gallery
- `factory-interior.jpg` — Gallery

The site displays designed fallback tiles if a gallery photo is not present. Gallery lightbox controls become active when their corresponding image loads. The hero uses an illustrative, remotely hosted workshop photograph; replace the image URL in `.hero-photo` in `css/style.css` with an approved company image if desired. The About photograph is a local company-image slot.

## Business details and service listings

Update the phone number, WhatsApp URL, address, landmark, directions URL, SEO text and LocalBusiness JSON-LD in `index.html` together if contact details change. The contact links and structured data currently use only the supplied business details.

Metal fabrication and engineering works are presented as the supplied business categories. Steel doors, roofing sheets and custom steel work are explicitly marked as draft offerings to confirm before publishing; do not present them as confirmed without verification.

## Deploy

This is a static site: publish `index.html`, `css/`, `js/` and `public/` to a static host such as GitHub Pages, Netlify, Cloudflare Pages or any web server. Configure the deployed site to serve `index.html` at the site root. Replace the illustrative hero image and add approved company photos before launch. The Google Fonts and hero image require an internet connection; the layout remains usable if those remote assets fail.
