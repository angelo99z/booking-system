# LexBook — Legal Consulting Booking System

A professional, fully responsive appointment booking website for **LexBook**, a fictional legal consulting firm based in Amsterdam. Built with React 18, Vite, TypeScript, and Tailwind CSS.

---

## Features

| Feature | Details |
|---|---|
| **5 Pages** | Home, Services, Booking, About, Contact |
| **Language Switcher** | English / French (full i18n, no external library) |
| **Interactive Booking** | 4-step wizard: service → date → time slot → contact form |
| **Calendar Component** | Custom built — weekdays only, 2-day minimum advance notice |
| **Time Slot Picker** | Morning / afternoon slots, availability simulation |
| **Confirmation Screen** | Booking summary displayed after form submission |
| **GDPR Compliance** | Mandatory consent checkbox on all forms |
| **Responsive Design** | Mobile-first, tested from 320 px to 1440 px |
| **Dark Navy + Gold Theme** | Professional color scheme via Tailwind custom palette |

---

## Tech Stack

- **React 18** — UI library
- **Vite 5** — build tool & dev server
- **TypeScript 5** — type safety
- **Tailwind CSS 3** — utility-first styling
- **React Router v6** — client-side routing

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Sticky navbar with language switcher
│   ├── Footer.tsx          # Site footer with office info
│   ├── ServiceCard.tsx     # Reusable service display card
│   ├── Calendar.tsx        # Interactive date picker
│   └── TimeSlotPicker.tsx  # Morning/afternoon slot selector
├── context/
│   └── LanguageContext.tsx # i18n context + all EN/FR translations
├── data/
│   ├── services.ts         # Service definitions (4 services)
│   ├── team.ts             # Team member definitions (3 attorneys)
│   └── timeSlots.ts        # Time slot generation with availability
├── pages/
│   ├── Home.tsx            # Hero + services overview + trust badges
│   ├── Services.tsx        # Full services grid + how-it-works steps
│   ├── Booking.tsx         # 4-step booking wizard
│   ├── About.tsx           # Story + values + team section
│   └── Contact.tsx         # Contact form + office info + map
├── types/
│   └── index.ts            # Shared TypeScript interfaces
├── App.tsx                 # Router setup + LanguageProvider
├── main.tsx                # Entry point
└── index.css               # Tailwind base + custom component classes
```

---

## Customization Guide

### 1. Change the Firm Name

Search for `LexBook` across the project and replace with your firm's name. The main references are:

- `index.html` — `<title>` and meta description
- `src/components/Navbar.tsx` — logo text
- `src/components/Footer.tsx` — logo + tagline
- `src/context/LanguageContext.tsx` — all translation strings

### 2. Update Services & Pricing

Edit `src/data/services.ts` to modify services. Each service has:

```ts
{
  id: 'business-law',        // URL-safe identifier
  nameKey: 'service.businessLaw.name',   // translation key
  descriptionKey: 'service.businessLaw.desc',
  price: 150,                // hourly rate in euros
  duration: '60 min',
  icon: '🏢',               // emoji icon
}
```

Then add/update the corresponding translation strings in `src/context/LanguageContext.tsx` under both `en` and `fr` objects.

### 3. Update Team Members

Edit `src/data/team.ts` and the corresponding translation keys in `LanguageContext.tsx`:

```ts
{
  id: 'vandenberg',
  nameKey: 'team.vandenberg.name',
  roleKey: 'team.vandenberg.role',
  bioKey:  'team.vandenberg.bio',
  initials: 'TvB',           // shown in avatar placeholder
  color: 'bg-navy-700',      // Tailwind background color for avatar
}
```

To use real photos, replace the avatar `<div>` in `src/pages/About.tsx` with an `<img>` tag.

### 4. Change Office Address

Update address references in:

- `src/components/Footer.tsx`
- `src/pages/Contact.tsx`

### 5. Add Google Maps Embed

In `src/pages/Contact.tsx`, find the map placeholder section and replace with:

```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%"
  height="250"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
```

Get your embed URL from Google Maps → Share → Embed a map.

### 6. Add a New Language

1. Add the new locale to the `Language` type in `src/types/index.ts`:
   ```ts
   export type Language = 'en' | 'fr' | 'nl'
   ```

2. Add a full translations object in `src/context/LanguageContext.tsx`:
   ```ts
   nl: { /* all keys */ }
   ```

3. Add a new language button in `src/components/Navbar.tsx`.

### 7. Customize Colors

The color palette is defined in `tailwind.config.js`. Modify the `navy` and `gold` color scales to match your brand:

```js
colors: {
  navy: { /* your dark color scale */ },
  gold: { /* your accent color scale */ },
}
```

### 8. Connect a Backend

The booking and contact forms currently simulate submission with a `setTimeout`. To connect a real backend:

1. Replace the fake submit handler in `src/pages/Booking.tsx`:
   ```ts
   const response = await fetch('/api/bookings', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(form),
   })
   ```

2. Do the same in `src/pages/Contact.tsx` for the contact form.

### 9. Time Slot Availability

Edit `src/data/timeSlots.ts` to define real availability. Connect to your calendar API (e.g., Google Calendar, Calendly) to replace the pseudo-random availability logic.

---

## GDPR Compliance Notes

- All forms include a mandatory GDPR consent checkbox
- No analytics or tracking scripts are included by default
- Add your actual Privacy Policy URL where `href="#"` appears on the consent checkbox links
- Consider adding a cookie consent banner for production use

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload the `dist/` folder to Netlify
```

### Static Hosting

Run `npm run build` — the `dist/` directory contains the production-ready static files.

> **Note:** Since this uses React Router with client-side routing, configure your hosting to redirect all routes to `index.html`. For Netlify, add a `public/_redirects` file with `/* /index.html 200`.

---

## License

MIT — free to use for personal and commercial projects.
