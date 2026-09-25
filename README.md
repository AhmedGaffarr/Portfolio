# Ahmed Hassan — Portfolio

Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

- `/` redirects to `/en` or `/ar` (saved choice → browser language → English)
- `/en`, `/ar` — home (sections are built one by one)
- `/en/styleguide` — the live design system

## Languages & themes

- UI text lives in `src/i18n/dictionaries/en.ts` and `ar.ts` (TypeScript makes sure both have the same keys)
- Arabic pages render right-to-left with IBM Plex Sans Arabic
- Dark is the default; light mode is saved in the browser. Both palettes are in `globals.css`

## Structure

```
src/
  app/
    globals.css        ← design tokens (colors, type, radius, motion, dark/light)
    [lang]/layout.tsx  ← fonts, metadata, <html lang dir>, navbar
    [lang]/page.tsx    ← home
    [lang]/styleguide/ ← design system preview
    icon.svg, favicon.ico, apple-icon.png
  components/
    layout/            ← Navbar, ThemeToggle, LanguageSwitch
    sections/          ← page sections
    ui/                ← Logo, LineMotif, SectionHeading, Button, Tag, Reveal
  i18n/                ← locales + EN/AR dictionaries
  lib/sections.ts      ← section order (drives the navbar)
  proxy.ts             ← redirects / to /en or /ar
  data/profile.ts      ← ALL content (edit text here)
  fonts/               ← self-hosted Manrope + Inter (variable)
public/brand/          ← logo files
```

## Design tokens (Tailwind classes)

| Token | Hex | Class examples |
|---|---|---|
| ink / ink-2 / ink-3 | #0B0D10 / #11151B / #171C23 | `bg-ink`, `bg-ink-2` |
| line / line-strong | #252B34 / #343C48 | `border-line` |
| bone | #F2F0EA | `text-bone` |
| mist / fog | #969DA8 / #5F6672 | `text-mist` |
| signal | #4C6FFF | `bg-signal`, `text-signal` |
| navy | #173B72 | `bg-navy` |

Type: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`, `eyebrow` ·
Layout: `container-page`, `section-y` · Fonts: `font-display` (Manrope), `font-sans` (Inter)

## Rules

- ~85% charcoal / off-white / grey, ~15% blue
- Corners 4–10px — never bubbly
- Motion: lines draw, content rises 16px, images scale to 1.02 — nothing bounces
- Respects `prefers-reduced-motion`

## Contact form (one-time setup)

The form sends messages to your inbox through [Web3Forms](https://web3forms.com) (free, no account).

1. Go to https://web3forms.com, enter `ahmed.gaffarabuzaid@gmail.com`, and copy the access key from the email you receive.
2. Create a file called `.env.local` in the project folder containing:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-key-here
   ```
3. Restart `npm run dev`. When deploying (e.g. Vercel), add the same variable in the project's Environment Variables.

Without a key the form shows a friendly error pointing visitors to email / WhatsApp.
