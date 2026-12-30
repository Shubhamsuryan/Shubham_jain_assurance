# Launch checklist

Sample testimonials, client names, case studies and awards have been removed
from the site. Anything left empty in `src/data/site.js` is hidden until filled in.

## Confirm with the client
- [ ] Founding year and story. The site says **since 1984**; the previous site said "15+ years"
- [ ] Company history wording (`content.js` → `milestones`, About page)
- [ ] Office hours, Monday to Saturday 9:30 am to 6:30 pm IST (`site.js` → `hours` and `hoursLabel`).
      The cover finder and the NRI time table are calculated from these
- [ ] The mobile number is WhatsApp-enabled
- [ ] Award titles and years (`content.js` → `awards`). They come from the photo file names on the previous site
- [ ] What the QRO certificate covers, or remove the mark from the footer
- [ ] An advisor has reviewed `covers.js` and `services.js`
- [ ] Rights to the photos in `public/images/covers`, which came from the previous site

Left out because they need evidence: "98% claims approval", "95% of claims settled
within 48 hours", "24/7 support with a 1 minute response", "10,000+ policies".

## Fill in
- [ ] `site.js` → `googleReviewUrl` (shows the review section and QR code)
- [ ] `site.js` → `social.*` (shows the links in the footer)
- [ ] `EnquiryForm.jsx` → `FORM_ENDPOINT`, e.g. a Formspree URL. Until then the form opens
      WhatsApp or email with the details filled in, and nothing is stored
- [ ] A better source photo for life insurance (that page uses an icon)

## Hosting
`npm run build` writes a finished HTML file for every page (`scripts/prerender.js`), so no
fallback to `index.html` is needed. Unknown addresses get `404.html`, and old WordPress
URLs redirect to the new pages.
- [x] Vercel: `vercel.json`
- [x] Netlify: `public/_redirects`
- [ ] Apache/Nginx, if used: serve `/about` from `about.html`, use `404.html`, and add the same redirects
- [x] `robots.txt` and `sitemap.xml` (if the domain isn't jainassure.com, change it in
      `scripts/prerender.js`, `index.html` and `robots.txt`)

## Off-site (see the other docs)
- [ ] Google Business Profile created, verified, photos added
- [ ] Review workflow and response process in use
- [ ] LinkedIn, Facebook and Instagram pages live
