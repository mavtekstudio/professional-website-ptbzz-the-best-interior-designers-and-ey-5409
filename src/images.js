// ─────────────────────────────────────────────────────────────────────────────
// images.js — the template's default INDIAN interior photos, COMMITTED into the
// repo (public/img). Every image was reviewed by eye to read as a genuinely
// Indian interior (jaali screens, teak/rosewood, brass, POP cove ceilings, pooja
// niches, Athangudi/Chettinad tile, Indian modular kitchens) AND premium.
//
// Served from the site's own GitHub Pages CDN — no external hotlink, so they
// always load fast and never break. A client later swaps these for their own
// project photos by dropping new files into public/img with the same names.
// ─────────────────────────────────────────────────────────────────────────────

// BASE_URL is Vite's `base` ('./' here) so paths resolve under the Pages sub-path.
const img = (name) => `${import.meta.env.BASE_URL || './'}img/${name}`

export const HERO = img('hero.jpg')     // warm teak double-height living room (Indian-luxe)
export const ABOUT = img('about.jpg')   // ochre lime-plaster vignette + Indian art wall

// Service story images — paired by index with siteData.services[]:
//   0 Residential   1 Modular Kitchen   2 Commercial   3 Turnkey   4 3D Design
export const SERVICE_IMGS = [
  img('svc-residential.jpg'), // Indian living room, POP cove ceiling
  img('svc-kitchen.jpg'),     // sleek Indian modular kitchen
  img('svc-commercial.jpg'),  // Indian commercial fit-out
  img('svc-turnkey.jpg'),     // jaali-panel entrance + open kitchen
  img('svc-3d.jpg'),          // richly styled teak room
]

// Portfolio project images — paired by index with siteData.projects[]. All Indian.
export const PROJECT_IMGS = [
  img('proj-1.jpg'), // Jaipur-palace heritage living
  img('proj-2.jpg'), // living with pooja niche + peacock mural
  img('proj-3.jpg'), // emerald modular kitchen
  img('proj-4.jpg'), // bedroom with teak wardrobe
  img('proj-5.jpg'), // contemporary teak-slat living
  img('proj-6.jpg'), // terracotta-brick lounge
]
