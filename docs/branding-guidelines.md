# Branding & Messaging Guidelines

Keep these consistent across the **website, Google Business Profile, LinkedIn,
Facebook, Instagram, email signatures and print**.

## Name & NAP
- Name everywhere: **JainAssure** (one word, capital A).
- **NAP** (Name, Address, Phone) must be byte-for-byte identical on every
  platform — this is what powers Google Maps ranking.

## Positioning / messaging
- **One-liner:** "Trusted insurance advice for Retail, Corporate & NRI clients — since 1984."
- **Primary focus:** NRI Insurance Services — lead with it on the homepage, GBP
  services, and social bios.
- **Proof points:** since 1984 · three generations · independent (multi-insurer)
  advice · real claim-time support · remote/digital service.
- **Tone:** warm, honest, reassuring. Explain in plain language. No pushy selling.

## Visual identity
Current website palette (defined in `src/index.css`):

| Token | Value | Use |
|---|---|---|
| Navy | `#0a1a44` | Logo navy: headings, footer, dark sections |
| Sky | `#1db1f3` | Logo blue: hero and call band backgrounds, accents |
| Sky ink | `#00609f` | Links and icons on light backgrounds |
| Mist | `#eaf6fd` | Light section background |
| Marigold | `#ffb51f` | The main button on a screen, nothing else |
| Text | `#36425f` | Body text |

- **Logo:** `public/images/logo.png` (light backgrounds) and `logo-white.png`
  (dark), taken from the previous site. Use the same logo as the
  GBP/LinkedIn/Meta profile image.
- **Shape:** the logo's shield is the site's one recurring shape. It holds the
  cover finder and crops page photos (`src/components/Shield.jsx`).
- **Typography:** Anek Latin. Headings bold and slightly wide, body at normal width.
- **Photography:** real office/team/founder photos > stock. Reuse the same set
  across GBP and social for a consistent look.

## Social bio (reusable)
> JainAssure · Insurance since 1984 🛡️
> Retail · Corporate · NRI Insurance Services
> Honest, independent advice. Claims handled for you.
> 📍 {{city}} · 📞 {{phone}} · 🔗 JainAssure.com

## Email signature (reusable)
> **{{name}}** — JainAssure
> Insurance advisor · Serving families & businesses since 1984
> 📞 {{phone}} · ✉️ {{email}} · 🔗 JainAssure.com
> Retail · Corporate · NRI
