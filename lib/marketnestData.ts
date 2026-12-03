import type { Product, ProductDetail, Category, Collection, BlogPost, ProductReview } from './api/types';

export interface ArtisanMaker {
  id: string;
  name: string;
  studio: string;
  avatar: string;
  location: string;
  shippingOrigin: string;
  leadTime: string;
  bio: string;
  specialty: string;
  story: string;
  yearsActive: number;
}

export interface ArtisanEnrichment {
  maker: ArtisanMaker;
  processTag: string;
  materials: string[];
  dimensions: string;
  careNote: string;
  customerPhotos: Array<{
    url: string;
    caption: string;
    reviewer: string;
  }>;
  naturalAspect: 'portrait' | 'landscape' | 'wide' | 'tall';
}

export const MARKETNEST_MAKERS: ArtisanMaker[] = [
  {
    id: 'maker-mira',
    name: 'Mira Kapoor',
    studio: 'Clay & Hearth Studio',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80',
    location: 'Jaipur, Rajasthan',
    shippingOrigin: 'Ships from Jaipur Studio',
    leadTime: 'Dispatches in 2–3 days',
    bio: 'Third-generation ceramicist throwing speckled stoneware in small wood-fired batches.',
    specialty: 'Hand-thrown stoneware',
    story:
      'Every vessel begins on a kick wheel in our courtyard studio using iron-rich local clay and mineral ash glazes mixed by hand.',
    yearsActive: 11,
  },
  {
    id: 'maker-mateo',
    name: 'Mateo Morales',
    studio: 'Taller Tierra Textiles',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80',
    location: 'Oaxaca, Mexico',
    shippingOrigin: 'Ships from Oaxaca Cooperative',
    leadTime: 'Dispatches in 3–4 days',
    bio: 'Backstrap and pedal-loom weaver working exclusively with botanical indigo and cochineal.',
    specialty: 'Botanical-dyed handloom',
    story:
      'Our yarns are fermented in clay vats of wild indigo leaves for three weeks before touching the pedal loom.',
    yearsActive: 14,
  },
  {
    id: 'maker-hannah',
    name: 'Hannah Lindqvist',
    studio: 'Cedar & Chisel Co.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80',
    location: 'Portland, Oregon',
    shippingOrigin: 'Ships from Portland Workshop',
    leadTime: 'Dispatches in 2 days',
    bio: 'Furniture maker shaping salvaged Pacific Northwest walnut into quiet kitchen heirlooms.',
    specialty: 'Hand-carved reclaimed wood',
    story:
      'We rescue wind-fallen walnut and cherry from local orchards, drying each plank for two winters before carving.',
    yearsActive: 9,
  },
  {
    id: 'maker-kenji',
    name: 'Kenji Takahashi',
    studio: 'Kurotani Paper & Brass',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80',
    location: 'Kyoto, Japan',
    shippingOrigin: 'Ships from Kyoto Workshop',
    leadTime: 'Dispatches in 3–5 days',
    bio: 'Craftsman hammering unlacquered brassware and deckle-edged mulberry stationery.',
    specialty: 'Sand-cast raw brass',
    story:
      'Left unsealed by intention, each brass piece develops a warm living patina shaped by daily touch and tea steam.',
    yearsActive: 16,
  },
  {
    id: 'maker-clara',
    name: 'Clara Vance',
    studio: 'Wildflower Apothecary',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
    location: 'Burlington, Vermont',
    shippingOrigin: 'Ships from Vermont Barn',
    leadTime: 'Dispatches in 1–2 days',
    bio: 'Herbalist pouring raw beeswax tapers and cold-process olive oil botanical soaps.',
    specialty: 'Raw apiary beeswax',
    story:
      'Collected from meadow hives within twenty miles of our barn, our wax is filtered once through linen so it keeps its honey scent.',
    yearsActive: 7,
  },
  {
    id: 'maker-amara',
    name: 'Amara Osei',
    studio: 'Savanna Basketry Guild',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80',
    location: 'Bolgatanga, Ghana',
    shippingOrigin: 'Ships from Artisan Guild Hub',
    leadTime: 'Dispatches in 3–4 days',
    bio: 'Master weaver leading 18 women artisans crafting sun-dried elephant grass vessels.',
    specialty: 'Hand-woven wild grass',
    story:
      'Each basket takes four days of twisting, dyeing with bark infusions, and tight coil weaving in shaded courtyards.',
    yearsActive: 12,
  },
];

const CUSTOMER_REVIEW_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80',
    caption: 'Morning coffee setup on my oak counter — the glaze speckles catch the sunlight beautifully.',
    reviewer: 'Nadia P.',
  },
  {
    url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
    caption: 'Arrived wrapped in recycled kraft paper with a handwritten note from the studio.',
    reviewer: 'Samir R.',
  },
  {
    url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
    caption: 'The natural weave drapes across our dining table without looking stiff.',
    reviewer: 'Claire B.',
  },
];

export const MARKETNEST_CATEGORIES: Category[] = [
  {
    id: 'cat-ceramics',
    name: 'Ceramics & Pottery',
    slug: 'ceramics-pottery',
    description: 'Wood-fired mugs, pouring vessels, and speckled stoneware bowls.',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
    productCount: 18,
    featured: true,
  },
  {
    id: 'cat-textiles',
    name: 'Woven Textiles',
    slug: 'woven-textiles',
    description: 'Botanical-dyed table runners, organic linen aprons, and wool throws.',
    image: 'https://images.unsplash.com/photo-1606722590583-6951b5ea92ef?auto=format&fit=crop&w=900&q=80',
    productCount: 14,
    featured: true,
  },
  {
    id: 'cat-woodcraft',
    name: 'Woodcraft & Joinery',
    slug: 'woodcraft-joinery',
    description: 'Hand-carved walnut boards, spoons, and turned salad bowls.',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80',
    productCount: 11,
    featured: true,
  },
  {
    id: 'cat-apothecary',
    name: 'Botanical Apothecary',
    slug: 'botanical-apothecary',
    description: 'Hand-dipped beeswax tapers, herbal balms, and cold-process soaps.',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80',
    productCount: 16,
    featured: true,
  },
];

export const MARKETNEST_COLLECTIONS: Collection[] = [
  {
    id: 'col-autumn-kiln',
    name: 'Autumn Kiln Firing',
    slug: 'autumn-kiln-firing',
    description: 'Warm iron-oxide glazes and raw clay rims pulled from our October wood firing.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    productCount: 12,
  },
  {
    id: 'col-natural-dye',
    name: 'The Natural Dye House',
    slug: 'natural-dye-house',
    description: 'Handloomed cotton and Belgian flax steeped in indigo, marigold, and madder root.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    productCount: 9,
  },
  {
    id: 'col-heirloom-table',
    name: 'Heirloom Tableware',
    slug: 'heirloom-tableware',
    description: 'Tactile walnut boards, unlacquered brass rests, and linen napkins made to gather around.',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    productCount: 15,
  },
];

export const MARKETNEST_CURATED_PRODUCTS: ProductDetail[] = [
  {
    id: 'mn-terracotta-pitcher',
    name: 'Speckled Stoneware Pouring Pitcher',
    slug: 'speckled-stoneware-pouring-pitcher',
    description:
      'Wheel-thrown from coarse iron-flecked clay and dipped in a warm oat-ash glaze that leaves the lower foot raw and earthy.',
    fullDescription:
      'Each pitcher is shaped slowly on a kick wheel in Mira Kapoor’s Jaipur courtyard studio, trimmed when leather-hard, and fired for 36 hours so ash settles naturally across the shoulder. Because every firing shifts the flame path, no two drips or clay speckles ever repeat.',
    price: 68,
    compareAtPrice: null,
    images: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80',
    categoryId: 'cat-ceramics',
    category: MARKETNEST_CATEGORIES[0],
    brand: { id: 'maker-mira', name: 'Clay & Hearth Studio', slug: 'clay-and-hearth-studio' },
    inStock: true,
    stockQuantity: 14,
    sku: 'MN-CLAY-104',
    tags: ['Hand-thrown stoneware', 'Wood-fired kiln', 'Jaipur'],
    featured: true,
    rating: 4.9,
    reviewCount: 24,
    reviewsEnabled: true,
    specifications: {
      Material: 'Iron-rich stoneware clay, wood-ash glaze',
      Process: 'Wheel-thrown & 36-hour wood firing',
      Dimensions: '21 cm tall × 11 cm base (950 ml capacity)',
      Origin: 'Jaipur, Rajasthan',
    },
    reviews: [
      {
        id: 'rev-1',
        userName: 'Nadia Patel',
        rating: 5,
        title: 'Feels grounding to pour from every morning',
        comment:
          'The unglazed foot feels like warm river stone in the hand, and the spout pours cleanly without a single drip. Packaging was completely plastic-free.',
        verified: true,
        status: 'APPROVED',
        createdAt: '2026-10-14T09:30:00Z',
      },
      {
        id: 'rev-2',
        userName: 'Thomas Wright',
        rating: 5,
        title: 'True heirloom weight',
        comment:
          'You can see the subtle throwing rings inside the neck. Came with a small signed card from Mira explaining the clay body.',
        verified: true,
        status: 'APPROVED',
        createdAt: '2026-10-02T14:15:00Z',
      },
    ],
  },
  {
    id: 'mn-indigo-runner',
    name: 'Wild Indigo Handloomed Table Runner',
    slug: 'wild-indigo-handloomed-table-runner',
    description:
      'Woven on a wooden pedal loom from unbleached highland cotton and steeped twelve times in natural fermented indigo.',
    fullDescription:
      'Mateo Morales weaves each runner at a relaxed tension so the fabric drapes softly across wooden tables and settles deeper into its weave with every wash. Hand-knotted fringe finishes both ends.',
    price: 84,
    compareAtPrice: null,
    images: [
      'https://images.unsplash.com/photo-1606722590583-6951b5ea92ef?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1606722590583-6951b5ea92ef?auto=format&fit=crop&w=1000&q=80',
    categoryId: 'cat-textiles',
    category: MARKETNEST_CATEGORIES[1],
    brand: { id: 'maker-mateo', name: 'Taller Tierra Textiles', slug: 'taller-tierra-textiles' },
    inStock: true,
    stockQuantity: 11,
    sku: 'MN-LOOM-209',
    tags: ['Botanical-dyed handloom', 'Organic cotton', 'Oaxaca'],
    featured: true,
    rating: 4.8,
    reviewCount: 19,
    reviewsEnabled: true,
    specifications: {
      Material: '100% hand-spun rain-fed cotton',
      Dye: 'Fermented wild indigo & limestone',
      Dimensions: '230 cm × 42 cm + 6 cm hand-knotted fringe',
      Origin: 'Oaxaca, Mexico',
    },
    reviews: [
      {
        id: 'rev-3',
        userName: 'Claire Beaumont',
        rating: 5,
        title: 'Rich variations in the indigo dye',
        comment:
          'Unlike flat factory prints, the subtle tonal shifts along the warp threads make our whole dining room feel warmer.',
        verified: true,
        status: 'APPROVED',
        createdAt: '2026-10-19T18:20:00Z',
      },
    ],
  },
  {
    id: 'mn-walnut-board',
    name: 'Salvaged Black Walnut Bread Board',
    slug: 'salvaged-black-walnut-bread-board',
    description:
      'Carved from a single plank of wind-fallen Willamette Valley walnut, finished with raw beeswax and cold-pressed flax oil.',
    fullDescription:
      'Hannah Lindqvist shapes the chamfered underside by hand with a spokeshave so the board lifts effortlessly off the table. No stains or synthetic lacquers touch the grain.',
    price: 92,
    compareAtPrice: 108,
    images: [
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80',
    categoryId: 'cat-woodcraft',
    category: MARKETNEST_CATEGORIES[2],
    brand: { id: 'maker-hannah', name: 'Cedar & Chisel Co.', slug: 'cedar-and-chisel' },
    inStock: true,
    stockQuantity: 9,
    sku: 'MN-WOOD-312',
    tags: ['Hand-carved reclaimed wood', 'Beeswax finish', 'Portland'],
    featured: true,
    rating: 5.0,
    reviewCount: 31,
    reviewsEnabled: true,
    specifications: {
      Material: 'Orchard-salvaged American black walnut',
      Finish: 'Organic beeswax & raw flaxseed oil',
      Dimensions: '44 cm × 23 cm × 2.4 cm',
      Origin: 'Portland, Oregon',
    },
    reviews: [],
  },
  {
    id: 'mn-beeswax-tapers',
    name: 'Hand-Dipped Meadow Beeswax Tapers (Set of 4)',
    slug: 'hand-dipped-meadow-beeswax-tapers',
    description:
      'Dipped thirty times in warm local wildflower beeswax around braided cotton wicks for a clean, soot-free honey glow.',
    fullDescription:
      'Clara Vance dips each pair by hand in small vats at her Burlington barn, allowing the wax to cool slowly between dips for an organic layered drip-resistant burn of 9+ hours per taper.',
    price: 34,
    compareAtPrice: null,
    images: [
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80',
    categoryId: 'cat-apothecary',
    category: MARKETNEST_CATEGORIES[3],
    brand: { id: 'maker-clara', name: 'Wildflower Apothecary', slug: 'wildflower-apothecary' },
    inStock: true,
    stockQuantity: 28,
    sku: 'MN-WAX-401',
    tags: ['Raw apiary beeswax', 'Zero paraffin', 'Vermont'],
    featured: true,
    rating: 4.9,
    reviewCount: 42,
    reviewsEnabled: true,
    specifications: {
      Material: '100% pure unbleached Vermont beeswax, braided cotton wick',
      BurnTime: 'Approx. 9 hours per taper',
      Dimensions: '25 cm tall × 2.2 cm base',
      Origin: 'Burlington, Vermont',
    },
    reviews: [],
  },
  {
    id: 'mn-matcha-chawan',
    name: 'Moss-Glaze Ceremonial Tea Bowl',
    slug: 'moss-glaze-ceremonial-tea-bowl',
    description:
      'Hand-pinched stoneware bowl glazed in pine-ash moss green, shaped to nest comfortably between both palms.',
    fullDescription:
      'Crafted in small numbered runs, this tea bowl balances substantial thermal warmth with a softly undulating rim.',
    price: 54,
    compareAtPrice: null,
    images: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
    categoryId: 'cat-ceramics',
    category: MARKETNEST_CATEGORIES[0],
    brand: { id: 'maker-mira', name: 'Clay & Hearth Studio', slug: 'clay-and-hearth-studio' },
    inStock: true,
    stockQuantity: 16,
    sku: 'MN-CLAY-118',
    tags: ['Hand-thrown stoneware', 'Pine-ash glaze', 'Food-safe'],
    featured: true,
    rating: 4.9,
    reviewCount: 15,
    reviewsEnabled: true,
    specifications: {
      Material: 'Grog-tempered stoneware, natural pine-ash glaze',
      Dimensions: '12.5 cm diameter × 8 cm height',
      Origin: 'Jaipur, Rajasthan',
    },
    reviews: [],
  },
  {
    id: 'mn-brass-incense',
    name: 'Hammered Raw Brass Incense Dish',
    slug: 'hammered-raw-brass-incense-dish',
    description:
      'Sand-cast and planished by hand in Kyoto so tiny hammer facets scatter candlelight across your shelf.',
    fullDescription:
      'Kenji Takahashi leaves the brass completely unlacquered; over months of use, it deepens from bright straw gold to burnished antique bronze.',
    price: 46,
    compareAtPrice: null,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    categoryId: 'cat-apothecary',
    category: MARKETNEST_CATEGORIES[3],
    brand: { id: 'maker-kenji', name: 'Kurotani Paper & Brass', slug: 'kurotani-paper-brass' },
    inStock: true,
    stockQuantity: 12,
    sku: 'MN-BRS-502',
    tags: ['Sand-cast raw brass', 'Hand-hammered', 'Kyoto'],
    featured: false,
    rating: 4.8,
    reviewCount: 11,
    reviewsEnabled: true,
    specifications: {
      Material: 'Solid unlacquered Japanese brass',
      Dimensions: '11 cm diameter × 1.8 cm',
      Origin: 'Kyoto, Japan',
    },
    reviews: [],
  },
  {
    id: 'mn-bolga-basket',
    name: 'Woven Elephant Grass Market Tote',
    slug: 'woven-elephant-grass-market-tote',
    description:
      'Tightly coiled wild savanna grass dyed with terracotta earth pigments and wrapped in vegetable-tanned goat leather handles.',
    fullDescription:
      'Woven over four days by the Bolgatanga cooperative, this sturdy carryall stands upright on its own for farmers market hauls or blanket storage.',
    price: 76,
    compareAtPrice: 88,
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    categoryId: 'cat-textiles',
    category: MARKETNEST_CATEGORIES[1],
    brand: { id: 'maker-amara', name: 'Savanna Basketry Guild', slug: 'savanna-basketry-guild' },
    inStock: true,
    stockQuantity: 18,
    sku: 'MN-BSK-601',
    tags: ['Hand-woven wild grass', 'Fair-trade cooperative', 'Ghana'],
    featured: true,
    rating: 5.0,
    reviewCount: 27,
    reviewsEnabled: true,
    specifications: {
      Material: 'Sun-dried Kinkanhe elephant grass, vegetable-tanned leather',
      Dimensions: '40 cm wide × 30 cm tall (excluding handles)',
      Origin: 'Bolgatanga, Ghana',
    },
    reviews: [],
  },
  {
    id: 'mn-linen-apron',
    name: 'Washed Baltic Flax Studio Apron',
    slug: 'washed-baltic-flax-studio-apron',
    description:
      'Cross-back linen apron pre-washed with cedarwood ash for immediate softness, featuring deep ceramicist pockets.',
    fullDescription:
      'Cut and French-seamed to eliminate hardware or neck strain, softening gracefully over years in the kitchen, garden, or clay studio.',
    price: 62,
    compareAtPrice: null,
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
    categoryId: 'cat-textiles',
    category: MARKETNEST_CATEGORIES[1],
    brand: { id: 'maker-mateo', name: 'Taller Tierra Textiles', slug: 'taller-tierra-textiles' },
    inStock: true,
    stockQuantity: 22,
    sku: 'MN-FLX-215',
    tags: ['Stone-washed flax linen', 'Zero plastic hardware', 'Small-batch'],
    featured: false,
    rating: 4.9,
    reviewCount: 18,
    reviewsEnabled: true,
    specifications: {
      Material: '100% heavy-weight European flax linen (225 gsm)',
      Dimensions: 'One size — 92 cm length, cross-back straps',
      Origin: 'Oaxaca Cooperative',
    },
    reviews: [],
  },
];

export const MARKETNEST_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-wood-fired-kiln',
    title: 'Inside the Wood-Fired Kiln: 36 Hours with Mira Kapoor',
    slug: 'inside-the-wood-fired-kiln',
    excerpt:
      'Why slow-stoked pine and eucalyptus embers create subtle ash freckles no electric kiln can imitate.',
    content: `## Patience measured in embers\n\nEvery six weeks, Mira Kapoor and two apprentices spend thirty-six uninterrupted hours feeding split pine into a brick kiln behind their Jaipur courtyard.\n\n### What makes wood-ash glazes alive\n- **Natural mineral variations:** Flying wood ash lands softly on raw stoneware shoulders, vitrifying at 1,280°C into warm oat and olive tones.\n- **Zero synthetic pigments:** Local river clay iron provides the warm toasted speckles visible along each unglazed foot.\n- **Slow cooling:** Keeping the kiln sealed for three full days prevents thermal shock and strengthens every vessel for daily table use.`,
    featuredImage:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80',
    author: 'MarketNest Editorial',
    category: 'Studio Visits',
    publishedAt: '2026-10-18T10:00:00Z',
    tags: ['Ceramics', 'Studio Visit', 'Jaipur', 'Stoneware'],
  },
  {
    id: 'post-fermented-indigo',
    title: 'Three Weeks of Fermentation: How Wild Indigo Dyes Our Table Linens',
    slug: 'three-weeks-of-fermentation-wild-indigo',
    excerpt:
      'Inside Taller Tierra’s clay dye vats in Oaxaca, where rainwater, crushed leaves, and wood ash coax deep twilight blues.',
    content: `## Living dye vats\n\nBefore a single thread touches the pedal loom, Mateo Morales tends earthen dye vats fed with sun-dried indigo cakes, wood ash lye, and patience.\n\n### Caring for naturally dyed textiles\n- Wash cool with mild pH-neutral soap.\n- Line dry in dappled shade so botanical tones mature gently over the years.\n- Embrace subtle tonal shifts — they are proof of natural leaf pigment.`,
    featuredImage:
      'https://images.unsplash.com/photo-1606722590583-6951b5ea92ef?auto=format&fit=crop&w=1200&q=80',
    author: 'Mateo Morales',
    category: 'Craft & Materials',
    publishedAt: '2026-10-08T08:00:00Z',
    tags: ['Natural Dye', 'Weaving', 'Oaxaca', 'Linen'],
  },
  {
    id: 'post-caring-for-walnut',
    title: 'Conditioning Heirloom Wood: A Seasonal Ritual with Beeswax & Flax',
    slug: 'conditioning-heirloom-wood-beeswax',
    excerpt:
      'Simple habits that keep hand-carved walnut boards, spoons, and bowls supple for decades of shared meals.',
    content: `## Let the grain breathe\n\nUnlike sealed plastic laminates, solid orchard-salvaged walnut responds to water, warmth, and seasonal humidity.\n\n### Three simple rules\n- Wipe clean with warm water and a soft linen cloth — never soak or run through a dishwasher.\n- Stand boards on edge to dry evenly on both faces.\n- Once a month, rub a pea-sized drop of beeswax balm along the grain.`,
    featuredImage:
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80',
    author: 'Hannah Lindqvist',
    category: 'Care Guides',
    publishedAt: '2026-09-24T12:00:00Z',
    tags: ['Woodcraft', 'Care Guide', 'Sustainability'],
  },
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Deterministic artisan provenance & craft enrichment for every product card and PDP.
 */
export function getArtisanForProduct(product: Product): ArtisanEnrichment {
  const brandSlug = product.brand?.slug || product.brand?.name || '';
  let maker = MARKETNEST_MAKERS.find(
    (m) => m.id === brandSlug || m.studio.toLowerCase() === (product.brand?.name || '').toLowerCase()
  );

  if (!maker) {
    const idx = hashString(product.id || product.slug || product.name) % MARKETNEST_MAKERS.length;
    maker = MARKETNEST_MAKERS[idx];
  }

  const processTag =
    (product.tags && product.tags[0]) ||
    maker.specialty ||
    (product.category?.name ? `Handcrafted ${product.category.name}` : 'Small-batch handmade');

  const materials =
    product.tags && product.tags.length > 0
      ? product.tags
      : [maker.specialty, 'Small-batch natural materials', 'Plastic-free studio packaging'];

  const aspects: Array<'portrait' | 'landscape' | 'wide' | 'tall'> = ['portrait', 'landscape', 'tall', 'wide'];
  const naturalAspect = aspects[hashString(product.slug || product.name) % aspects.length];

  return {
    maker,
    processTag,
    materials,
    dimensions: 'Individually crafted — slight organic variations in size and tone are expected.',
    careNote: 'Handmade with natural finishes. Gentle hand care preserves the maker’s original surface.',
    customerPhotos: CUSTOMER_REVIEW_PHOTOS,
    naturalAspect,
  };
}

export function getApprovedDemoReviews(productSlug: string): ProductReview[] {
  const found = MARKETNEST_CURATED_PRODUCTS.find((p) => p.slug === productSlug);
  if (found?.reviews && found.reviews.length > 0) return found.reviews;
  return [
    {
      id: `rev-auto-${productSlug}-1`,
      userName: 'Nadia Patel',
      rating: 5,
      title: 'Warm texture and thoughtful maker packaging',
      comment:
        'You can immediately tell this was shaped by hand rather than stamped out in a factory. Arrived nestled in kraft paper with a studio card.',
      verified: true,
      status: 'APPROVED',
      createdAt: '2026-10-12T10:00:00Z',
    },
  ];
}

