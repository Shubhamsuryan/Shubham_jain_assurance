# Launch Checklist — Replace Placeholders Before Go-Live

The site is built with **realistic sample content**. Nothing is presented as
genuine, but all of the below must be replaced/verified before launch.

## Content & data (`src/data/`)
- [x] `site.js` — phone, email, address added from the live site (jainassure.com)
- [ ] `site.js` — **confirm the WhatsApp number** (live site lists none; defaulted to the mobile)
- [ ] `content.js` → `awards` — replace sample awards with JainAssure's real ones
      (the live site has an "Awards & Achievements" page to source from)
- [ ] `site.js` → `googleReviewUrl` — paste real Google review link (QR auto-updates)
- [ ] `site.js` → `mapEmbedUrl` — paste Google Maps embed URL (Contact page map)
- [ ] `site.js` → `social.*` — real LinkedIn/Facebook/Instagram URLs
- [ ] `content.js` → `testimonials` — replace with **real, consented** reviews
- [ ] `content.js` → `clients` — replace with real, **permitted** client names/logos
- [ ] `content.js` → `successStories` — replace with approved case studies
- [ ] `content.js` → `milestones` — confirm the legacy/founder wording with Puneet Ji
- [ ] `services.js` — have an advisor review all three segments' copy & coverage

## Enquiry form (`src/components/EnquiryForm.jsx`)
- [ ] Set `FORM_ENDPOINT` (e.g. a Formspree URL) so enquiries are captured,
      or confirm the mailto fallback is acceptable
- [ ] Test a real submission end-to-end

## Branding
- [x] Placeholder branded favicon added (`public/favicon.svg`, navy + gold "JA")
- [ ] Replace it with the final JainAssure logo when ready
- [ ] Confirm brand colours in `src/index.css` match the logo
- [ ] Add real office/team/founder photos where `.media-box` placeholders are
      (Home "why choose us", About story)

## SEO / meta
- [x] `index.html` title & description set
- [x] Open Graph / Twitter tags added
- [ ] Confirm wording of title/description/OG with the client
- [ ] Add a 1200×630 `public/og-image.png` and uncomment the `og:image` tag
- [ ] Add `sitemap.xml` + `robots.txt` when the domain is live

## Hosting note (important)
This is a **client-side React Router** app, so all paths must fall back to
`index.html` (otherwise `/services/nri` 404s on refresh). Already configured:
- [x] **Netlify:** `public/_redirects`
- [x] **Vercel:** `vercel.json`
- [ ] **Apache/Nginx (if used instead):** add a fallback to `index.html`

## Off-site (see other docs)
- [ ] Google Business Profile created, verified, photos added
- [ ] Review workflow + response process in use
- [ ] LinkedIn page live
- [ ] Meta (Facebook + Instagram) live
- [ ] Verification status documented
