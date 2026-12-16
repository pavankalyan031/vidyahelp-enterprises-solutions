# VidyaHelp Enterprises Solutions — Website (React)

**Tagline:** Empowering Education. Enabling Businesses.

Premium corporate website built with **React + TypeScript + Vite + Tailwind CSS + React Router** (no Next.js).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview production build
npm run typecheck
```

## Fonts
Complete site typography — **Gambetta** (display headings) + **Sentient** (body), loaded from Fontshare in `index.html`. Inter is loaded only as a form-control fallback.

## Brand system
- Navy `#102A43` · Royal `#2563EB` · Cyan `#06B6D4` · Mist `#F4F7FB` · Slate `#243B53`
- Configured in `tailwind.config.js` + `src/index.css`.

## Pages
Home · About · Education & Academy · Digital & IT Solutions · BPO & BPS · Digital Service Centre (major division with 6-step workflow + secure-upload request form) · Professional Services · Industries · Portfolio (filterable, clearly-labelled demo concepts) · Careers · Partner With Us · Contact · Privacy · Terms · Refund Policy.

## Configuration (copy `.env.example` → `.env.local`)
| Variable | Purpose |
|---|---|
| `VITE_WHATSAPP_NUMBER` | WhatsApp float/button number (country code, digits only) |
| `VITE_CONTACT_EMAIL` / `VITE_CONTACT_PHONE` | Header/footer/contact links |
| `VITE_FORMS_ENDPOINT` | POST endpoint for forms (Formspree / your API). **Empty = demo mode** (simulated success, clearly labelled in UI) |
| `VITE_SITE_URL` | Real domain for sitemap/OG |

Edit `src/data/site.ts` for address, hours and social links. Never commit secrets; no keys exist in frontend code.

## Forms & uploads
Validated enquiry/quote/contact forms with loading + success/error states. Digital Service Centre uploads validate type (PDF/JPG/PNG/DOC/DOCX), size (≤10 MB, ≤5 files) and require consent. **Production:** POST files to your backend → private storage (S3/Supabase private bucket, signed URLs, restricted access) → delete after fulfilment per Privacy Policy. This SPA intentionally has no fake payments or fake backend claims.

## SEO
Per-route title/meta/OG via `Seo` component, semantic HTML, `public/robots.txt`, `public/sitemap.xml` (update domain), descriptive alt/aria labels, lazy reveal animations with reduced-motion support.

## Future customer portal (architecture-ready, not built in v1)
`src/data/` is the single source of truth for services so a future API + dashboards (Customer / Student / Business / Admin) can plug in: auth (Supabase/Auth0), Postgres, private storage, request tracking. See spec §14 in the project brief.

## Deploy
Vercel / Netlify / any static host: build command `npm run build`, output `dist`. SPA fallback to `index.html` is handled by most hosts (Vercel auto-detects Vite).

> **Note (Windows):** Vite 4 + `@rollup/wasm-node` are pinned because this machine's Application Control policy blocks Rollup 4's native `.node` binary. On normal machines it builds identically; you may upgrade Vite freely.
