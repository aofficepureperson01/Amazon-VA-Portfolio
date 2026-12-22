# Kawsar Sordar — Amazon Virtual Assistant Portfolio

A responsive, single-page React + TypeScript + Vite portfolio built with the **Structured Brand Support** layout and styled strictly with the supplied Replicate Design Guide palette (`#f9f7f3`, `#f3f0e8`, `#ea2804`, `#202020`, `#000000`) and typography (`Bricolage Grotesque`, `Inter`, `JetBrains Mono`).

## Section Order

1. **Hero Section** — Real formal portrait, name & role title, value proposition, A-to-Z framework panel, 15-second intro video player, and orange motto ribbon
2. **Daily Brand Support** — 6-item ongoing Seller Central checklist (including daily Google Sheet updates)
3. **Amazon VA Services** — Keyword Research, Listing Creation & Optimization, Product Image Content Strategy, A+ Content Creation & Strategy, Daily Seller Central Support
4. **PURE PERSON Case Study** — Interactive 5-tab breakdown of the 20oz insulated tumbler listing (with Copy Terms and interactive 6-point checklist)
5. **Portfolio Showcase** — Filterable media gallery with lightbox viewer plus A+ Content and Amazon Storefront video players
6. **Work Process** — Working principles and 4-step workflow
7. **About Me** — Honest PURE PERSON ownership background, transferable experience, education, and languages
8. **Contact / Let's Work Together** — Full-bleed office background discovery-call footer with placeholders for booking link and future Upwork profile (no public email displayed for Upwork compliance)

## Folder Structure

```text
public/
  images/
    profile/          # kawsar-sordar-portrait.png (included)
    products/         # Main product & packaging photos
    lifestyle/        # Everyday carry lifestyle photography
    infographics/     # Feature, size, and how-to-use graphics
    aplus/            # A+ Content slides & video poster
    storefront/       # Storefront screenshots & video poster
  videos/
    hero/             # 15-second introduction video (.mp4)
    aplus/            # A+ Content showcase video (.mp4)
    storefront/       # Amazon Storefront showcase video (.mp4)
src/
  components/         # Navbar, MediaPlayer, LightboxModal
  sections/           # All 8 portfolio sections
  data/
    siteConfig.ts     # Editable booking link, Upwork URL, media paths
    portfolioContent.ts # Services, case study, gallery slots, background copy
  App.tsx
  index.css
  main.tsx
```

## How to Run Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## How to Edit Your Contact Details & Upwork Link

Open `src/data/siteConfig.ts` and update:

- `bookingUrl` — replace `null` with your Calendly / booking link when ready
- `upworkProfileUrl` — replace `null` with your real Upwork URL once your account is created
- `locationConfirmed` — set to `true` (`Yanbu, Saudi Arabia` confirmed)
- `heroVideoLoop` — set to `false` if you prefer the 15s intro video to play once instead of looping

## How to Add Your Real Photos & Videos

1. Drop your image or `.mp4` video into the matching folder under `public/images/` or `public/videos/`.
2. Update the path in `src/data/siteConfig.ts` (for videos/posters) or add `imageUrl: '/images/products/...'` on the matching item inside `PORTFOLIO_SLOTS` in `src/data/portfolioContent.ts`.
3. Never upload unredacted Seller Central screenshots showing customer names, emails, order IDs, or account IDs.

## ZIP Export & GitHub Sync (`kawsar-sordar-portfolio`)

- **ZIP backup:** Export the project source from your workspace whenever you want an offline backup archive.
- **GitHub sync:** Create a repository named `kawsar-sordar-portfolio` on GitHub, then connect it using AI Studio's GitHub panel when you authorize syncing. Keep `node_modules` and `dist` ignored (`.gitignore`).
