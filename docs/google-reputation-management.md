# Google Presence & Reputation Management

## 1. Google Business Profile (GBP) setup

Create / claim at <https://business.google.com>.

**Core info (keep identical to the website & socials — see branding doc):**
- [ ] Business name: **JainAssure** (exactly — no keywords stuffed in)
- [ ] Primary category: **Insurance agency**
- [ ] Additional categories: *Insurance broker*, *Life insurance agency*, *Health insurance agency*
- [ ] Address (or service-area, if you don't serve walk-ins)
- [ ] Service areas (list the cities/regions you cover; add key NRI corridors if relevant)
- [ ] Phone, website (<https://JainAssure.com>), hours
- [ ] Services list — mirror the website: NRI Insurance, Health, Life/Term, Motor, Home, Travel, Group Health, Property, Liability, Marine
- [ ] Business description (750 chars) — lead with "since 1984" and NRI focus
- [ ] Attributes (e.g. "Online appointments", "Identifies as…")

**Photos (biggest driver of Maps visibility & clicks):**
- [ ] Logo + cover photo (brand colours)
- [ ] Office exterior & interior, team, founder/legacy photo
- [ ] Add a few new photos monthly — GBP rewards freshness

**Verification:** Google will ask to verify by video, phone, email, or postcard.
Complete this before the profile ranks in Maps.

## 2. Google review link + QR code

1. In GBP → **Ask for reviews** → copy the short review link
   (looks like `https://g.page/r/XXXX/review`).
2. Paste it into the website: `src/data/site.js` → `googleReviewUrl`.
   - The site then auto-generates the **QR code** (Contact, Clients & Home pages)
     and the "Write a review" button.
3. For print/standee/visiting cards, screenshot the on-site QR, or generate one
   from the same link.

## 3. Review collection workflow (repeatable)

Trigger a review request at the three natural "happy moments":

| Moment | Who sends | Channel | Template |
|---|---|---|---|
| Policy **issued** | Relationship manager | WhatsApp + email | See templates doc |
| Policy **renewed** | Servicing desk | WhatsApp | See templates doc |
| **Claim settled** | Claims handler | WhatsApp + email | See templates doc |

Rules of thumb:
- Ask within **24–48 hours** of the happy moment.
- Send the **direct review link** (not "search us on Google").
- Never offer incentives for reviews — it violates Google's policy.
- Keep a simple log (sheet): client, date asked, channel, review received (y/n).

## 4. Monitoring & response process

- [ ] Turn on GBP notifications (email + app) for new reviews.
- [ ] **Respond to every review within 48 hours.**
- **5★ / positive:** thank by name, mention the service, keep it warm & brief.
- **Negative / 1–3★:** respond calmly, publicly; apologise for the experience,
  never share client/policy details publicly, move specifics to phone/DM, show
  it's resolved. (See response snippets in the templates doc.)
- [ ] Monthly: review ratings trend, response rate, and photo freshness.

## 5. Maps visibility checklist (ongoing)
- [ ] NAP (Name, Address, Phone) **identical** everywhere online
- [ ] Post a GBP **update/offer** ~1–2× per month
- [ ] Keep collecting reviews steadily (velocity matters more than a one-off burst)
- [ ] Add Q&A entries (seed common questions yourself)
- [ ] Keep hours accurate (esp. holidays)
