// BAGVERSE catalog — extracted verbatim from the vanilla build.
// Image fields hold asset filenames under public/assets/; resolve them
// with asset() from ../lib/assets so the /bagverse/ base path is honoured.

export interface HotspotNote {
  k: string;
  p: string;
  x: number;
  y: number;
  side: 'l' | 'r';
}

export interface Product {
  id: string;
  col: string;
  name: string;
  tag: string;
  price: number;
  img: string;
  full: string;
  blend: string;
  alt: string;
  fullAlt: string;
  desc: string;
  specs: [string, string][];
  notes: HotspotNote[];
}

export interface Collection {
  id: string;
  no: string;
  nameA: string;
  nameB: string;
  full: string;
  tone: string;
  giant: string;
  hero: string;
  banner: string;
  bannerNat: [number, number];
  bagBox: [number, number, number, number];
  bannerAlt: string;
  heroAlt: string;
  floatImg: string;
  floatAlt: string;
  eyebrow: string;
  tag: string;
  slogan: string;
  desc: string;
  dot: string;
  products: string[];
}

export interface SoonCollection {
  full: string;
  tone: string;
  dot: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "tote", col: "crimson", name: "Muse Tote", tag: "The Icon", price: 52000000,
    img: "tote.webp", full: "float-crimson.webp", blend: "blend-tote.webp",
    alt: "Model holding a wine-red pebbled calfskin tote with a gold turn-lock clasp against flowing red silk", fullAlt: "The Muse Tote standing alone in full view: wine-red pebbled calfskin, rolled handles and a gold turn-lock clasp",
    desc: "An architectural tote in pebbled calfskin, with rolled top handles and a gold turn-lock clasp. Wide enough for a long day, structured enough for the evening.",
    specs: [["Leather", "Italian pebbled calfskin"], ["Stitch", "Hand saddle-stitch"], ["Atelier", "48 hours of handcraft"], ["Size", "32 × 26 × 14 cm"]],
    notes: [
    { k: "Turn-lock clasp", p: "24k gold-plated brass, polished by hand until it catches light like wine in crystal.", x: 0.513, y: 0.471, side: "r" },
    { k: "Serial number", p: "Blind-stamped on the leather tab inside the side gusset — one number in 300, never repeated.", x: 0.212, y: 0.421, side: "l" },
    { k: "The leather", p: "Full-grain Italian calfskin, pebbled and vegetable-tanned, chosen from the back — the tightest grain of the hide.", x: 0.516, y: 0.58, side: "r" },
    { k: "The stitching", p: "A single row of saddle stitching runs the top edge — two needles, one waxed thread, no machine.", x: 0.508, y: 0.414, side: "l" },
    ],
  },
  {
    id: "clutch", col: "crimson", name: "Muse Clutch", tag: "Evening", price: 36500000,
    img: "clutch.webp", full: "full-clutch.webp", blend: "blend-clutch.webp",
    alt: "A hand holding a wine-red satin clutch with a sculpted gold frame against red silk", fullAlt: "The Muse Clutch standing alone in full view: crimson silk satin under a sculptural gold frame, with its leather serial tag",
    desc: "A crimson silk-satin clutch under a sculpted gold frame cast in the shape of flying silk. Just room for lipstick, cards and a phone — just enough for the night.",
    specs: [["Leather", "Silk satin, lambskin lining"], ["Stitch", "Hand-finished edges"], ["Atelier", "48 hours of handcraft"], ["Size", "24 × 12 × 6 cm"]],
    notes: [
    { k: "Sculpted frame", p: "The gold frame is cast and polished by hand, its wave copied from a sheet of silk caught mid-flight.", x: 0.498, y: 0.369, side: "l" },
    { k: "Serial number", p: "Engraved on the leather tag that hangs from the frame — one number in 300, never repeated.", x: 0.694, y: 0.501, side: "r" },
    { k: "Silk satin", p: "Duchess silk satin in wine red; light slides across it with every turn of the wrist.", x: 0.498, y: 0.566, side: "l" },
    { k: "The stitching", p: "The base seam is closed by hand, stitch by stitch, so the satin never puckers.", x: 0.545, y: 0.732, side: "r" },
    ],
  },
  {
    id: "chain", col: "crimson", name: "Muse Chain", tag: "Limited", price: 44000000,
    img: "chain.webp", full: "chain.webp", blend: "blend-chain.webp",
    alt: "Model wearing a quilted wine-red leather bag with a gold chain strap over her shoulder, red silk gown and billowing fabric", fullAlt: "The Muse Chain worn on the shoulder: quilted wine-red lambskin, gold turn-lock and a leather-woven chain",
    desc: "Diamond-quilted lambskin with a gold chain woven through with leather — worn on the shoulder or across the body. The icon of the collection, in motion.",
    specs: [["Leather", "Quilted lambskin"], ["Stitch", "Hand-quilted diamonds"], ["Atelier", "48 hours of handcraft"], ["Size", "26 × 16 × 8 cm"]],
    notes: [
    { k: "Turn-lock clasp", p: "A small gold turn-lock at the centre of the flap — the Muse signature, sized to a fingertip.", x: 0.315, y: 0.585, side: "l" },
    { k: "Chain strap", p: "24k gold-plated chain woven with a strip of matching leather; worn on the shoulder or across the body.", x: 0.466, y: 0.398, side: "r" },
    { k: "The leather", p: "Feather-soft lambskin under the flap, quilted deep enough to hold its diamonds for decades.", x: 0.42, y: 0.63, side: "l" },
    { k: "The quilting", p: "Every diamond is stitched by hand along the flap — 214 stitches, counted twice.", x: 0.27, y: 0.54, side: "l" },
    ],
  },
  {
    id: "envy-tote", col: "emerald", name: "Envy Tote", tag: "The Icon", price: 54000000,
    img: "envy-tote.webp", full: "float-emerald.webp", blend: "blend-envy-tote.webp",
    alt: "Hands holding an emerald pebbled calfskin tote with a gold turn-lock clasp over green silk", fullAlt: "The Envy Tote standing alone in full view: emerald pebbled calfskin, rolled handles and a gold turn-lock clasp",
    desc: "An architectural tote in emerald pebbled calfskin, with a gold turn-lock clasp and metal-bound corners. Deep as a lake at dusk — the longer you look, the harder it is to look away.",
    specs: [["Leather", "Italian pebbled calfskin"], ["Stitch", "Hand saddle-stitch"], ["Atelier", "48 hours of handcraft"], ["Size", "32 × 26 × 14 cm"]],
    notes: [
    { k: "Turn-lock clasp", p: "24k gold-plated brass against deep green leather — the contrast that signs every Envy piece.", x: 0.523, y: 0.414, side: "r" },
    { k: "Serial number", p: "Blind-stamped on the leather tab inside the side gusset — one number in 300, never repeated.", x: 0.168, y: 0.363, side: "l" },
    { k: "The leather", p: "Full-grain Italian calfskin in emerald, pebbled and vegetable-tanned for depth that shifts with the light.", x: 0.533, y: 0.548, side: "r" },
    { k: "The stitching", p: "A single row of saddle stitching runs the top edge — two needles, one waxed thread, no machine.", x: 0.44, y: 0.358, side: "l" },
    ],
  },
  {
    id: "envy-clutch", col: "emerald", name: "Envy Clutch", tag: "Evening", price: 38500000,
    img: "envy-clutch.webp", full: "full-envy-clutch.webp", blend: "blend-envy-clutch.webp",
    alt: "Close view of an emerald satin clutch with a sculpted gold bow frame, held in hand", fullAlt: "The Envy Clutch standing alone in full view: emerald silk satin under a gold ribbon-bow frame, with its leather serial tag",
    desc: "An emerald silk-satin clutch under a gold frame sculpted as a ribbon bow. A piece of jewellery that happens to carry things — made for ballroom light.",
    specs: [["Leather", "Silk satin, lambskin lining"], ["Stitch", "Hand-finished edges"], ["Atelier", "48 hours of handcraft"], ["Size", "24 × 12 × 6 cm"]],
    notes: [
    { k: "The bow frame", p: "The frame is cast as a single gold ribbon bow — the detail that makes the whole room look twice.", x: 0.505, y: 0.303, side: "r" },
    { k: "Serial number", p: "Engraved on the leather tag that hangs from the frame — one number in 300, never repeated.", x: 0.292, y: 0.443, side: "l" },
    { k: "Silk satin", p: "Emerald duchess satin; its sheen moves like water when the clutch turns.", x: 0.485, y: 0.54, side: "r" },
    { k: "The stitching", p: "The base seam is closed by hand, stitch by stitch, so the satin never puckers.", x: 0.5, y: 0.728, side: "l" },
    ],
  },
  {
    id: "envy-chain", col: "emerald", name: "Envy Chain", tag: "Limited", price: 46000000,
    img: "envy-chain.webp", full: "envy-chain.webp", blend: "blend-envy-chain.webp",
    alt: "Model in an emerald silk dress wearing a quilted green leather bag with a gold chain strap", fullAlt: "The Envy Chain worn on the shoulder: quilted emerald lambskin with a gold chain strap",
    desc: "Diamond-quilted emerald lambskin with a fine gold chain strap. Light, deep and quiet — the way the most beautiful envy has always been.",
    specs: [["Leather", "Quilted lambskin"], ["Stitch", "Hand-quilted diamonds"], ["Atelier", "48 hours of handcraft"], ["Size", "26 × 16 × 8 cm"]],
    notes: [
    { k: "Chain strap", p: "Fine 24k gold-plated chain, light enough for a whole evening on one shoulder.", x: 0.614, y: 0.521, side: "r" },
    { k: "The quilting", p: "Every diamond on the flap is stitched by hand and padded to hold its shape.", x: 0.458, y: 0.714, side: "l" },
    { k: "The leather", p: "Emerald lambskin, quilted over the body — soft to the hand, deep to the eye.", x: 0.6, y: 0.68, side: "r" },
    { k: "Flap trim", p: "The flap edge is piped and finished by hand, so the quilting ends in one clean line.", x: 0.3, y: 0.795, side: "l" },
    ],
  },
  {
    id: "grace-tote", col: "ivory", name: "Grace Tote", tag: "The Icon", price: 49000000,
    img: "grace-tote.webp", full: "float-ivory.webp", blend: "blend-grace-tote.webp",
    alt: "Hands holding an ivory pebbled calfskin tote with a gold turn-lock clasp over white silk", fullAlt: "The Grace Tote standing alone in full view: ivory pebbled calfskin, rolled handles and a gold turn-lock clasp",
    desc: "An architectural tote in fine-grained ivory calfskin with a gold turn-lock clasp. The hardest colour to keep — and the one that never dates.",
    specs: [["Leather", "Italian pebbled calfskin"], ["Stitch", "Hand saddle-stitch"], ["Atelier", "48 hours of handcraft"], ["Size", "32 × 26 × 14 cm"]],
    notes: [
    { k: "Turn-lock clasp", p: "24k gold-plated brass — the single point of light on a field of ivory stillness.", x: 0.523, y: 0.443, side: "r" },
    { k: "Serial number", p: "Blind-stamped on the leather tab inside the side gusset — one number in 300, never repeated.", x: 0.204, y: 0.435, side: "l" },
    { k: "The leather", p: "Cream calfskin with a grain so fine the surface reads as pearl rather than leather.", x: 0.532, y: 0.56, side: "r" },
    { k: "The stitching", p: "A single row of saddle stitching runs the top edge, tonal thread disappearing into the ivory.", x: 0.485, y: 0.375, side: "l" },
    ],
  },
  {
    id: "grace-clutch", col: "ivory", name: "Grace Clutch", tag: "Evening", price: 34000000,
    img: "grace-clutch.webp", full: "full-grace-clutch.webp", blend: "blend-grace-clutch.webp",
    alt: "A hand holding an ivory satin clutch with a geometric sculpted gold frame", fullAlt: "The Grace Clutch standing alone in full view: ivory silk satin under a faceted geometric gold frame",
    desc: "An ivory satin clutch with a geometric gold frame cut like a miniature sculpture. Light glides across the satin with every movement of the wrist.",
    specs: [["Leather", "Silk satin, lambskin lining"], ["Stitch", "Hand-finished edges"], ["Atelier", "48 hours of handcraft"], ["Size", "24 × 12 × 6 cm"]],
    notes: [
    { k: "Faceted frame", p: "The gold frame is cut into geometric facets and mirror-polished — sculpture you can carry.", x: 0.5, y: 0.385, side: "r" },
    { k: "Serial number", p: "Engraved inside the frame's end hinge — one number in 300, found only by the hands that made it.", x: 0.186, y: 0.518, side: "l" },
    { k: "Silk satin", p: "Ivory duchess satin with a pearl sheen; nothing on it is decoration, everything is light.", x: 0.482, y: 0.533, side: "r" },
    { k: "The stitching", p: "The base seam is closed by hand, stitch by stitch, so the satin never puckers.", x: 0.49, y: 0.646, side: "l" },
    ],
  },
  {
    id: "grace-chain", col: "ivory", name: "Grace Chain", tag: "Limited", price: 42500000,
    img: "grace-chain.webp", full: "full-grace-chain.webp", blend: "blend-grace-chain.webp",
    alt: "Model in an ivory silk dress wearing a quilted white leather bag with a gold chain strap", fullAlt: "The Grace Chain standing alone in full view: quilted ivory lambskin, gold turn-lock clasp, leather-woven chain and serial tag",
    desc: "Diamond-quilted ivory lambskin with a gold chain woven through with leather. Elegance in its purest form — not one detail too many.",
    specs: [["Leather", "Quilted lambskin"], ["Stitch", "Hand-quilted diamonds"], ["Atelier", "48 hours of handcraft"], ["Size", "26 × 16 × 8 cm"]],
    notes: [
    { k: "Turn-lock clasp", p: "An oval gold turn-lock at the foot of the flap — small, exact, and warm against the ivory quilting.", x: 0.503, y: 0.703, side: "r" },
    { k: "Serial number", p: "Engraved on the leather tag that hangs from the chain — one number in 300, never repeated.", x: 0.388, y: 0.452, side: "l" },
    { k: "Chain strap", p: "24k gold-plated chain woven with ivory leather, draped double over the bag.", x: 0.671, y: 0.364, side: "r" },
    { k: "The quilting", p: "Every diamond on the flap is stitched by hand — the purest geometry in the collection.", x: 0.5, y: 0.593, side: "l" },
    ],
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: "crimson", no: "01", nameA: "Crimson", nameB: "Muse", full: "Crimson Muse",
    tone: "Wine red", giant: "MUSE",
    hero: "hero-crimson.webp", banner: "banner-crimson.webp",
    bannerNat: [1920, 1280], bagBox: [0.761, 0.428, 0.942, 0.706],
    bannerAlt: "Model in a wine-red silk gown holding a small red bag, a large red leather tote standing on the same flowing silk beside her", heroAlt: "Model in a wine-red silk evening gown holding a red leather handbag, silk fabric billowing around her",
    floatImg: "float-crimson.webp", floatAlt: "Wine-red pebbled calfskin tote with a gold turn-lock clasp, standing alone on flowing red silk",
    eyebrow: "Nº 01 · Crimson Muse — Autumn – Winter 2026", tag: "Wine red — the colour of power and passion. Three handcrafted leather bags, born from a single billowing sheet of silk and one question: what turns a bag into a statement?",
    slogan: "Passion in every stitch.", desc: "Wine red — the colour of power and passion. Full-grain Italian calfskin, 24k gold hardware, saddle-stitched by hand.",
    dot: "linear-gradient(135deg,#a31621,#5d0a13)", products: ["tote", "clutch", "chain"],
  },
  {
    id: "emerald", no: "02", nameA: "Emerald", nameB: "Envy", full: "Emerald Envy",
    tone: "Emerald green", giant: "ENVY",
    hero: "hero-emerald.webp", banner: "banner-emerald.webp",
    bannerNat: [2240, 1120], bagBox: [0.719, 0.597, 0.895, 0.906],
    bannerAlt: "Model in an emerald silk gown holding a small green bag, a large emerald leather tote standing on the same flowing silk beside her", heroAlt: "Model in an emerald silk gown holding a green leather handbag with gold hardware, green silk billowing around her",
    floatImg: "float-emerald.webp", floatAlt: "Emerald-green pebbled calfskin tote with a gold turn-lock clasp, standing alone on flowing green silk",
    eyebrow: "Nº 02 · Emerald Envy — Autumn – Winter 2026", tag: "Emerald green — the colour of quiet desire. Nothing loud, only depth: deep green pebbled leather, satin like a lake at dusk, and gold hardware that catches light like a freshly cut gem.",
    slogan: "Envy, in emerald depths.", desc: "Emerald green, deep as a lake at dusk — pebbled calfskin, silk satin and gold-plated hardware that catches light like a cut gemstone.",
    dot: "linear-gradient(135deg,#1e6b4f,#0b3527)", products: ["envy-tote", "envy-clutch", "envy-chain"],
  },
  {
    id: "ivory", no: "03", nameA: "Ivory", nameB: "Grace", full: "Ivory Grace",
    tone: "Ivory white", giant: "GRACE",
    hero: "hero-ivory.webp", banner: "banner-ivory.webp",
    bannerNat: [1920, 1280], bagBox: [0.728, 0.342, 0.909, 0.632],
    bannerAlt: "Model in an ivory silk gown holding a small white bag, a large ivory leather tote standing on the same flowing silk beside her", heroAlt: "Model in an ivory silk gown holding a white leather handbag with gold hardware, bright silk billowing around her",
    floatImg: "float-ivory.webp", floatAlt: "Ivory-white pebbled calfskin tote with a gold turn-lock clasp, standing alone on flowing ivory silk",
    eyebrow: "Nº 03 · Ivory Grace — Autumn – Winter 2026", tag: "Ivory white — the colour of light and stillness. Cream calfskin, pearl-like satin and stitching that disappears into the surface: luxury that never needs to raise its voice.",
    slogan: "Grace in its purest form.", desc: "Ivory white, still as pearl — cream calfskin and stitching that vanishes into the surface. Luxury that never raises its voice.",
    dot: "linear-gradient(135deg,#f3ead9,#d8c9a8)", products: ["grace-tote", "grace-clutch", "grace-chain"],
  }
];

export const SOON: SoonCollection[] = [
  { full: "Midnight Icon", tone: "Midnight black", dot: "linear-gradient(135deg,#2a2a30,#060607)" },
  { full: "Rosé Affair", tone: "Rosé pink", dot: "linear-gradient(135deg,#e8a7b8,#c97b92)" },
  { full: "Golden Heritage", tone: "Heritage gold", dot: "linear-gradient(135deg,#d4a017,#8a6410)" },
];

export function productById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function colById(id: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.id === id);
}
