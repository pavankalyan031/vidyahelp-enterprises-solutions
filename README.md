# VidyaHelp Enterprises Solutions

**Empowering Education. Enabling Businesses.**

VidyaHelp Enterprises Solutions is a responsive, multi-page company website for presenting education, technology, business-support and digital service-centre offerings. Visitors can explore services and education-related listings, contact the team, request a quote and prepare a digital service order.

This repository contains a static React website. The Digital Service Centre prepares an order summary in the browser and hands it to the service team through WhatsApp. There is no backend, account system, file upload service, order database or payment gateway, so this setup does not require Firebase Functions or Cashfree.

## What the site offers

- **Company information:** home, about, industries served, portfolio, careers, partnerships and contact pages.
- **Service divisions:** Education & Academy, Digital & IT Solutions, BPO & BPS, Digital Service Centres and Professional Services.
- **Student information pages:** college listings and detail pages, study-abroad destinations, education-loan providers, and student hostel listings with details.
- **Digital Service Centre:** service catalogue, six-step service workflow, request form and online order configurator.
- **Enquiries:** shared quote modal and enquiry form with required-field validation, progress/success/error states, and optional document attachment.
- **Contact shortcuts:** phone and WhatsApp links, including floating action buttons.
- **Responsive navigation:** desktop dropdown menus and a mobile navigation menu.
- **Presentation and accessibility details:** semantic page sections, descriptive labels, keyboard dismissal of the quote modal, visible focus styles, reduced-motion support and lazy scroll-reveal effects.
- **SEO basics:** route-specific document title and description, Open Graph tags, robots file and a sitemap.
- **Legal information:** privacy policy, terms and refund/cancellation pages.

Portfolio entries are explicitly presented as **demo concepts**, not as claims of completed client projects. Education, fee, hostel and provider information is static website content; verify it with the relevant institution/provider before relying on it.

## Technology

| Area | Technology |
|---|---|
| UI | React 18, React DOM |
| Language | TypeScript (strict mode) |
| Development server and bundler | Vite 4 with the React plugin |
| Navigation | React Router 6 using browser-history routes |
| Styling | Tailwind CSS 3, PostCSS and Autoprefixer, plus project CSS |
| Icons | Lucide React |
| Fonts | Gambetta and Sentient from Fontshare; Inter from Google Fonts |
| Order preparation | Browser-only React flow with WhatsApp handoff; files stay on the customer's device until they choose to attach them in WhatsApp |
| Hosting configuration | Static Vite build with SPA route fallback |

There is no separate component framework such as MUI: the shared layout, buttons, cards, forms and page sections are built from React components and Tailwind utility classes.

## Requirements

- Node.js and npm (Node.js 18 or newer is recommended).
- Git, if you are cloning the repository.

Check your installed versions:

```bash
node --version
npm --version
```

## Install and run locally

From the project root (the directory containing `package.json`):

```bash
npm install
npm run dev
```

Vite prints a local URL, normally `http://localhost:5173`. Open it in your browser. The development server supports hot reload while you edit files.

If you have the committed lockfile and want a clean, reproducible dependency install instead, use:

```bash
npm ci
```

Use either `npm install` or `npm ci`; you do not need to run both. `node_modules` is generated locally and is not committed.

### Windows PowerShell: configure local settings

The project includes `.env.example`. Copy it to the ignored local file `.env.local`:

```powershell
Copy-Item .env.example .env.local
```

Edit `.env.local` with the values for your local environment. Restart the Vite development server after changing environment variables. Do not commit `.env.local` or put private API credentials in any `VITE_*` variable: Vite embeds client-exposed variables in browser code.

| Variable | Used by the app | Purpose |
|---|---:|---|
| `VITE_WHATSAPP_NUMBER` | Yes | WhatsApp destination; digits only are extracted when building the `wa.me` link. Include country code. |
| `VITE_CONTACT_EMAIL` | Yes | Email displayed in the contact/footer areas and used for `mailto:` links. |
| `VITE_CONTACT_PHONE` | Yes | Phone displayed in the contact/footer areas and used for `tel:` links. |
| `VITE_FORMS_ENDPOINT` | Optional | External URL for general quote/enquiry forms. Leave empty to use the frontend's demo behavior. Digital Service Centre requests go through WhatsApp instead. |
| `VITE_SITE_URL` | Not currently read by app code | Present in the example and type declaration as a future/site configuration value. The current `robots.txt` and `sitemap.xml` still contain a placeholder domain and must be updated manually before launch. |

Fallback contact details are defined in `src/data/site.ts`. Social links are also configured there; current `#` values are placeholders.

All `VITE_*` values are public in the built website. Never put passwords or private credentials in them.

## Build, type-check and preview

Run these commands from the project root:

```bash
npm run typecheck
npm run build
npm run preview
```

- `npm run typecheck` runs the TypeScript project check without producing an application bundle.
- `npm run build` first runs TypeScript's build-mode check, then creates the optimized static site in `dist/`.
- `npm run preview` serves the already-built `dist/` output locally (normally at `http://localhost:4173`). Run a build first.

The `package.json` does not define test, lint or backend scripts. The order builder runs entirely in the browser and hands off to WhatsApp.

## How the application works

1. `index.html` provides the browser document, metadata, font links and the `#root` mount element.
2. `src/main.tsx` loads the CSS and mounts the React application inside `BrowserRouter` and `React.StrictMode`.
3. `src/App.tsx` creates the shared quote context, header, footer, floating contact actions and the route table. It also scrolls the page to the top when the route changes.
4. React Router selects the page component for the current URL. The division pages are generated from the shared division data; education detail pages look up static records by URL slug.
5. Components render the page content, controls and interaction state. Tailwind and `src/index.css` provide visual styles; Vite serves the app in development and bundles it for production.
6. Content is currently loaded from TypeScript files in `src/data/`, not from a database or a live CMS.

### Routes

| URL | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/education` | Education & Academy |
| `/digital-it` | Digital & IT Solutions |
| `/bpo-bps` | BPO & BPS Services |
| `/digital-service-centre` | Digital Service Centre |
| `/digital-service-centre/services` | Digital service order |
| `/professional-services` | Professional Services |
| `/medical-tourism` | International patient coordination and consultation request for treatment in India |
| `/industries` | Industries |
| `/portfolio` | Portfolio |
| `/careers` | Careers |
| `/partner` | Partner with us |
| `/contact` | Contact |
| `/education/colleges` and `/education/colleges/:slug` | College listing and detail |
| `/education/study-abroad` and `/education/study-abroad/:slug` | Destination listing and detail |
| `/education/education-loans` and `/education/education-loans/:slug` | Loan provider listing and detail |
| `/education/hostels` and `/education/hostels/:slug` | Hostel listing and detail |
| `/privacy-policy`, `/terms`, `/refund-policy` | Legal pages |

Unknown routes redirect to `/`. The Vercel rewrite in `vercel.json` sends incoming paths to the SPA entry point so browser-history URLs can load directly in production.

### Forms and order requests

`src/components/Quote.tsx` contains the quote modal, shared `EnquiryForm` and browser-side validation. When `VITE_FORMS_ENDPOINT` is set, the form sends a `multipart/form-data` `POST` request directly from the browser. The regular enquiry fields include `name`, `email`, `phone`, `company`, `category`, `subject` and `message`; selected documents are sent as repeated `documents` fields.

The medical-tourism page (`src/pages/MedicalTourism.tsx`) is a global international-patient service page with an optional country-of-residence field and multi-select preferred contact languages. It submits `name`, `email`, `phone`, `country`, repeated `languages`, `treatment`, `message`, `category` and `subject` as multipart form data to the same endpoint. Without an endpoint, it shows a preview-mode message and does not deliver the request. Its sample hospital names, treatment figures and coordination fee are illustrative; the page makes no hospital partnership or treatment-outcome claims.

When no endpoint is configured, the general enquiry form simulates a short delay and shows a **demo-mode success** message; it does not deliver the enquiry anywhere. The Digital Service Centre order builder calculates an indicative total in the browser and opens a WhatsApp message containing the selected service and order details. The customer must attach their files in WhatsApp and press Send. Files are not uploaded to or stored by this website.

To receive general enquiries, configure `VITE_FORMS_ENDPOINT` with a compatible form provider or an API you operate. That service must accept browser-origin requests (CORS), parse multipart form data, validate all inputs and files on the server, and return a successful HTTP status only after it has handled the submission. Client-side checks are for user experience and are not a security boundary.

There is no backend deployment or payment-gateway setup for the order builder. Requests are only received when the customer sends the prefilled WhatsApp message. The team confirms the final price and arranges payment directly; there is no automatic order tracking, browser notification, file transfer, or online payment.

## Project structure

```text
.
├── index.html                 # Browser entry document, metadata and font links
├── package.json               # Dependencies and npm scripts
├── vite.config.ts             # Vite + React plugin configuration
├── tsconfig.json              # TypeScript compiler settings
├── tailwind.config.js         # Tailwind content paths and theme tokens
├── postcss.config.js          # Tailwind and Autoprefixer
├── vercel.json                # SPA route rewrite for Vercel
├── public/                    # Static logo, favicon, sitemap, robots, lender logos
└── src/
    ├── main.tsx               # React bootstrap and BrowserRouter
    ├── App.tsx                # Shared shell and route declarations
    ├── index.css              # Tailwind layers, design tokens and global styles
    ├── components/            # Header, footer, quote form, page UI and imagery
    ├── data/                  # Static site, division and education content
    └── pages/                 # Route-level page components
```

### Useful files to explain in an interview

- `src/App.tsx`: where routes and the shared site shell are assembled.
- `src/components/Header.tsx`: responsive navigation and quote-modal entry point.
- `src/components/Footer.tsx`: footer, phone/WhatsApp shortcuts and final call to action.
- `src/components/Quote.tsx`: shared React context, quote dialog, validation, upload UI and endpoint submission.
- `src/components/CustomerOrderFlow.tsx`: local file selection, print options, estimate review and WhatsApp handoff.
- `src/components/ui.tsx`: reusable SEO, reveal, hero, checklist, section-heading and FAQ components.
- `src/data/content.ts`: service divisions, service categories, industries, portfolio demo concepts and FAQs.
- `src/data/education-navigation.ts`: student navigation items.
- `src/data/education-services.ts` and `src/data/colleges.ts`: static destination, lender, hostel and college content.
- `src/data/site.ts`: contact defaults, environment-backed settings, service categories and WhatsApp link helper.
- `src/pages/`: content and layout for each routed screen.
- `src/index.css` and `tailwind.config.js`: global visual rules, responsive utilities and shared color/type styles.
- `public/`: brand assets and static SEO resources.

## UI elements and design

Pages are composed from semantic HTML such as `header`, `nav`, `main`, `section`, `footer`, headings, lists, links and forms. React components create reusable pieces such as the mobile/desktop menus, dropdowns, cards, breadcrumbs, page heroes, FAQs, enquiry modal, checklists and calls to action. React state and effects control interactions; React Router's `Link`/`NavLink` handle internal navigation; Lucide React supplies icons.

Tailwind's theme extends the palette with navy, royal blue, cyan/accent, mist and slate colors. Shared CSS classes in `src/index.css` define buttons, cards, fields, labels and content containers. The site's display and body fonts are Gambetta and Sentient, with system/Inter fallbacks for controls. Fonts are requested from external font services, so they require an internet connection to load from those providers.

## Error checks and troubleshooting

### `npm install` fails

1. Confirm `node --version` and `npm --version` work in a new terminal.
2. Run the install from the repository root where `package.json` and `package-lock.json` are located.
3. Check network access, proxy settings and npm registry access if npm reports a network or registry error.
4. Read the first actual `npm ERR!` message; resolve the reported dependency or permission issue before retrying.
5. If you have the lockfile, try `npm ci` for a clean install. It replaces the generated `node_modules` directory, but does not delete your source files.

### Development page does not load

- Check the terminal running `npm run dev` for Vite errors and use the exact URL/port it prints.
- If the port is occupied, Vite normally offers another port; open that URL.
- After editing `.env.local`, stop and restart the dev server because Vite loads environment variables at startup.
- Check the browser developer console for runtime errors and the Network tab for failed assets or font requests.

### `npm run typecheck` or `npm run build` fails

- Fix the **first** TypeScript/compiler error shown; later errors can be follow-on errors.
- Confirm dependencies installed successfully and that the command is run from the project root.
- TypeScript uses strict checking. Check imports, route/page types, null/undefined lookups and syntax around the reported file and line.
- For a missing-package error, verify the dependency is present in `package.json`, then run `npm install`.
- For a CSS/Tailwind error, inspect the class/configuration and `postcss.config.js`; not every dynamically constructed Tailwind class can be detected at build time.
- Build output is written to `dist/`. A successful dev server does not by itself prove the production build passes.
- Vite may report that the main JavaScript chunk is over 500 kB. This is currently a non-fatal bundle-size warning, not a failed build; code splitting or lazy-loading routes would be a future optimization.

### Form behaves like it succeeded but nothing arrives

Check `VITE_FORMS_ENDPOINT` in `.env.local`. If it is empty, the general enquiry's success state is explicitly a local demo and does not send data. Digital Service Centre orders open WhatsApp; customers must attach their files and send the message themselves. There is no website order database or payment processing. With a general enquiry endpoint configured, inspect the browser Network tab, the endpoint's response status, server logs and CORS configuration.

### Route works from navigation but not when refreshed on hosting

The site uses `BrowserRouter`; the host needs an SPA fallback/rewrite to `index.html`. Vercel is configured in `vercel.json`. Configure an equivalent fallback for other static hosts.

## Deployment

Build the static site:

```bash
npm run build
```

Deploy the contents of `dist/` to a static host. Use `npm run build` as the build command and `dist` as the output directory, and configure an SPA fallback to `index.html`. The site can be deployed on Vercel, but Vercel's Hobby plan is restricted to personal/non-commercial use; check the current terms for a business website. A static host whose free plan permits commercial use, such as Cloudflare Pages subject to its current terms and limits, is another option. This project has no backend deployment.

Before a real launch:

1. Replace the placeholder domain in `public/robots.txt` and `public/sitemap.xml`.
2. Review contact details, social links and all static education/service information.
3. If general enquiry delivery is required, connect and test a real form endpoint; otherwise those enquiries are demo-only.
4. Test the order-to-WhatsApp handoff on desktop and mobile, including the instruction to attach files manually.
5. Verify production routes, metadata, browser console and a fresh production build.

## Interview-ready explanation

> “VidyaHelp Enterprises Solutions is a responsive multi-page business website built with React, TypeScript, Vite, Tailwind CSS and React Router. The Digital Service Centre prepares print and service requests locally in the browser and hands them to our team through WhatsApp; customers attach files manually and arrange payment directly. There is no account, upload backend, payment gateway or order database in the no-cost version. I validate it with `npm run typecheck` and `npm run build`, then deploy the static `dist/` output to a host whose plan permits the intended use.”

### Short answers to likely follow-up questions

- **Why React Router?** It provides client-side navigation and dynamic detail routes without a full page reload.
- **Where does the content come from?** It is currently maintained as typed static data under `src/data/`; there is no CMS/database integration.
- **How do forms work?** The frontend validates inputs and can `POST` multipart form data to a configured external endpoint. The receiving API/provider is outside this repository.
- **How are files handled?** The website does not upload files. Customers choose whether to attach selected files in WhatsApp after the order details are prepared.
- **How do you make a release build?** `npm run build` type-checks and bundles the app into `dist/`; `npm run preview` can serve that build locally.
- **What is not included?** Site-based accounts, private uploads, live order tracking, push notifications, online payment processing, and automatic enquiry delivery unless `VITE_FORMS_ENDPOINT` is configured. There are no automated test or lint scripts in the current package scripts.
