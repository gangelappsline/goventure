export const NAV_LINKS = [
  { id: 'about', label: 'About Us', hash: '#about' },
  { id: 'services', label: 'Services', hash: '#services' },
  { id: 'packages', label: 'Packages', hash: '#packages' },
  { id: 'advantages', label: 'Why GoVenture', hash: '#advantages' },
  { id: 'deals', label: 'Deals', hash: '#deals' },
  { id: 'faq', label: 'FAQ', hash: '#faq' },
];

export const SECTION_IDS = [
  'hero',
  'about',
  'services',
  'packages',
  'advantages',
  'policies',
  'deals',
  'process',
  'faq',
];

export const PACKAGES = [
  {
    slug: 'limitless',
    badge: 'Package 1 · Adventure',
    badgeVariant: 'orange',
    duration: '8 days / 7 nights',
    days: 8,
    nights: 7,
    title: 'LIMITLESS: Patagonia & Glaciers',
    shortTitle: 'Limitless · Patagonia',
    location: 'El Calafate & Torres del Paine (Argentina / Chile)',
    image: '/images/package-patagonia.webp',
    imageAlt: 'Granite peaks and turquoise glacial lake in Patagonia',
    idealFor: 'Active explorers, backpackers, and thrill-seekers with zero limits.',
    includes:
      'International & domestic flights, 7 nights in mountain eco-lodges, breakfasts & dinners, 4x4 transfers, ice-trekking gear, and adventure insurance.',
    excludes: 'Gratuities, alcoholic beverages, and personal expenses.',
    activities:
      'Perito Moreno glacier hike, Torres del Paine W-Circuit, iceberg kayaking, and Andean condor spotting.',
    priceLabel: 'From',
    priceDisplay: '$1,890 USD',
    priceAdult: 1890,
    priceChild: null,
    earlyBirdEligible: true,
    cta: 'Quote my Limitless trip',
    tagline: 'Unrestricted adventure at the edge of the world.',
    highlights: [
      'Perito Moreno mini-trekking with certified glaciologists',
      'Base of the Towers & W-Circuit scenic segments',
      'Boutique mountain eco-lodges with panoramic views',
      'Small groups of max 10 explorers or 100% private guiding',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in El Calafate', description: 'Private 4x4 airport pickup, eco-lodge check-in, and welcome Patagonian dinner facing Lago Argentino.' },
      { day: 'Day 2', title: 'Perito Moreno Glacier Trek', description: 'Full ice-trekking excursion with crampons and all technical gear across the ancient blue ice of Perito Moreno.' },
      { day: 'Day 3', title: 'Iceberg Kayaking & Estancia', description: 'Paddle among floating icebergs in the morning and enjoy a traditional lamb asado at a working Patagonian ranch.' },
      { day: 'Day 4', title: 'Cross into Chile · Puerto Natales', description: 'Scenic 4x4 border crossing into Chile with condor-viewpoint stops and waterfront lodge check-in.' },
      { day: 'Day 5', title: 'Torres del Paine W-Circuit', description: 'Guided trek along the most dramatic granite towers, glacial valleys, and turquoise lakes of the national park.' },
      { day: 'Day 6', title: 'Grey Glacier Navigation', description: 'Catamaran sailing up to the towering walls of Grey Glacier followed by an afternoon at leisure.' },
      { day: 'Day 7', title: 'Return to El Calafate', description: 'Relaxed scenic drive back to Argentina, souvenir stop in town, and farewell chef-led dinner.' },
      { day: 'Day 8', title: 'Flight Home', description: 'Private transfer to the airport with digital boarding passes ready in your GoVenture app.' },
    ],
  },
  {
    slug: 'family',
    badge: 'Package 2 · Family',
    badgeVariant: 'sky',
    duration: '7 days / 6 nights',
    days: 7,
    nights: 6,
    title: 'FAMILY: Pura Vida Costa Rica',
    shortTitle: 'Family · Costa Rica',
    location: 'Arenal, Guanacaste & Manuel Antonio, Costa Rica',
    image: '/images/package-family.webp',
    imageAlt: 'Happy family walking along a sunny tropical beach in Costa Rica',
    idealFor: 'Families with kids ages 4–16 and multi-generational getaways.',
    includes:
      'Round-trip flights, 6 nights in family resorts with connecting rooms, all-inclusive meals, private van with child seats, and medical coverage.',
    forKids: 'Guided rainforest treasure hunt, bean-to-bar chocolate workshop, and calm-bay snorkeling.',
    forAdults: 'Arenal volcano hanging bridges, mineral hot springs, and sunset catamaran cruise.',
    priceLabel: 'Adult / Child',
    priceDisplay: '$1,450 / $980 USD',
    priceAdult: 1450,
    priceChild: 980,
    earlyBirdEligible: false,
    cta: 'Build our family plan',
    tagline: 'Stress-free jungle thrills and beach days for every generation.',
    highlights: [
      'Connecting family suites & pre-installed child car seats',
      'Kid-friendly naturalist guides in every national park',
      'All-inclusive dining with flexible kids’ menus',
      'Private sunset catamaran with calm-bay snorkeling',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Bienvenidos to Costa Rica', description: 'Meet your private driver at San José or Liberia airport—car seats ready—and settle into your Arenal volcano resort.' },
      { day: 'Day 2', title: 'Hanging Bridges & Hot Springs', description: 'Walk Arenal’s canopy bridges spotting toucans and sloths, then unwind in natural mineral hot springs.' },
      { day: 'Day 3', title: 'Rainforest Treasure Hunt & Chocolate', description: 'A hands-on rainforest scavenger hunt for kids followed by a bean-to-bar chocolate workshop for the whole family.' },
      { day: 'Day 4', title: 'Pacific Coast · Guanacaste', description: 'Private van transfer to your all-inclusive beachfront resort with connecting rooms and afternoon pool time.' },
      { day: 'Day 5', title: 'Sunset Catamaran & Snorkeling', description: 'Sail calm Pacific bays with life jackets for all sizes, snorkel over tropical reefs, and toast the sunset.' },
      { day: 'Day 6', title: 'Manuel Antonio Wildlife Day', description: 'Easy guided coastal trail to see monkeys and three-toed sloths, with free beach time on white sand.' },
      { day: 'Day 7', title: 'Pura Vida Departure', description: 'Relaxed breakfast and private transfer back to the airport with plenty of buffer time for families.' },
    ],
  },
  {
    slug: 'couples',
    badge: 'Package 3 · Couples',
    badgeVariant: 'orange',
    duration: '6 days / 5 nights',
    days: 6,
    nights: 5,
    title: 'COUPLES: Santorini Sunsets',
    shortTitle: 'Couples · Santorini',
    location: 'Santorini & Milos, Greek Islands',
    image: '/images/package-santorini.webp',
    imageAlt: 'Couple enjoying a golden sunset over the Aegean Sea in Santorini',
    idealFor: 'Honeymoons, anniversaries, and unhurried romantic escapes.',
    includes:
      'Flights, first-class high-speed ferries, 5 nights in a cliffside boutique suite with private plunge pool, terrace breakfasts, and VIP transfers.',
    romanticExperiences:
      'Private starlight dinner in Oia, private catamaran sail, volcanic wine tasting, and a pro couple photoshoot.',
    priceLabel: 'Per person',
    priceDisplay: '$2,250 USD',
    priceAdult: 2250,
    priceChild: null,
    earlyBirdEligible: true,
    cta: 'Design our couples trip',
    tagline: 'Cliffside suites, volcanic wines, and Aegean sunsets made for two.',
    highlights: [
      'Caldera-view suite with heated private plunge pool',
      'Private starlight dinner overlooking Oia',
      'Golden-hour private catamaran sail in the caldera',
      'Professional 1-hour couple photoshoot at blue domes',
    ],
    itinerary: [
      { day: 'Day 1', title: 'VIP Arrival in Santorini', description: 'Fast-track airport greeting, luxury transfer to your cliffside suite in Imerovigli, and chilled Assyrtiko on arrival.' },
      { day: 'Day 2', title: 'Oia Blue Domes & Starlight Dinner', description: 'Golden-hour photoshoot through Oia’s iconic lanes followed by a private candlelit terrace dinner under the stars.' },
      { day: 'Day 3', title: 'Private Caldera Catamaran', description: 'Sail past Red Beach and volcanic hot springs with a freshly prepared seafood lunch and champagne sunset toast.' },
      { day: 'Day 4', title: 'First-Class Ferry to Milos', description: 'High-speed ferry in business class to Milos, VIP port pickup, and seaside boutique suite check-in.' },
      { day: 'Day 5', title: 'Sarakiniko & Volcanic Wine Tasting', description: 'Morning swim at lunar-white Sarakiniko rocks, then return to Santorini for a private volcanic vineyard tasting.' },
      { day: 'Day 6', title: 'Farewell Aegean Breakfast', description: 'Slow terrace breakfast over the caldera and VIP transfer to Santorini airport for your flight home.' },
    ],
  },
];

export const SERVICES = [
  {
    icon: 'luggage',
    tone: 'primary',
    title: 'All-Inclusive Packages',
    description:
      'Round-trip flights, vetted stays, private transfers, and signature tours bundled into one clear rate.',
  },
  {
    icon: 'person_pin_circle',
    tone: 'secondary',
    title: '1-on-1 Travel Advisory',
    description:
      'A dedicated trip designer tailors every day to your pace, interests, and budget.',
  },
  {
    icon: 'bolt',
    tone: 'primary',
    title: '100% Online Instant Booking',
    description:
      'Quote, reserve, and receive your boarding passes and digital vouchers in minutes from any device.',
  },
  {
    icon: 'support_agent',
    tone: 'secondary',
    title: '24/7 On-Trip Concierge',
    description:
      'Direct WhatsApp & in-app line with under-5-minute response times for any flight or schedule change.',
  },
  {
    icon: 'health_and_safety',
    tone: 'primary',
    title: 'Travel Insurance & Protection',
    description:
      'International medical coverage, baggage protection, and flexible cancellation built into every trip.',
  },
  {
    icon: 'tune',
    tone: 'secondary',
    title: 'Flexible Itineraries',
    description:
      'Add extra nights, upgrade your room tier, or swap excursions before or during your journey.',
  },
];

export const ADVANTAGES = [
  {
    icon: 'forum',
    title: '24/7 Human Co-Pilot',
    description:
      'Instant WhatsApp & in-app support from real travel specialists—never endless automated bots.',
  },
  {
    icon: 'price_check',
    title: 'Locked Final Price',
    description:
      'Every quote includes airport taxes and hotel fees from the very first click. Zero checkout surprises.',
  },
  {
    icon: 'verified',
    title: 'Vetted Local Partners',
    description:
      'We personally inspect every boutique hotel and tour operator to guarantee authentic quality.',
  },
  {
    icon: 'eco',
    title: 'Carbon-Offset Flights',
    description:
      'Every booking funds verified reforestation projects across Latin America and coastal reserves.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '“We booked the Limitless Patagonia trip and it blew us away. When high winds closed a trail, our GoVenture specialist rebooked us onto a private glacier boat in under 20 minutes.”',
    name: 'Liam Henderson',
    trip: 'Patagonia · Limitless Package',
  },
  {
    quote:
      '“Traveling with two young kids used to stress me out, but GoVenture thought of everything—car seats ready at pickup, connecting suites, and tours our kids still talk about.”',
    name: 'Rachel & Daniel Brooks',
    trip: 'Costa Rica · Family Package',
  },
  {
    quote:
      '“Our Santorini honeymoon felt effortless from start to finish. The private Oia dinner and sunset catamaran were pure magic, and reserving online with a 25% deposit made it so easy.”',
    name: 'Claire & Ethan Bennett',
    trip: 'Santorini · Couples Package',
  },
];

export const PAYMENT_METHODS = [
  { icon: 'credit_card', tone: 'primary', text: 'Visa, Mastercard & Amex (0% APR monthly plans)' },
  { icon: 'account_balance', tone: 'primary', text: 'Instant bank / ACH wire transfer with zero fees' },
  { icon: 'payments', tone: 'primary', text: 'PayPal & 256-bit SSL encrypted checkout links' },
  { icon: 'lock_open', tone: 'secondary', text: 'Lock your trip with 25% down; pay balance 20 days prior' },
];

export const CANCELLATION_ROWS = [
  {
    window: '30+ days before departure',
    refund: '100% full refund',
    change: 'Free (airline fare diff. only)',
  },
  {
    window: '15 to 29 days before',
    refund: '75% refund or 100% GoVenture credit',
    change: '1 free date change',
  },
  {
    window: 'Under 14 days',
    refund: '50% GoVenture credit (valid 12 months)',
    change: 'Per airline policy',
  },
];

export const DEALS = [
  {
    code: 'EARLY15',
    badge: 'Up to 15% OFF',
    badgeVariant: 'orange',
    title: 'Early Bird Booking',
    description:
      'Save 15% instantly on Limitless and Couples packages when you book at least 60 days ahead. Cannot be combined with other offers.',
    validity: 'Valid through 12/31/2026',
  },
  {
    code: 'CLICKGO150',
    badge: '$150 USD Bonus',
    badgeVariant: 'sky',
    title: 'Click Discount (Online Checkout)',
    description:
      'Complete your 100% online booking in a single session and receive $150 USD instant credit toward excursions or suite upgrades.',
    validity: 'Valid all month',
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: '1. Click',
    description: 'Start your online quote in seconds from any device.',
  },
  {
    step: 2,
    title: '2. Pick destination',
    description: 'Pick your package, dates, and custom experiences.',
  },
  {
    step: 3,
    title: '3. Pay securely',
    description: 'Reserve with 25% down or 0% APR monthly installments.',
  },
  {
    step: 4,
    title: '4. Get your itinerary',
    description: 'Receive instant tickets and vouchers inside our app.',
  },
  {
    step: 5,
    title: '5. Travel!',
    description: 'Explore with 24/7 Click Guarantee protection.',
  },
];

export const FAQS = [
  {
    question: '1. Do listed prices already include flights and taxes?',
    answer:
      'Yes. Base rates include round-trip flights from major hubs, airport taxes, and hotel fees. Zero surprise charges at checkout.',
  },
  {
    question: '2. How does the 1-Hour Click Guarantee work if my flight is canceled?',
    answer:
      'The moment an airline announces a cancellation or major delay, our team rebooks your next connection and updates your transfers and hotel check-in inside the app within 60 minutes.',
  },
  {
    question: '3. Can I customize travel dates or add extra nights?',
    answer:
      'Absolutely. Every package is 100% customizable online—you can extend your stay, upgrade room categories, or add extra excursions before confirming.',
  },
  {
    question: '4. How much is required to reserve my trip today?',
    answer:
      'You can lock in your spot and rate with just 25% down and pay the remaining balance up to 20 days prior to departure.',
  },
  {
    question: '5. Is online payment on the GoVenture website secure?',
    answer:
      'Yes. All transactions run through PCI-DSS Level 1 gateways with 256-bit SSL encryption and 3D Secure verification.',
  },
  {
    question: '6. Is travel insurance included in all packages?',
    answer:
      'Yes. Every traveler receives international medical assistance, baggage delay protection, and 24/7 emergency hotline access.',
  },
  {
    question: '7. Do I need a visa or special vaccinations?',
    answer:
      'Requirements depend on your passport and destination. Your GoVenture advisor verifies up-to-date entry rules before issuing any ticket.',
  },
  {
    question: '8. Can I travel solo on the Limitless package?',
    answer:
      'Yes! You can travel completely solo with private guides or join a small group of up to 10 like-minded explorers.',
  },
];
