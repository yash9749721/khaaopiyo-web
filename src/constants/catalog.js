/**
 * Domain constants and default seed catalog for KHAAOPIYO.
 */

export const BRAND = Object.freeze({
  name: 'KHAAOPIYO',
  tagline: 'ghar wali chai, khane wala cup',
  logoMarkUrl: '/images/logo-mark.png',
  fullLogoUrl: '/images/khaaopiyo-logo.jpg',
  heroImageUrl: '/images/hero-chai-cup.jpg',
  heroBannerUrl: '/images/hero-banner-cups.jpg',
  sampleBoxImageUrl: '/images/sample-tasting-box.jpg',
  fallbackProductImageUrl: '/images/cup-shahi-kesar.jpg',
  cupPlainUrl: '/images/cup-plain.jpg',
  cupWithSleeveUrl: '/images/cup-with-sleeve.jpg',
});

export const PRODUCT_LINES = Object.freeze([
  { id: 'all', label: 'All' },
  { id: 'desi', label: 'Desi Volume Line' },
  { id: 'cafe', label: 'Premium Cafe Line' },
]);

export const ADMIN_FILTER_TABS = Object.freeze([
  { id: 'all', label: 'All Items' },
  { id: 'desi', label: 'Desi Line' },
  { id: 'cafe', label: 'Premium Line' },
  { id: 'hidden', label: 'Hidden' },
]);

export const CATEGORY_LABELS = Object.freeze({
  desi: 'Desi Volume Line',
  cafe: 'Premium Cafe Line',
});

export const CATEGORY_SHORT_LABELS = Object.freeze({
  desi: 'Desi Line',
  cafe: 'Premium Line',
});

export const PRICING = Object.freeze({
  cupsPerBox: 100,
  sleevePricePerCup: 1.5,
});

export const MEDIA_CONSTRAINTS = Object.freeze({
  maxImageSizeMb: 10,
  maxVideoSizeMb: 40,
  acceptedMimePrefixes: ['image/', 'video/'],
});

export const GUEST_COUNT_OPTIONS = Object.freeze([
  '200 – 500 Guests',
  '500 – 1,000 Guests',
  '1,000 – 2,500 Guests',
  '2,500+ Guests',
]);

export const DELIVERY_CORRIDOR = Object.freeze([
  'Bhiwani',
  'Rohtak',
  'Hisar',
  'Gurugram',
  'Faridabad',
  'Delhi NCR',
]);

export const DEFAULT_SEED_PRODUCTS = Object.freeze([
  {
    slug: 'shahi-kesar-elaichi',
    name: 'Shahi Kesar-Elaichi',
    category: 'desi',
    capacityMl: 65,
    pricePerBox: 650,
    moq: 2,
    bestFor: 'Wedding Shahi Chai & Tapris',
    dietaryTags: ['100% Eggless', 'Whole-Grain'],
    description:
      'Fragrant baked biscuit cup infused with saffron notes and green cardamom, tailored to complement hot masala chai and festive service.',
    media: [{ type: 'image', url: '/images/cup-shahi-kesar.jpg' }],
    inStock: true,
    orderIndex: 0,
  },
  {
    slug: 'classic-glucose-chai-cup',
    name: 'Classic Glucose Chai-Cup',
    category: 'desi',
    capacityMl: 75,
    pricePerBox: 550,
    moq: 2,
    bestFor: 'High-Volume Chai Stalls & Canteens',
    dietaryTags: ['100% Eggless', 'Whole-Grain'],
    description:
      'Our everyday golden glucose biscuit cup baked crisp for classic kadak chai, offering a familiar dunk-and-bite finish with zero plastic waste.',
    media: [{ type: 'image', url: '/images/cup-classic-glucose.jpg' }],
    inStock: true,
    orderIndex: 1,
  },
  {
    slug: 'desi-bajra-ragi-masala',
    name: 'Desi Bajra-Ragi Masala',
    category: 'desi',
    capacityMl: 75,
    pricePerBox: 700,
    moq: 2,
    bestFor: 'Health-Focused Cafes & Office Pantries',
    dietaryTags: ['Zero-Sugar', '100% Eggless', 'Millet Whole-Grain'],
    description:
      'Wholesome millet cup crafted with bajra and ragi flour and subtle roasted spice notes. Zero added sugar for everyday guilt-free sipping.',
    media: [{ type: 'image', url: '/images/cup-bajra-ragi.jpg' }],
    inStock: true,
    orderIndex: 2,
  },
  {
    slug: 'gulab-gulkand-special',
    name: 'Gulab-Gulkand Special',
    category: 'desi',
    capacityMl: 90,
    pricePerBox: 850,
    moq: 1,
    bestFor: 'Weddings, Receptions & Festive Events',
    dietaryTags: ['100% Eggless', 'Whole-Grain'],
    description:
      'Delicate rose-petal and sweet gulkand biscuit cup baked for larger 90ml pours—a memorable zero-plastic centerpiece for wedding chai counters.',
    media: [{ type: 'image', url: '/images/cup-gulab-gulkand.jpg' }],
    inStock: true,
    orderIndex: 3,
  },
  {
    slug: 'choco-shield-espresso',
    name: 'Choco-Shield Espresso',
    category: 'cafe',
    capacityMl: 80,
    pricePerBox: 1400,
    moq: 1,
    bestFor: 'Specialty Coffee Bars & Espresso Shots',
    dietaryTags: ['100% Eggless', 'Dark Cocoa Lined'],
    description:
      'Crisp baked wafer cup finished with a rich dark chocolate inner coat that gently melts into hot espresso, cortados, and filter coffee.',
    media: [{ type: 'image', url: '/images/cup-choco-espresso.jpg' }],
    inStock: true,
    orderIndex: 4,
  },
  {
    slug: 'cookies-and-creme-crunch',
    name: 'Cookies & Crème Crunch',
    category: 'cafe',
    capacityMl: 100,
    pricePerBox: 1600,
    moq: 1,
    bestFor: 'Dessert Cafes, Lattes & Hot Chocolate',
    dietaryTags: ['100% Eggless', 'Cafe Signature'],
    description:
      'Generous 100ml cup rimmed with dark cocoa cookie crunch and creamy notes, pairing naturally with hot lattes, mochas, and cafe specials.',
    media: [{ type: 'image', url: '/images/cup-cookies-creme.jpg' }],
    inStock: true,
    orderIndex: 5,
  },
  {
    slug: 'caramel-cinnamon-swirl',
    name: 'Caramel Cinnamon Swirl',
    category: 'cafe',
    capacityMl: 100,
    pricePerBox: 1800,
    moq: 1,
    bestFor: 'Boutique Cafes & Winter Menus',
    dietaryTags: ['100% Eggless', 'Spiced Bakery'],
    description:
      'Warm caramelized biscuit shell accented with aromatic cinnamon, elevating cappuccinos, spiced lattes, and seasonal beverage menus.',
    media: [{ type: 'image', url: '/images/cup-caramel-cinnamon.jpg' }],
    inStock: true,
    orderIndex: 6,
  },
  {
    slug: 'square-choco-lined-cup',
    name: 'Square Choco-Lined Cup',
    category: 'cafe',
    capacityMl: 90,
    pricePerBox: 1500,
    moq: 1,
    bestFor: 'Modern Roasteries & Corporate Events',
    dietaryTags: ['100% Eggless', 'Dark Cocoa Lined'],
    description:
      'Distinctive geometric square silhouette lined with smooth dark chocolate—built to stand out on cafe trays and social-ready dessert tables.',
    media: [{ type: 'image', url: '/images/cup-square-choco.jpg' }],
    inStock: true,
    orderIndex: 7,
  },
]);

export const FAQ_ITEMS = Object.freeze([
  {
    question: 'How should KHAAOPIYO cups be used for hot chai and coffee?',
    answer:
      'Our cups are baked with a dense whole-grain biscuit wall designed for standard hot chai, espresso, and filter coffee service without a plastic lining. Actual hold comfort depends on beverage temperature and serving style—order a Mixed Tasting Sample Box to test with your exact brew.',
  },
  {
    question: 'Are the biscuit cups 100% eggless?',
    answer:
      'Yes. Every KHAAOPIYO cup is 100% vegetarian and eggless, baked in our Bhiwani facility with whole-grain ingredients for clean, crisp serving across cafes, canteens, and weddings.',
  },
  {
    question: 'How are bulk orders packed and what is the MOQ?',
    answer:
      'Every flavor is packed in hygienic food-grade master cartons of 100 cups. MOQ is set per flavor—starting at 2 boxes (200 cups) for core Desi Volume Line varieties and 1 box (100 cups) for specialty and Premium Cafe Line cups.',
  },
  {
    question: 'Where do you deliver and how are timelines confirmed?',
    answer:
      'We dispatch directly from Bhiwani across Rohtak, Hisar, Gurugram, Faridabad, and Delhi NCR. Dispatch timelines, freight charges, and custom-printed sleeve lead times are confirmed directly on WhatsApp when you send your order or inquiry.',
  },
]);
