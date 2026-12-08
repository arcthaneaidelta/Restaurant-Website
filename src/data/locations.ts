export interface RestaurantLocation {
  slug: string;
  name: string;
  city: string;
  province: string;
  provinceCode: string;
  neighborhood: string;
  address: string;
  postalCode: string;
  phone: string;
  format: 'Flagship Dining Room' | 'Neighborhood Kitchen & Bar' | 'Heritage Corner Room';
  status: 'Open Daily — Illustrative' | 'Seasonal Patio & Dining — Illustrative' | 'Opening Soon — Illustrative';
  coordinates: [number, number];
  heroImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  shortSummary: string;
  diningDescription: string;
  architecturalNote: string;
  hours: {
    days: string;
    time: string;
  }[];
  features: string[];
}

export const LOCATIONS: RestaurantLocation[] = [
  {
    slug: 'toronto',
    name: 'HEARTH & FIELD — Ossington Grove',
    city: 'Toronto',
    province: 'Ontario',
    provinceCode: 'ON',
    neighborhood: 'West Queen West / Ossington District (Illustrative)',
    address: '214 Meadowlark Avenue W (Illustrative Demonstration Address)',
    postalCode: 'M6J 0A1',
    phone: '(416) 555-0148',
    format: 'Flagship Dining Room',
    status: 'Open Daily — Illustrative',
    coordinates: [43.6475, -79.4197],
    heroImage: '/media/images/loc-toronto.jpg',
    gallery: [
      {
        src: '/media/images/loc-toronto.jpg',
        caption: 'Main dining room framed in white oak, limewash plaster, and natural afternoon light.',
      },
      {
        src: '/media/images/signature-dish.jpg',
        caption: 'Illustrative seasonal hearth-roasted plating prepared for shared evening tables.',
      },
      {
        src: '/media/images/gallery-bar.jpg',
        caption: 'Neighborhood bar and low-lit lounge corner designed for unhurried conversation.',
      },
      {
        src: '/media/images/chef-prep.jpg',
        caption: 'Open pass kitchen connecting culinary craft directly to the dining room.',
      },
    ],
    shortSummary:
      'Sun-drenched brick and timber dining room with an open hearth pass and sheltered courtyard seating.',
    diningDescription:
      'Designed as an everyday gathering room for Toronto’s west end, our Ossington Grove location pairs warm reclaimed masonry with quiet acoustics, spacious banquette seating, and an open culinary pass that brings warmth to every season.',
    architecturalNote:
      'Adaptive street-level corner storefront featuring tall divided-light windows, Douglas fir millwork, and an intimate 28-seat seasonal courtyard.',
    hours: [
      { days: 'Monday – Thursday', time: '11:30 AM – 10:00 PM (Illustrative)' },
      { days: 'Friday', time: '11:30 AM – 11:00 PM (Illustrative)' },
      { days: 'Saturday', time: '10:30 AM – 11:00 PM (Illustrative)' },
      { days: 'Sunday', time: '10:30 AM – 9:30 PM (Illustrative)' },
    ],
    features: [
      'Open Hearth Kitchen',
      'Sheltered Courtyard Patio',
      'Private 16-Seat Harvest Table',
      'Step-Free Street Access',
    ],
  },
  {
    slug: 'vancouver',
    name: 'HEARTH & FIELD — Mount Pleasant',
    city: 'Vancouver',
    province: 'British Columbia',
    provinceCode: 'BC',
    neighborhood: 'Mount Pleasant / Main Corridor (Illustrative)',
    address: '1840 Cedarview Boulevard (Illustrative Demonstration Address)',
    postalCode: 'V5T 0B4',
    phone: '(604) 555-0192',
    format: 'Neighborhood Kitchen & Bar',
    status: 'Seasonal Patio & Dining — Illustrative',
    coordinates: [49.2636, -123.1008],
    heroImage: '/media/images/loc-vancouver.jpg',
    gallery: [
      {
        src: '/media/images/loc-vancouver.jpg',
        caption: 'Warm timber ceiling planes and generous window bays looking onto tree-lined streets.',
      },
      {
        src: '/media/images/gallery-plate-1.jpg',
        caption: 'Pacific Northwest inspired seasonal vegetables and coastal pantry preparations (illustrative).',
      },
      {
        src: '/media/images/dining-scene.jpg',
        caption: 'Evening hospitality centered around shared plates and relaxed neighborhood pacing.',
      },
      {
        src: '/media/images/approach-interior.jpg',
        caption: 'Quiet corner booths upholstered in olive wool and natural saddle leather.',
      },
    ],
    shortSummary:
      'Coastal timber interiors, covered year-round rain-garden terrace, and relaxed neighborhood dining.',
    diningDescription:
      'Rooted in Mount Pleasant’s walkable creative corridor, this room celebrates West Coast daylight, cedar joinery, and thoughtful coastal-to-valley seasonal cooking meant for weeknight dinners and weekend brunches alike.',
    architecturalNote:
      'Ground-floor mixed-use storefront with folding glass doors opening onto a heated, cedar-canopied sidewalk terrace.',
    hours: [
      { days: 'Monday – Thursday', time: '11:30 AM – 10:00 PM (Illustrative)' },
      { days: 'Friday – Saturday', time: '11:00 AM – 11:00 PM (Illustrative)' },
      { days: 'Sunday', time: '10:30 AM – 9:30 PM (Illustrative)' },
    ],
    features: [
      'Covered Heated Rain Terrace',
      'Local Grower Pantry Program',
      'Dedicated Bike & Transit Access',
      'Semi-Private Alcove Dining',
    ],
  },
  {
    slug: 'calgary',
    name: 'HEARTH & FIELD — Beltline Commons',
    city: 'Calgary',
    province: 'Alberta',
    provinceCode: 'AB',
    neighborhood: 'Beltline / Victoria Park Edge (Illustrative)',
    address: '620 Prairie Stone Way SW (Illustrative Demonstration Address)',
    postalCode: 'T2R 0C9',
    phone: '(403) 555-0164',
    format: 'Flagship Dining Room',
    status: 'Open Daily — Illustrative',
    coordinates: [51.0407, -114.0719],
    heroImage: '/media/images/loc-calgary.jpg',
    gallery: [
      {
        src: '/media/images/loc-calgary.jpg',
        caption: 'High-ceilinged sandstone and steel dining room warmed by linen drapery and hearth light.',
      },
      {
        src: '/media/images/closing-hearth.jpg',
        caption: 'Evening table settings crafted around tactile ceramics and unpretentious service.',
      },
      {
        src: '/media/images/chef-prep.jpg',
        caption: 'Culinary team preparing prairie grain and hearth-roasted seasonal dishes (illustrative).',
      },
      {
        src: '/media/images/community-table.jpg',
        caption: 'Long communal table hosting neighborhood gatherings and seasonal dinners.',
      },
    ],
    shortSummary:
      'Expansive prairie-stone dining room bringing warmth, wood-fired craft, and generous tables to the Beltline.',
    diningDescription:
      'Our Calgary room balances architectural clarity with genuine foothills warmth—offering deep booths for winter evenings, sunlit lunch tables, and a welcoming lounge bar built for neighbors and visiting guests.',
    architecturalNote:
      'Restored brick-and-sandstone commercial bay featuring 15-foot ceilings, custom acoustic wood baffling, and dedicated adjacent guest parking.',
    hours: [
      { days: 'Monday – Thursday', time: '11:30 AM – 10:00 PM (Illustrative)' },
      { days: 'Friday – Saturday', time: '11:30 AM – 11:00 PM (Illustrative)' },
      { days: 'Sunday', time: '11:00 AM – 9:30 PM (Illustrative)' },
    ],
    features: [
      'Central Hearth & Lounge Bar',
      '20-Guest Private Dining Room',
      'Adjacent Evening Guest Parking',
      'Weekend Midday Service',
    ],
  },
  {
    slug: 'ottawa',
    name: 'HEARTH & FIELD — Glebe Canal',
    city: 'Ottawa',
    province: 'Ontario',
    provinceCode: 'ON',
    neighborhood: 'The Glebe / Bank Corridor (Illustrative)',
    address: '892 Rideau Elm Street (Illustrative Demonstration Address)',
    postalCode: 'K1S 0E2',
    phone: '(613) 555-0137',
    format: 'Heritage Corner Room',
    status: 'Open Daily — Illustrative',
    coordinates: [45.4015, -75.6875],
    heroImage: '/media/images/loc-ottawa.jpg',
    gallery: [
      {
        src: '/media/images/loc-ottawa.jpg',
        caption: 'Intimate heritage storefront dining room overlooking neighborhood street life.',
      },
      {
        src: '/media/images/about-ingredients.jpg',
        caption: 'Seasonal produce and Ottawa Valley pantry inspirations (illustrative).',
      },
      {
        src: '/media/images/franchise-room.jpg',
        caption: 'Daylight dining alcove tailored for business lunches and family celebrations.',
      },
      {
        src: '/media/images/gallery-bar.jpg',
        caption: 'Compact craft beverage bar highlighting Canadian non-alcoholic and regional selections.',
      },
    ],
    shortSummary:
      'Intimate heritage corner restaurant steps from canal pathways, built for family dinners and midday meetings.',
    diningDescription:
      'Set along a walkable tree-lined avenue in Ottawa, Glebe Canal blends historic masonry proportions with soft contemporary lighting, attentive service, and menus that shift naturally with the Ontario harvest calendar.',
    architecturalNote:
      'Two-exposure heritage commercial corner with wraparound casement windows and a quiet 40-seat garden terrace.',
    hours: [
      { days: 'Monday – Thursday', time: '11:30 AM – 9:30 PM (Illustrative)' },
      { days: 'Friday – Saturday', time: '11:30 AM – 10:30 PM (Illustrative)' },
      { days: 'Sunday', time: '10:30 AM – 9:00 PM (Illustrative)' },
    ],
    features: [
      'Heritage Corner Storefront',
      'Garden Sidewalk Terrace',
      'Family & Group Friendly Seating',
      'Walkable Canal Proximity',
    ],
  },
  {
    slug: 'montreal',
    name: 'HEARTH & FIELD — Mile End Atelier',
    city: 'Montreal',
    province: 'Quebec',
    provinceCode: 'QC',
    neighborhood: 'Mile End / Laurier West Edge (Illustrative)',
    address: '435 Rue des Érables Ouest (Illustrative Demonstration Address)',
    postalCode: 'H2V 0A8',
    phone: '(514) 555-0176',
    format: 'Heritage Corner Room',
    status: 'Opening Soon — Illustrative',
    coordinates: [45.5229, -73.5994],
    heroImage: '/media/images/loc-montreal.jpg',
    gallery: [
      {
        src: '/media/images/loc-montreal.jpg',
        caption: 'Warm bistro-scale dining room combining limestone textures with contemporary millwork.',
      },
      {
        src: '/media/images/signature-dish.jpg',
        caption: 'Illustrative seasonal culinary development celebrating regional growers.',
      },
      {
        src: '/media/images/dining-scene.jpg',
        caption: 'Convivial neighborhood table layout designed for lingering evenings.',
      },
    ],
    shortSummary:
      'Upcoming Montreal neighborhood dining room pairing classic stone storefronts with contemporary seasonal hospitality.',
    diningDescription:
      'Currently in illustrative development as part of our Quebec expansion roadmap, Mile End Atelier brings HEARTH & FIELD’s calm architectural palette into conversation with Montreal’s vibrant neighborhood dining culture.',
    architecturalNote:
      'Greystone street-level space undergoing interior millwork completion ahead of illustrative seasonal opening.',
    hours: [
      { days: 'Planned Service', time: 'Tuesday – Sunday, Lunch & Dinner (Illustrative Development)' },
    ],
    features: [
      'Upcoming Quebec Location (Illustrative)',
      'Bilingual Guest Hospitality',
      'Summer Rue-Side Terrasse',
      'Open Pastry & Hearth Counter',
    ],
  },
  {
    slug: 'halifax',
    name: 'HEARTH & FIELD — South End Harbour',
    city: 'Halifax',
    province: 'Nova Scotia',
    provinceCode: 'NS',
    neighborhood: 'South End / Waterfront District (Illustrative)',
    address: '128 Harbourstone Lane (Illustrative Demonstration Address)',
    postalCode: 'B3J 0B2',
    phone: '(902) 555-0123',
    format: 'Neighborhood Kitchen & Bar',
    status: 'Opening Soon — Illustrative',
    coordinates: [44.6426, -63.5724],
    heroImage: '/media/images/loc-halifax.jpg',
    gallery: [
      {
        src: '/media/images/loc-halifax.jpg',
        caption: 'Maritime daylight interior framed in weathered oak, warm brass, and linen.',
      },
      {
        src: '/media/images/gallery-plate-1.jpg',
        caption: 'Illustrative Atlantic seasonal menu concepts focused on coastal freshness.',
      },
      {
        src: '/media/images/community-harvest.jpg',
        caption: 'Designed to host local community tables and regional grower collaborations.',
      },
    ],
    shortSummary:
      'Atlantic Canada expansion concept bringing warm coastal materiality and year-round neighborhood hospitality.',
    diningDescription:
      'Representing our illustrative Atlantic growth corridor, South End Harbour is envisioned as a welcoming port-city room where neighbours gather through crisp maritime winters and bright harbour summers.',
    architecturalNote:
      'Harbour-adjacent mixed-use ground floor featuring deep window seats and protected courtyard entry.',
    hours: [
      { days: 'Planned Service', time: 'Daily Midday & Evening Dining (Illustrative Development)' },
    ],
    features: [
      'Upcoming Atlantic Location (Illustrative)',
      'Harbour Walk Proximity',
      'Private Community Room',
      'Accessible Ground-Level Entry',
    ],
  },
];
