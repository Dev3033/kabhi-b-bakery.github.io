# Kabhi B Bakery, Patan — Website

A responsive four-page website built for a real local business as a Web Development
final project.

## Pages
- `index.html` — Home
- `about.html` — About the business
- `products.html` — Full menu with category filter and search
- `contact.html` — Enquiry form, hours, map

## Tech
HTML5 · CSS3 (custom properties, Grid, Flexbox) · Vanilla JavaScript (ES6) ·
Google Fonts (Fraunces, Inter) · Google Maps embed · GitHub Pages hosting

## Run locally
Open `index.html` in a browser, or run:
    python3 -m http.server 8000

## Notes
- The owner's logo is expected at `assets/kabhi-logo.webp`. If it is missing, the site
  automatically falls back to text branding — no logo has been invented.
- Menu prices are rounded to the nearest rupee for readability.
- The enquiry form validates on the client and produces a call-ready summary.
  Swap in a Formspree endpoint to receive submissions by email.
