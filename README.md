# Ferew & Samrawit — Wedding

One-page wedding invitation built with React 19, TypeScript, Vite and Tailwind CSS v4.
`npm run build` produces static files in `dist/` that any web host can serve.

## Getting started

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run lint
```

## Sections (one long page; each route scrolls to its section)

| Route            | Contents                                                 |
| ---------------- | -------------------------------------------------------- |
| `/`              | Names, date and RSVP over the couple's photo             |
| `/invitation`    | Invitation card, schedule, prayer                        |
| `/calendar`      | Month calendar, add-to-calendar, countdown               |
| `/story`         | Timeline                                                 |
| `/about`         | Groom and bride                                          |
| `/gallery`       | 24 photos with enlarge view, photo strip, film           |
| `/guest-gallery` | Guests preview their photos (not uploaded anywhere yet)  |
| `/rsvp`          | RSVP form (not sent anywhere yet, see Before going live) |
| `/gifts`         | Gift cards (buttons not linked yet)                      |
| `/location`      | Map and directions                                       |
| `/wishes`        | Blessings, with a pop-up showing all of them             |

## Project structure

```
src/
├── main.tsx · App.tsx            # entry, providers
├── index.css                     # Tailwind + theme tokens + animations
├── config/wedding.ts             # ★ names, date, venue, contact — edit this first
├── i18n/translations.ts          # English / Amharic strings
├── routes/                       # menu items + routes (every path scrolls to its section)
├── context/ · hooks/ · lib/      # preferences, reusable hooks, helpers
├── assets/images/                # photos (+ index.ts to swap them)
├── components/
│   ├── layout/                   # Navbar, Footer, MainLayout, Page, ErrorBoundary…
│   ├── invitation/               # opening invitation: envelope, 3D satin ribbon (ribbon/)
│   └── ui/                       # Section, SectionHeading, Overlay, Reveal, buttons…
└── pages/<Name>/
    ├── <Name>Section.tsx         # the section shown on the home page
    ├── data.ts                   # that page's content (where it has any)
    └── components/               # pieces used only by that page
```

Rules of thumb: the site is one long page (`pages/Home/HomePage.tsx`); a
section file only composes pieces; content lives in `data.ts` or `config/`; anything used by two sections moves to `components/ui`.

## Customising

- **Couple, date, venue, contact, music:** `src/config/wedding.ts`
- **Opening video:** replace `src/assets/video/intro.mp4` (portrait 9:16); set it to `null` in
  `src/assets/video/index.ts` for no video
- **Photos:** `src/assets/images/photos/`, with a 480 px copy of each in `small/`; listed in
  `src/assets/images/index.ts`
- **Story / hero / quote text (EN + አማርኛ):** `src/i18n/translations.ts`
- **Bios, gifts, wishes, films:** the `data.ts` in each page folder
- **RSVP backend:** replace the body of `submitRsvp` in `src/lib/rsvp.ts`
- **Colours / fonts:** CSS variables at the top of `src/index.css`

## Before going live

1. **RSVP:** connect `submitRsvp` in `src/lib/rsvp.ts`; replies are not saved until then.
2. **Music:** `musicUrl` in `src/config/wedding.ts` is a sample track from another website.
3. **Link preview:** put your domain in front of `/og-image.jpg` in `index.html`.

## Deploying

Upload the contents of `dist/` to the root of a domain or subdomain. Rules that send links such
as `/rsvp` to the site, and long caching for assets, are included for Netlify and Cloudflare Pages
(`public/_redirects`, `public/_headers`), Vercel (`vercel.json`) and Apache / cPanel
(`public/.htaccess`).
