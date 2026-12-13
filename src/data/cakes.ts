import type {
  CakeDnaLayer,
  CakeProduct,
  CraftStage,
  CustomerReview,
  MoodOption,
  WeightOption,
} from '../types/bakery';

export const WEIGHT_MULTIPLIERS: Record<WeightOption, number> = {
  '500g': 1,
  '1 kg': 1.85,
  '1.5 kg': 2.65,
  '2 kg': 3.4,
};

export const WEIGHT_SERVINGS: Record<WeightOption, string> = {
  '500g': '4–6 servings',
  '1 kg': '8–12 servings',
  '1.5 kg': '14–18 servings',
  '2 kg': '20–28 servings',
};

export function calculateCakePrice(basePrice: number, weight: WeightOption, dietary: 'Classic' | 'Eggless'): number {
  const scaled = Math.round((basePrice * WEIGHT_MULTIPLIERS[weight]) / 10) * 10 - 1;
  return dietary === 'Eggless' ? scaled + 100 : scaled;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const HERO_FLAVORS: {
  id: string;
  label: string;
  cakeId: string;
  thumb: string;
  priceFrom: number;
}[] = [
  {
    id: 'chocolate',
    label: 'Chocolate',
    cakeId: 'chocolate-truffle',
    thumb: '/assets/cakes/flavor-chocolate.jpg',
    priceFrom: 1299,
  },
  {
    id: 'vanilla',
    label: 'Vanilla',
    cakeId: 'madagascar-vanilla-cloud',
    thumb: '/assets/cakes/flavor-vanilla.jpg',
    priceFrom: 1149,
  },
  {
    id: 'strawberry',
    label: 'Strawberry',
    cakeId: 'wild-strawberry-chantilly',
    thumb: '/assets/cakes/flavor-strawberry.jpg',
    priceFrom: 1349,
  },
  {
    id: 'red-velvet',
    label: 'Red Velvet',
    cakeId: 'crimson-velvet-royale',
    thumb: '/assets/cakes/flavor-red-velvet.jpg',
    priceFrom: 1399,
  },
];

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: 'chocolate',
    label: 'I NEED CHOCOLATE',
    subtitle: 'Deep 70% Belgian truffle & warm cocoa warmth',
    image: '/assets/cakes/mood-chocolate.jpg',
    theme: 'dark',
    recommendedCakeId: 'chocolate-truffle',
  },
  {
    id: 'love',
    label: "I'M IN LOVE",
    subtitle: 'Velvet sponge, rosewater cream & berry coulis',
    image: '/assets/cakes/mood-love.jpg',
    theme: 'light',
    recommendedCakeId: 'crimson-velvet-royale',
  },
  {
    id: 'celebrating',
    label: "I'M CELEBRATING",
    subtitle: 'Tiered festive showstoppers crafted to gather around',
    image: '/assets/cakes/mood-celebrating.jpg',
    theme: 'light',
    recommendedCakeId: 'champagne-floral-celebration',
  },
  {
    id: 'beautiful',
    label: 'I WANT SOMETHING BEAUTIFUL',
    subtitle: 'Delicate botanical buttercream & vanilla bean lace',
    image: '/assets/cakes/mood-beautiful.jpg',
    theme: 'light',
    recommendedCakeId: 'madagascar-vanilla-cloud',
  },
];

export const CAKES_CATALOG: CakeProduct[] = [
  {
    id: 'chocolate-truffle',
    slug: 'chocolate-truffle',
    name: 'Chocolate Truffle',
    category: 'Signature Chocolate',
    mood: 'chocolate',
    tagline: 'Rich. Smooth. Irresistible.',
    shortDescription:
      'Layers of moist chocolate sponge, velvety ganache and a hint of cocoa, finished with handcrafted chocolate curls.',
    fullDescription:
      'Our flagship atelier creation. Three alternating tiers of single-origin dark cocoa sponge soaked in espresso-kissed syrup, layered with slow-emulsified 70% Belgian couverture ganache, crisp feuilletine praline crunch, and hand-tempered chocolate shards dusted with 24k edible gold leaf.',
    basePrice: 1299,
    image: '/assets/cakes/featured-truffle.jpg',
    thumbImage: '/assets/cakes/flavor-chocolate.jpg',
    accentTone: 'chocolate',
    flavorNotes: ['70% Dark Couverture', 'Roasted Cocoa Nib', 'Silky Ganache'],
    ingredients: [
      '70% Belgian dark chocolate',
      'Dutch-processed single-origin cocoa',
      'Cultured Normandy butter',
      'Fresh farm whipping cream',
      'Hazelnut feuilletine crunch',
    ],
    allergens: ['Dairy', 'Gluten', 'Tree Nuts (Hazelnut)', 'Eggs (optional Eggless)'],
    prepHours: 6,
    isFeatured: true,
    heroLabel: 'Chocolate',
    layers: [
      { name: 'Belgian Chocolate', note: 'Rich & velvety ganache' },
      { name: 'Whipped Cream', note: 'Light & airy' },
      { name: 'Cocoa Sponge', note: 'Moist & soft' },
      { name: 'Chocolate Crunch', note: 'For that perfect bite' },
    ],
  },
  {
    id: 'madagascar-vanilla-cloud',
    slug: 'madagascar-vanilla-cloud',
    name: 'Madagascar Vanilla Bean',
    category: 'Vanilla & Floral',
    mood: 'beautiful',
    tagline: 'Pure. Ethereal. Delicate.',
    shortDescription:
      'Speckled Bourbon vanilla sponge with Swiss meringue buttercream and pressed edible chamomile blossoms.',
    fullDescription:
      'Steeped overnight with whole Grade-A Madagascar vanilla pods, this cloud-light genoise is layered with whipped mascarpone chantilly and delicate white chocolate ribbons, adorned with botanical cream piping.',
    basePrice: 1149,
    image: '/assets/cakes/stage-02-cream.jpg',
    thumbImage: '/assets/cakes/flavor-vanilla.jpg',
    accentTone: 'vanilla',
    flavorNotes: ['Bourbon Vanilla Pod', 'Whipped Mascarpone', 'White Chocolate'],
    ingredients: [
      'Whole Madagascar vanilla beans',
      'Italian mascarpone cheese',
      'Ivory couverture chocolate',
      'Organic stone-milled pastry flour',
      'Pressed edible florals',
    ],
    allergens: ['Dairy', 'Gluten', 'Eggs (optional Eggless)'],
    prepHours: 5,
    heroLabel: 'Vanilla',
    layers: [
      { name: 'Swiss Meringue', note: 'Silky vanilla bean veil' },
      { name: 'Mascarpone Chantilly', note: 'Cloud-soft cream' },
      { name: 'Vanilla Genoise', note: 'Speckled & tender' },
      { name: 'Almond Crisp', note: 'Delicate toasted finish' },
    ],
  },
  {
    id: 'wild-strawberry-chantilly',
    slug: 'wild-strawberry-chantilly',
    name: 'Wild Strawberry Chantilly',
    category: 'Berry & Fruit',
    mood: 'love',
    tagline: 'Bright. Lush. Sun-ripened.',
    shortDescription:
      'Fresh Mahabaleshwar strawberry compote folded into rose-scented chantilly and tender almond sponge.',
    fullDescription:
      'Slow-simmered whole seasonal strawberries with a whisper of lemon zest, cushioned between airy almond-vanilla layers and light chantilly cream, crowned with fresh berries and blush curls.',
    basePrice: 1349,
    image: '/assets/cakes/flavor-strawberry.jpg',
    thumbImage: '/assets/cakes/flavor-strawberry.jpg',
    accentTone: 'strawberry',
    flavorNotes: ['Fresh Strawberry Compote', 'Rose Chantilly', 'Almond Sponge'],
    ingredients: [
      'Fresh seasonal strawberries',
      'Blanched almond meal',
      'Heavy dairy whipping cream',
      'Organic cane sugar',
      'Fresh lemon zest',
    ],
    allergens: ['Dairy', 'Gluten', 'Tree Nuts (Almond)', 'Eggs (optional Eggless)'],
    prepHours: 6,
    heroLabel: 'Strawberry',
    layers: [
      { name: 'Berry Glaze', note: 'Glossy fruit jewel' },
      { name: 'Chantilly Cream', note: 'Whipped & floral' },
      { name: 'Berry Compote', note: 'Tart-sweet heart' },
      { name: 'Almond Biscuit', note: 'Soft crumb base' },
    ],
  },
  {
    id: 'crimson-velvet-royale',
    slug: 'crimson-velvet-royale',
    name: 'Crimson Red Velvet',
    category: 'Celebration',
    mood: 'love',
    tagline: 'Velvet. Tangy. Romantic.',
    shortDescription:
      'Classic buttermilk cocoa-crimson sponge paired with whipped cream-cheese frosting and dark berry preserve.',
    fullDescription:
      'A refined couture take on Red Velvet. Naturally tinted with beetroot and heirloom cocoa, balanced with cultured cream-cheese mousseline and a subtle raspberry reduction inside every slice.',
    basePrice: 1399,
    image: '/assets/cakes/flavor-red-velvet.jpg',
    thumbImage: '/assets/cakes/flavor-red-velvet.jpg',
    accentTone: 'red-velvet',
    flavorNotes: ['Heirloom Cocoa', 'Cream Cheese Mousseline', 'Raspberry Notes'],
    ingredients: [
      'Cultured buttermilk',
      'Artisanal cream cheese',
      'Natural crimson cocoa',
      'European cultured butter',
      'Raspberry reduction',
    ],
    allergens: ['Dairy', 'Gluten', 'Eggs (optional Eggless)'],
    prepHours: 6,
    heroLabel: 'Red Velvet',
    layers: [
      { name: 'Velvet Crumb', note: 'Signature crimson dust' },
      { name: 'Cream Cheese Cloud', note: 'Tangy & whipped' },
      { name: 'Buttermilk Cocoa', note: 'Tender satin crumb' },
      { name: 'Berry Heart', note: 'Bright tart balance' },
    ],
  },
  {
    id: 'salted-hazelnut-ganache',
    slug: 'salted-hazelnut-ganache',
    name: 'Hazelnut Praline Noir',
    category: 'Signature Chocolate',
    mood: 'chocolate',
    tagline: 'Nutty. Roasted. Decadent.',
    shortDescription:
      'Piedmont hazelnut praline, dark chocolate mirror glaze, and espresso-infused truffle sponge.',
    fullDescription:
      'Crafted for true cacao devotees. Stone-ground roasted hazelnuts folded into silky gianduja mousse, contrasted against crisp wafer crunch and glossy dark mirror ganache.',
    basePrice: 1499,
    image: '/assets/cakes/stage-03-ganache.jpg',
    thumbImage: '/assets/cakes/stage-03-ganache.jpg',
    accentTone: 'chocolate',
    flavorNotes: ['Piedmont Gianduja', 'Fleur de Sel', 'Mirror Ganache'],
    ingredients: [
      'Roasted Piedmont hazelnuts',
      '66% single-origin dark chocolate',
      'Guérande sea salt',
      'Crisp crepe dentelle',
      'Espresso roast extract',
    ],
    allergens: ['Dairy', 'Gluten', 'Tree Nuts (Hazelnut)', 'Eggs (optional Eggless)'],
    prepHours: 8,
    layers: [
      { name: 'Mirror Glaze', note: 'Deep satin sheen' },
      { name: 'Gianduja Mousse', note: 'Silky roasted nut' },
      { name: 'Feuilletine Base', note: 'Salted crisp wafer' },
      { name: 'Espresso Sponge', note: 'Moist cacao foundation' },
    ],
  },
  {
    id: 'champagne-floral-celebration',
    slug: 'champagne-floral-celebration',
    name: 'Botanical Ivory Celebration',
    category: 'Celebration',
    mood: 'celebrating',
    tagline: 'Festive. Sculpted. Timeless.',
    shortDescription:
      'Double-height celebration cake layered with white chocolate ganache, poached pear, and hand-piped florals.',
    fullDescription:
      'Designed as the centerpiece of milestone gatherings. Delicate elderflower-infused sponge with spiced poached pear compote and silky ivory ganache wrapped in bespoke hand-piped buttercream blossoms.',
    basePrice: 1649,
    image: '/assets/cakes/mood-celebrating.jpg',
    thumbImage: '/assets/cakes/mood-celebrating.jpg',
    accentTone: 'floral',
    flavorNotes: ['Elderflower Syrup', 'Ivory Ganache', 'Poached Pear'],
    ingredients: [
      'Elderflower botanical infusion',
      'Ivory Belgian couverture',
      'Williams pear compote',
      'Madagascar vanilla cream',
      'Hand-piped buttercream florals',
    ],
    allergens: ['Dairy', 'Gluten', 'Eggs (optional Eggless)'],
    prepHours: 12,
    layers: [
      { name: 'Botanical Piping', note: 'Hand-sculpted florals' },
      { name: 'Ivory Ganache', note: 'Velvet white cocoa' },
      { name: 'Poached Pear', note: 'Delicate fruit layer' },
      { name: 'Elderflower Crumb', note: 'Fragrant & celebratory' },
    ],
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    number: '01',
    title: 'The Base',
    caption: 'It all starts with a simple sponge.',
    detail:
      'Stone-milled pastry flour, organic butter, and roasted single-origin cocoa baked slow at 165°C for an airy, pillow-soft crumb.',
    metric: '165°C Slow Bake · 38 min',
    image: '/assets/cakes/stage-01-base.jpg',
  },
  {
    number: '02',
    title: 'The Cream',
    caption: 'A layer of indulgence.',
    detail:
      'Cold-whipped Normandy dairy cream and velvety mascarpone folded by hand until featherlight ribbons hold their peak.',
    metric: '4°C Whipped · Zero Stabilizers',
    image: '/assets/cakes/stage-02-cream.jpg',
  },
  {
    number: '03',
    title: 'The Ganache',
    caption: 'Smooth, rich, irresistible.',
    detail:
      '70% Belgian dark couverture melted gently into warm cream, poured at precisely 32°C for an effortless satin drip.',
    metric: '70% Belgian Cacao · 32°C Pour',
    image: '/assets/cakes/stage-03-ganache.jpg',
  },
  {
    number: '04',
    title: 'The Decoration',
    caption: "Because it's not just cake, it's a feeling.",
    detail:
      'Hand-tempered geometric cocoa shards, piped truffle rosettes, and delicate gold-leaf accents placed one by one.',
    metric: 'Hand-Tempered · Gold Accents',
    image: '/assets/cakes/stage-04-decoration.jpg',
  },
];

export const CAKE_DNA_LAYERS: CakeDnaLayer[] = [
  {
    index: '01',
    name: 'Belgian Chocolate',
    description: 'Rich & velvety ganache',
    origin: '70% single-origin dark couverture tempered daily in small batches.',
  },
  {
    index: '02',
    name: 'Whipped Cream',
    description: 'Light & airy',
    origin: 'Fresh 36% dairy cream infused with Madagascar vanilla bean caviar.',
  },
  {
    index: '03',
    name: 'Cocoa Sponge',
    description: 'Moist & soft',
    origin: 'Slow-baked heirloom Dutch cocoa crumb brushed with warm syrup.',
  },
  {
    index: '04',
    name: 'Chocolate Crunch',
    description: 'For that perfect bite',
    origin: 'Toasted hazelnut praline and crisp caramelized wafer feuilletine.',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Ananya S.',
    location: 'Mumbai',
    occasion: 'Anniversary Celebration',
    quote:
      'The cake was beyond my expectations! Absolutely delicious and beautifully presented.',
    rating: 5,
    avatar: '/assets/cakes/avatar-ananya.jpg',
    date: 'Nov 2026',
  },
  {
    id: 'rev-2',
    name: 'Riya M.',
    location: 'Bengaluru',
    occasion: 'Milestone Birthday',
    quote: "Every bite felt like a celebration. The best cake I've ever had!",
    rating: 5,
    avatar: '/assets/cakes/avatar-riya.jpg',
    date: 'Nov 2026',
  },
  {
    id: 'rev-3',
    name: 'Karan P.',
    location: 'New Delhi',
    occasion: 'Intimate Dinner Party',
    quote:
      'Incredible taste, stunning design and super fresh. Highly recommend!',
    rating: 5,
    avatar: '/assets/cakes/avatar-karan.jpg',
    date: 'Oct 2026',
  },
  {
    id: 'rev-4',
    name: 'Meera V.',
    location: 'Pune',
    occasion: 'Engagement Soirée',
    quote:
      'We customized a 2 kg eggless Belgian truffle cake with a gold plaque. Guests still talk about the crunch layer.',
    rating: 5,
    date: 'Oct 2026',
  },
];

export const CUSTOMIZER_OPTIONS = {
  occasions: ['Birthday', 'Anniversary', 'Wedding / Engagement', 'Intimate Dinner', 'Just Because'],
  sponges: [
    { name: 'Belgian Dark Cocoa', note: 'Deep roasted cacao crumb', color: '#3B2016', extra: 0 },
    { name: 'Madagascar Vanilla Bean', note: 'Fragrant speckled genoise', color: '#F2E5CE', extra: 0 },
    { name: 'Crimson Red Velvet', note: 'Buttermilk & heirloom cocoa', color: '#8A232B', extra: 120 },
    { name: 'Toasted Almond Joconde', note: 'Delicate nutty French sponge', color: '#DFC5A0', extra: 180 },
  ],
  fillings: [
    { name: '70% Dark Truffle Ganache', note: 'Rich satin couverture', color: '#26140D', extra: 0 },
    { name: 'Mascarpone Chantilly', note: 'Light whipped vanilla cream', color: '#FAF3E7', extra: 80 },
    { name: 'Wild Strawberry Compote', note: 'Sun-ripened berry heart', color: '#B73847', extra: 140 },
    { name: 'Hazelnut Praline Crunch', note: 'Crisp caramelized feuilletine', color: '#8D5B34', extra: 200 },
  ],
  frostings: [
    { name: 'Mirror Chocolate Drip', note: 'Glossy ganache & cocoa curls', color: '#2C1810', extra: 0 },
    { name: 'Ivory Swiss Meringue', note: 'Silky pearl-cream finish', color: '#F6EFE4', extra: 100 },
    { name: 'Blush Botanical Buttercream', note: 'Hand-piped seasonal florals', color: '#E8C5C0', extra: 220 },
    { name: 'Velvet Cocoa Dust & Gold', note: 'Matte cacao with 24k leaf', color: '#42251A', extra: 250 },
  ],
};
