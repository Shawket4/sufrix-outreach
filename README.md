# Sufrix Outreach Map

A React + TypeScript + Vite app for tracking Sufrix sales outreach across Cairo and Giza specialty cafés.

## What it does

- **Interactive Leaflet map** with OpenStreetMap tiles (no API key, no Google)
- **~85 specialty cafés** mapped across 11 districts in Cairo + Giza
- **Chain awareness** — chains like Cake Cafe, Seven Fortunes, 30 North are first-class. Group by chain or by district
- **Outreach pipeline** — New → Contacted → Demo → Won/Lost with color-coded pins
- **Per-café notes** — phone numbers, owner names, demo dates, objections
- **Custom tiering** — override the suggested outreach priority per café
- **Mass-chain filter** — hide Cilantro / Starbucks / Costa with one toggle
- **CSV + JSON export** — back up or move data to a sheet
- **localStorage persistence** — your work survives reloads

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

The build output is in `dist/` — deploy as static HTML (Nginx, Vercel, GitHub Pages, anywhere).

## Adding or fixing data

All café and chain data lives in two TypeScript files. Edit them and the app picks up the changes on next reload.

### Add a café

Open `src/data/cafes.ts` and add an entry to the `CAFES` array. Required fields:

```typescript
{
  id: 'unique-slug',            // unique, e.g. 'new-cafe-zamalek'
  name: 'Café Name',
  governorate: 'Cairo',         // or 'Giza'
  district: 'Zamalek',          // see Districts list below
  address: 'Full street address',
  lat: 30.0628,                 // decimal degrees
  lng: 31.2206,
  type: 'specialty',            // see Types below

  // Optional
  nameAr: 'الاسم بالعربي',
  chainId: 'cake-cafe',         // ref to a chain in chains.ts
  isHq: true,                   // true for the chain's flagship/HQ
  instagram: 'handle',          // no @
  phone: '+20 ...',
  website: 'example.com',
  tier: 1,                      // 1 = top priority, 2 = mid, 3 = low
  notes: 'Editorial notes',
}
```

**Districts:** `Zamalek` · `Downtown` · `Maadi` · `Heliopolis` · `Nasr City` · `New Cairo` · `Madinaty` · `Mohandessin` · `Dokki` · `Sheikh Zayed` · `6 October` · `Giza Other`

**Types:** `specialty` (pure specialty coffee) · `roaster` (roaster + café) · `cafe-bistro` (café with light food) · `cafe-restaurant` (restaurant with coffee) · `dessert-cafe` (dessert-led)

### Add a chain

Open `src/data/chains.ts` and add an entry to `CHAINS`. The `id` you set there is what you reference from a café's `chainId`.

```typescript
{
  id: 'unique-chain-slug',
  name: 'Chain Name',
  totalBranches: 5,
  isTargetable: true,           // false for mass chains you wouldn't sell to
  description: '...',
  instagram: 'handle',
}
```

### Fix a pin's location

Open `src/data/cafes.ts`, find the café, and edit its `lat` / `lng`. The coordinates in the seed data are neighborhood-accurate but not GPS-accurate — verify the ones that matter to you.

To get exact coordinates: right-click the café on Google Maps → "What's here?" → it shows decimal lat/lng at the bottom of the screen.

## Data model

```
Cafe          → has location, contact, chain ref, business type, default tier
Chain         → metadata + total branch count
CafeUserState → status + notes + custom tier + contacted timestamp (persisted)
```

The two layers are independent: editing seed data never touches user state, and resetting user state never touches the dataset.

## Files

```
src/
├── main.tsx                  # entry
├── App.tsx                   # layout composition
├── index.css                 # tailwind + leaflet overrides
├── types.ts                  # all type definitions
├── data/
│   ├── chains.ts             # chain metadata
│   └── cafes.ts              # the dataset (~85 entries)
├── lib/
│   ├── icons.tsx             # leaflet marker factory
│   ├── storage.ts            # localStorage
│   ├── export.ts             # CSV / JSON
│   └── filters.ts            # filter + group logic
├── hooks/
│   └── useOutreach.ts        # main state hook
└── components/
    ├── Header.tsx
    ├── Sidebar.tsx
    ├── StatsBar.tsx
    ├── FilterBar.tsx
    ├── CafeRow.tsx
    ├── ChainGroup.tsx
    ├── DetailDrawer.tsx
    └── MapView.tsx
```

## Tech

- React 19 + TypeScript 5
- Vite 6 with SWC
- Tailwind 3
- Leaflet 1.9 (no react-leaflet — direct usage via refs)
- No router, no state library — useState + useReducer + localStorage

## Notes on the seed data

- Coordinates were placed using local geographic knowledge and Google-Maps lookups. They're in the right neighborhood but you'll want to verify the ones you actually visit.
- Instagram handles were taken from search results — verify before DMing, a wrong handle is a wasted touch.
- Chain branch counts are best-effort estimates from web articles, not company-published numbers. Same for the chains' `isTargetable` classification.
- Mass-chain entries (Cilantro, Starbucks, Costa, Second Cup, AttiBassi) are included for completeness but flagged so you can hide them.
