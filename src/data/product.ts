export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
  /** Aspect ratio / framing helper so full shoe silhouette is preserved */
  objectPosition?: string;
}

export interface ColorOption {
  id: string;
  name: string;
  shortName: string;
  available: boolean;
  swatches: [string, string, string];
  note?: string;
}

export interface SizeOption {
  usMens: string;
  usWomensApprox: string;
  euApprox: string;
  ukApprox: string;
  footLengthCm: string;
  footLengthIn: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface HighlightItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'compass' | 'layers' | 'minus-square';
}

export interface SampleReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  sizePurchased: string;
  fitLabel: 'Runs small' | 'True to size' | 'Runs large';
  dateLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PRODUCT = {
  brand: 'NORTHLINE',
  name: 'Everyday Runner',
  fullName: 'NORTHLINE Everyday Runner',
  price: 89.0,
  freeShippingThreshold: 75.0,
  category: 'Lifestyle Sneakers',
  shortDescription:
    'A versatile everyday sneaker blending a retro-running silhouette with breathable mesh, soft suede overlays, and understated forest-green detailing.',
  longDescription:
    'Meet the NORTHLINE Everyday Runner — a versatile everyday sneaker designed to bring effortless style to your daily routine. Combining a retro-running silhouette with understated contemporary details, it transitions naturally from morning commutes to weekend explorations.',
  rating: 4.8,
  sampleReviewCount: 3,
  defaultColorId: 'cream-forest-gum',
};

/**
 * Authoritative product photographs uploaded by the user.
 * Ordered: 1 Hero pair, 2 Side profile, 3 Material close-up,
 * 4 Lifestyle sidewalk, 5 Top-down overhead, 6 Rear three-quarter.
 */
export const PRODUCT_IMAGES: ProductImage[] = [
  {
    id: 'hero-pair',
    src: '/assets/aistudio/Cream_and_Forest_Green_Retro_Trainers_5d000b59.png',
    alt: 'Pair of NORTHLINE Everyday Runner sneakers in cream mesh, beige suede, forest green, charcoal heel, and gum outsole on a clean white background',
    label: 'Front Three-Quarter',
    caption: 'Pair view against clean studio white.',
    width: 1536,
    height: 1024,
  },
  {
    id: 'side-profile',
    src: '/assets/aistudio/Northline_Cream_and_Green_Trainer_4ea4c379.png',
    alt: 'Side profile of a single NORTHLINE Everyday Runner showing outer silhouette, forest-green side stripe, cream midsole, and gum-rubber outsole',
    label: 'Side Profile',
    caption: 'Full outer silhouette with sculpted off-white midsole.',
    width: 1774,
    height: 887,
  },
  {
    id: 'material-detail',
    src: '/assets/aistudio/NORTHLINE_Green_Suede_Sneaker_Close-Up_a709049f.png',
    alt: 'Close-up photograph of NORTHLINE Everyday Runner showing breathable cream mesh weave, beige and forest-green suede overlays, stitching, and printed NORTHLINE logo',
    label: 'Material Detail',
    caption: 'Breathable mesh, soft suede panels, and tonal flat laces.',
    width: 1536,
    height: 1024,
  },
  {
    id: 'lifestyle-sidewalk',
    src: '/assets/aistudio/Northline_Sneakers_on_Urban_Sidewalk_97f0d216.png',
    alt: 'Person wearing NORTHLINE Everyday Runner sneakers with dark olive trousers and white crew socks walking past a brick storefront on a tree-lined American city sidewalk',
    label: 'On Foot',
    caption: 'Styled on a city sidewalk with straight-leg olive twill.',
    width: 1536,
    height: 1024,
  },
  {
    id: 'top-down',
    src: '/assets/aistudio/NORTHLINE_Beige_and_Green_Sneakers_461dee6d.png',
    alt: 'Overhead top-down view of two NORTHLINE Everyday Runner sneakers displaying cream flat laces, woven tongue emblem, and branded insoles',
    label: 'Overhead View',
    caption: 'Low-profile collar, cream flat laces, and woven tongue mark.',
    width: 1536,
    height: 1024,
  },
  {
    id: 'rear-three-quarter',
    src: '/assets/aistudio/Northline_Sneakers_in_Cream_and_Green_9e4aafa1.png',
    alt: 'Rear three-quarter view of NORTHLINE Everyday Runner sneakers highlighting forest-green suede heel tab, muted charcoal heel panel, beige suede counter, and gum sole',
    label: 'Heel Detail',
    caption: 'Forest-green heel tab layered over a muted charcoal suede counter.',
    width: 1536,
    height: 1024,
  },
];

export const COLOR_OPTIONS: ColorOption[] = [
  {
    id: 'cream-forest-gum',
    name: 'Cream / Forest Green / Gum',
    shortName: 'Cream / Forest',
    available: true,
    swatches: ['#EDE8DD', '#1E4631', '#9E6E42'],
  },
  {
    id: 'chalk-charcoal-gum',
    name: 'Chalk / Charcoal / Gum',
    shortName: 'Chalk / Charcoal',
    available: false,
    swatches: ['#F1EFEA', '#434644', '#9E6E42'],
    note: 'Upcoming release — join the newsletter for restock updates.',
  },
];

/** Approximate US sizing reference table (US Men's 7–13) */
export const SIZE_OPTIONS: SizeOption[] = [
  { usMens: '7', usWomensApprox: '8.5', euApprox: '40', ukApprox: '6', footLengthIn: '9.8"', footLengthCm: '25.0' },
  { usMens: '8', usWomensApprox: '9.5', euApprox: '41', ukApprox: '7', footLengthIn: '10.2"', footLengthCm: '26.0' },
  { usMens: '9', usWomensApprox: '10.5', euApprox: '42.5', ukApprox: '8', footLengthIn: '10.6"', footLengthCm: '27.0' },
  { usMens: '10', usWomensApprox: '11.5', euApprox: '44', ukApprox: '9', footLengthIn: '11.0"', footLengthCm: '28.0' },
  { usMens: '11', usWomensApprox: '12.5', euApprox: '45', ukApprox: '10', footLengthIn: '11.4"', footLengthCm: '29.0' },
  { usMens: '12', usWomensApprox: '13.5', euApprox: '46', ukApprox: '11', footLengthIn: '11.8"', footLengthCm: '30.0' },
  { usMens: '13', usWomensApprox: '14.5', euApprox: '47.5', ukApprox: '12', footLengthIn: '12.2"', footLengthCm: '31.0' },
];

export const PRODUCT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'versatility',
    number: '01',
    title: 'Everyday Versatility',
    description:
      'A retro-inspired silhouette that works across casual everyday outfits — equally at ease with denim, chinos, or relaxed workwear.',
    iconName: 'compass',
  },
  {
    id: 'materials',
    number: '02',
    title: 'Thoughtful Materials',
    description:
      'A balanced combination of breathable cream mesh and soft beige suede overlays, anchored by a gum-rubber outsole.',
    iconName: 'layers',
  },
  {
    id: 'design',
    number: '03',
    title: 'Understated Design',
    description:
      'Neutral off-white and charcoal tones accented with subtle forest-green side detailing and minimal NORTHLINE branding.',
    iconName: 'minus-square',
  },
];

export const PRODUCT_SPECS: ProductSpec[] = [
  { label: 'Upper', value: 'Breathable mesh and soft suede overlays' },
  { label: 'Closure', value: 'Lace-up with cream flat laces' },
  { label: 'Midsole', value: 'Sculpted off-white cushioned design' },
  { label: 'Outsole', value: 'Gum rubber with textured tread' },
  { label: 'Style', value: 'Retro-inspired lifestyle runner' },
  { label: 'Colourway', value: 'Cream / Forest Green / Gum' },
];

/**
 * Clearly labeled fictional demonstration reviews.
 * Must always be presented as sample demo content, not verified testimonials.
 */
export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    author: 'Daniel M.',
    location: 'Brooklyn, NY',
    rating: 5,
    title: 'Clean look that goes with everything',
    body: 'I picked up a pair for daily errands and casual office days. The cream mesh and forest-green stripe feel restrained without looking plain, and they pair nicely with dark olive or indigo pants.',
    sizePurchased: "US Men's 10",
    fitLabel: 'True to size',
    dateLabel: 'Sample entry',
  },
  {
    id: 'rev-2',
    author: 'Hannah K.',
    location: 'Chicago, IL',
    rating: 5,
    title: 'Subtle details up close',
    body: 'The beige suede around the toe and charcoal heel panel give them more character than a plain white sneaker. Going down a size and a half from my usual women’s size worked smoothly.',
    sizePurchased: "US Men's 8",
    fitLabel: 'True to size',
    dateLabel: 'Sample entry',
  },
  {
    id: 'rev-3',
    author: 'Trevor P.',
    location: 'Portland, OR',
    rating: 4,
    title: 'Easy everyday rotation pair',
    body: 'Low-key branding and a solid gum sole were exactly what I wanted. If you are right between sizes and prefer thicker crew socks, consider the next size up.',
    sizePurchased: "US Men's 11",
    fitLabel: 'True to size',
    dateLabel: 'Sample entry',
  },
];

/**
 * Editable placeholder FAQ policies for storefront demonstration.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'sizing',
    question: 'How do I choose my size?',
    answer:
      "The Everyday Runner is listed in US Men's whole sizes 7–13. For most feet, select your standard US sneaker size. If you usually shop US Women's sizing, subtract 1.5 sizes (for example, US Women's 9.5 corresponds approximately to US Men's 8). Between sizes or prefer thicker socks? We recommend sizing up. Open the Size Guide above the size buttons for approximate EU, UK, and foot-length equivalents. (Placeholder guidance — editable for production.)",
  },
  {
    id: 'cleaning',
    question: 'How should I clean my sneakers?',
    answer:
      'Remove the laces before cleaning and allow loose dust to dry completely. Gently brush the beige, charcoal, and forest-green suede panels with a soft suede brush—avoid saturating suede with water. For the cream mesh and off-white midsole, spot-clean using mild soap, cool water, and a soft cloth or toothbrush, then air-dry away from direct heat. Do not machine wash or tumble dry. (Care guidance — editable for production.)',
  },
  {
    id: 'shipping',
    question: 'How long does shipping take?',
    answer:
      'Orders placed before 2:00 PM EST are prepared within 1–2 business days (sample policy). Standard US ground shipping typically arrives in 3–5 business days and is free on orders over $75—including a single pair of the Everyday Runner ($89.00). Orders under $75 carry a flat $6.00 shipping rate. Expedited shipping options are not active in this storefront demonstration.',
  },
  {
    id: 'returns',
    question: 'What is the return policy?',
    answer:
      'Unworn sneakers in their original box may be returned or exchanged within 30 days of delivery for a full refund or size swap (sample policy — editable before launch). Please try pairs on indoors over a clean surface first so the gum outsole and cream mesh stay spotless. Because this site is a demonstration storefront, no real orders, shipments, or returns are processed.',
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
