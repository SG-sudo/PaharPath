import darjeelingTea from '../assets/darjeeling-tea.jpg';
import toyTrain from '../assets/toy-train.jpg';
import teestaRiver from '../assets/teesta-river.jpg';
import sandakphuTrek from '../assets/sandakphu-trek.jpg';
import gorumaraDooars from '../assets/gorumara-dooars.jpg';
import mirikLake from '../assets/mirik-lake.jpg';
import kalimpongMonastery from '../assets/kalimpong-monastery.jpg';
import buxaJayanti from '../assets/buxa-jayanti.jpg';
import sittongOranges from '../assets/sittong-oranges.jpg';
import lolegaonCanopy from '../assets/lolegaon-canopy.jpg';

export const HERO_COLLAGE = [
  {
    id: 'darjeeling-sunrise',
    image: darjeelingTea,
    title: 'Darjeeling Tea Estates',
    subtitle: 'Golden Kanchenjunga mornings',
    destinationId: 'darjeeling',
    className: 'h-[230px] sm:h-[260px] lg:h-[300px] lg:mt-14',
  },
  {
    id: 'toy-train',
    image: toyTrain,
    title: 'Himalayan Toy Train',
    subtitle: 'UNESCO heritage steam ride',
    destinationId: 'darjeeling',
    className: 'h-[260px] sm:h-[300px] lg:h-[330px] lg:mt-3',
  },
  {
    id: 'teesta-kayak',
    image: teestaRiver,
    title: 'Teesta River Gorge',
    subtitle: 'Emerald waters & rafting',
    destinationId: 'kalimpong',
    className: 'h-[225px] sm:h-[255px] lg:h-[285px] lg:mt-16',
  },
  {
    id: 'gorumara-wild',
    image: gorumaraDooars,
    title: 'Gorumara & Dooars',
    subtitle: 'Misty sal forest safaris',
    destinationId: 'dooars',
    className: 'h-[255px] sm:h-[295px] lg:h-[325px] lg:mt-4',
  },
  {
    id: 'mirik-lake',
    image: mirikLake,
    title: 'Mirik Sumendu Lake',
    subtitle: 'Pine-lined calm waters',
    destinationId: 'mirik',
    className: 'h-[245px] sm:h-[280px] lg:h-[310px] lg:mt-12',
  },
  {
    id: 'sandakphu-peak',
    image: sandakphuTrek,
    title: 'Sandakphu Ridge',
    subtitle: 'Sleeping Buddha at 11,930 ft',
    destinationId: 'sandakphu',
    className: 'h-[260px] sm:h-[295px] lg:h-[330px] lg:mt-2',
  },
];

export const TRUST_PARTNERS = [
  'Darjeeling Homestays',
  'WBTDCL Verified',
  'NJP & IXB Transfers',
  'Gorumara Jeep Safari',
  'Sandakphu Trekkers',
  'Himalayan Heritage',
  'Buxa Eco Camps',
  'IRCTC Rail Connect',
];

export const DESTINATION_REGIONS = [
  { id: 'all', label: 'All Places' },
  { id: 'hills', label: 'Queen of Hills' },
  { id: 'dooars', label: 'Dooars & Wildlife' },
  { id: 'offbeat', label: 'Offbeat Villages' },
  { id: 'trek', label: 'High-Altitude Treks' },
];

export const DESTINATIONS = [
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    tagline: 'Tea gardens, Tiger Hill sunrise & the heritage Toy Train',
    region: 'hills',
    altitude: '6,700 ft',
    distanceFromNJP: '70 km · 2.5–3 hrs',
    bestSeason: 'Oct – May',
    startingPrice: 9499,
    rating: 4.9,
    reviews: 642,
    image: darjeelingTea,
    secondaryImage: toyTrain,
    highlights: [
      'Tiger Hill sunrise over Mt. Kanchenjunga',
      'UNESCO Darjeeling Himalayan Railway Joy Ride',
      'Happy Valley Tea Estate tasting & walk',
      'Batasia Loop, Peace Pagoda & Mall Road',
    ],
    idealFor: 'Families, Couples, First-timers',
    description:
      'Perched on the Lesser Himalayas, Darjeeling charms Indian travelers with rolling emerald tea estates, colonial-era bakeries like Glenary’s, misty Toy Train curves, and unforgettable golden sunrises over the third-highest peak on earth.',
  },
  {
    id: 'dooars',
    name: 'Dooars & Gorumara',
    tagline: 'Wild elephants, rhino sightings & lush emerald tea plains',
    region: 'dooars',
    altitude: '540 ft',
    distanceFromNJP: '68 km · 2 hrs',
    bestSeason: 'Oct – Mar',
    startingPrice: 8299,
    rating: 4.8,
    reviews: 418,
    image: gorumaraDooars,
    highlights: [
      'Open jeep safari at Gorumara & Jaldapara',
      'Jatraprasad & Medla watchtower sightings',
      'Murti river bank sunset picnics',
      'Samsing, Suntalekhola & Bindu border drive',
    ],
    idealFor: 'Families, Wildlife Lovers, Senior Citizens',
    description:
      'Stretching along the Himalayan foothills, Dooars blends thrilling one-horned rhino and wild elephant safaris with tranquil riverside eco-resorts, ancient sal forests, and endless green tea gardens.',
  },
  {
    id: 'sandakphu',
    name: 'Sandakphu & Phalut',
    tagline: 'Bengal’s highest peak with views of Everest & Kanchenjunga',
    region: 'trek',
    altitude: '11,930 ft',
    distanceFromNJP: '105 km to Manebhanjan',
    bestSeason: 'Apr – May, Oct – Dec',
    startingPrice: 12999,
    rating: 4.9,
    reviews: 289,
    image: sandakphuTrek,
    highlights: [
      'Panoramic Sleeping Buddha mountain skyline',
      'Four 8,000m peaks visible in one frame',
      'Iconic Land Rover ride or guided ridge trek',
      'Rhododendron blooms & cozy trekkers’ lodges',
    ],
    idealFor: 'Adventure Seekers, Photographers, Friends',
    description:
      'Walk or ride along the Indo-Nepal Singalila ridge where Everest, Lhotse, Makalu, and Kanchenjunga line the horizon together at dawn. Ideal for both seasoned trekkers and vintage 4x4 Land Rover explorers.',
  },
  {
    id: 'kalimpong',
    name: 'Kalimpong',
    tagline: 'Peaceful monasteries, orchid nurseries & Teesta viewpoints',
    region: 'hills',
    altitude: '4,100 ft',
    distanceFromNJP: '74 km · 2.5 hrs',
    bestSeason: 'Year-round',
    startingPrice: 7999,
    rating: 4.7,
    reviews: 312,
    image: kalimpongMonastery,
    secondaryImage: teestaRiver,
    highlights: [
      'Zang Dhok Palri & Durpin Dara Monastery',
      'Deolo Hill paragliding & valley views',
      'Teesta River white-water rafting stretch',
      'Pine View cactus nursery & Morgan House',
    ],
    idealFor: 'Couples, Families, Slow Travelers',
    description:
      'Quieter and sunnier than Darjeeling, Kalimpong offers sweeping views of the winding Teesta river gorge, centuries-old Tibetan monasteries, artisanal cheese, and serene hillside bungalows.',
  },
  {
    id: 'mirik',
    name: 'Mirik',
    tagline: 'Misty Sumendu Lake, orange orchards & pine forest walks',
    region: 'hills',
    altitude: '4,900 ft',
    distanceFromNJP: '52 km · 2 hrs',
    bestSeason: 'Sep – May',
    startingPrice: 6499,
    rating: 4.7,
    reviews: 245,
    image: mirikLake,
    highlights: [
      'Shikara boating on calm Sumendu Lake',
      'Indreni Pull arched footbridge stroll',
      'Gopaldhara & Thurbo high-grown tea gardens',
      'Pashupati Indo-Nepal border market stop',
    ],
    idealFor: 'Weekend Trips, Couples, Families',
    description:
      'A gentle two-hour drive from Bagdogra Airport leads to Mirik’s serene cedar-fringed lake, sunlit tea ridges, and cozy hillside cafés — the easiest quick Himalayan refresh from Kolkata or Delhi.',
  },
  {
    id: 'buxa',
    name: 'Buxa & Jayanti',
    tagline: 'Crystal riverbeds, historic hill fort & untouched tiger reserve',
    region: 'dooars',
    altitude: '2,800 ft',
    distanceFromNJP: '165 km · 4.5 hrs',
    bestSeason: 'Oct – Apr',
    startingPrice: 8999,
    rating: 4.8,
    reviews: 194,
    image: buxaJayanti,
    highlights: [
      'White-pebble Jayanti riverbed sunrise',
      'Short forest hike to historic Buxa Fort',
      'Raimatang & Rajabhatkhawa jungle trails',
      'Hornbill & rare butterfly spotting',
    ],
    idealFor: 'Nature Lovers, Photographers, Offbeat Explorers',
    description:
      'Tucked against the Bhutan border, Jayanti and Buxa Tiger Reserve feel wonderfully unhurried — mist-wrapped limestone hills, crystal-clear mountain streams, and deeply atmospheric jungle stays.',
  },
  {
    id: 'sittong',
    name: 'Sittong Orange Village',
    tagline: 'Glowing orange orchards, wooden homestays & starry skies',
    region: 'offbeat',
    altitude: '4,000 ft',
    distanceFromNJP: '54 km · 2 hrs',
    bestSeason: 'Nov – Feb (Oranges)',
    startingPrice: 6999,
    rating: 4.9,
    reviews: 176,
    image: sittongOranges,
    highlights: [
      'Harvest-season orange orchard walks',
      'Ahaldara 360° Kanchenjunga sunrise point',
      'Namthing Pokhri Himalayan salamander lake',
      'Warm Lepcha home-cooked organic meals',
    ],
    idealFor: 'Offbeat Travelers, Couples, Workations',
    description:
      'Every winter, Sittong’s terraced slopes turn vivid tangerine with thousands of fresh Darjeeling oranges. Wake up to home-brewed tea, birdsong, and uninterrupted Himalayan panoramas.',
  },
  {
    id: 'lava-lolegaon',
    name: 'Lava, Lolegaon & Rishyap',
    tagline: 'Hanging canopy forest walks & cloud-level village dawns',
    region: 'offbeat',
    altitude: '7,200 ft',
    distanceFromNJP: '105 km · 3.5 hrs',
    bestSeason: 'Oct – May',
    startingPrice: 9299,
    rating: 4.8,
    reviews: 208,
    image: lolegaonCanopy,
    highlights: [
      'Iconic Lolegaon Hanging Canopy Walkway',
      'Jhandi Dara sunrise over floating clouds',
      'Lava Monastery & Neora Valley forest edge',
      'Quiet bonfire evenings in Rishyap cottages',
    ],
    idealFor: 'Couples, Families, Peace Seekers',
    description:
      'Deep pine forests drape this classic Kalimpong offbeat triangle. Stroll across misty treetop bridges in Lolegaon, sip warm butter tea in Lava, and watch the clouds drift past your Rishyap balcony.',
  },
];

export const PACKAGE_CATEGORIES = [
  { id: 'all', label: 'All Packages' },
  { id: 'family', label: 'Family' },
  { id: 'honeymoon', label: 'Honeymoon' },
  { id: 'adventure', label: 'Adventure & Trek' },
  { id: 'offbeat', label: 'Offbeat' },
  { id: 'wildlife', label: 'Wildlife Safari' },
  { id: 'weekend', label: 'Weekend' },
];

export const PACKAGES = [
  {
    id: 'darjeeling-classic',
    title: 'Darjeeling, Mirik & Tea Trails',
    slug: 'darjeeling-mirik-classic',
    category: 'family',
    destinations: ['Darjeeling', 'Mirik'],
    duration: '4 Days / 3 Nights',
    nights: 3,
    pricePerPerson: 11499,
    originalPrice: 13999,
    rating: 4.9,
    reviews: 328,
    badge: 'Bestseller',
    pickup: 'NJP Station / Bagdogra (IXB)',
    stayType: '3★ Heritage / Boutique Hotel',
    mealPlan: 'MAP (Breakfast + Dinner)',
    image: darjeelingTea,
    inclusions: ['NJP/IXB Cab', 'Toy Train Assistance', 'Breakfast & Dinner', 'All Sightseeing'],
    exclusions: ['Airfare / Train tickets', 'Toy Train ticket fee (optional add-on)', 'Personal expenses & lunches'],
    nextBatch: 'Every Friday & Daily Private',
    itinerary: [
      {
        day: 1,
        title: 'Arrive at NJP / Bagdogra → Scenic Drive to Darjeeling via Mirik',
        summary:
          'Meet our local driver at NJP or IXB. Wind uphill past Kurseong’s tea gardens, pause at Mirik Sumendu Lake for boating and momos, and check in to your Darjeeling hillside hotel by evening.',
      },
      {
        day: 2,
        title: 'Tiger Hill Sunrise, Toy Train & Heritage Darjeeling',
        summary:
          'Early 4 AM drive to Tiger Hill for first light on Kanchenjunga. Visit Ghoom Monastery and Batasia Loop, enjoy breakfast, then explore Himalayan Mountaineering Institute, Zoo, Japanese Temple, and Happy Valley Tea Estate.',
      },
      {
        day: 3,
        title: 'Darjeeling Mall Road Leisure & Offbeat Rock Garden',
        summary:
          'Optional morning Darjeeling Himalayan Railway Joy Ride (steam/diesel). Afternoon trip to Rock Garden & Ganga Maya Park, followed by free evening at Mall Road, Chowrasta & Glenary’s bakery.',
      },
      {
        day: 4,
        title: 'Morning Tea Walk & Drop to NJP / Bagdogra',
        summary:
          'Leisurely breakfast with fresh Darjeeling first-flush tea. Scenic return descent via Rohini Road with tea-buying stops before reaching NJP or IXB comfortably on time.',
      },
    ],
  },
  {
    id: 'dooars-wildlife-escape',
    title: 'Gorumara, Murti & Samsing Safari',
    slug: 'dooars-gorumara-wildlife',
    category: 'wildlife',
    destinations: ['Dooars & Gorumara'],
    duration: '3 Days / 2 Nights',
    nights: 2,
    pricePerPerson: 8999,
    originalPrice: 10999,
    rating: 4.8,
    reviews: 214,
    badge: 'Family Favourite',
    pickup: 'NJP Station / Bagdogra (IXB)',
    stayType: 'Riverside Eco-Resort',
    mealPlan: 'AP (All Meals Included)',
    image: gorumaraDooars,
    inclusions: ['1 Open Jeep Safari', 'All 3 Daily Meals', 'AC Private Vehicle', 'Forest Permits'],
    exclusions: ['Camera/video entry fee', 'Optional 2nd safari', 'Personal tips & beverages'],
    nextBatch: 'Daily Private Departures',
    itinerary: [
      {
        day: 1,
        title: 'NJP / IXB → Coronation Bridge → Murti Riverside Resort',
        summary:
          'Drive past Mahananda Sanctuary and the iconic Sevoke Coronation Bridge. Check into your tranquil riverside resort in Lataguri/Murti and unwind with evening tribal dance & tea.',
      },
      {
        day: 2,
        title: 'Gorumara Jeep Safari + Samsing, Suntalekhola & Rocky Island',
        summary:
          'Dawn open-jeep safari inside Gorumara National Park for rhinos, gaur, peacocks, and wild elephants. After lunch, visit misty tea estates of Samsing, Suntalekhola hanging bridge, and Rocky Island.',
      },
      {
        day: 3,
        title: 'Chapramari Watchtower View & Return Transfer',
        summary:
          'Optional morning bird-watching walk beside the Murti river before breakfast. Smooth drive back to NJP/IXB with tea-garden photography stops.',
      },
    ],
  },
  {
    id: 'sandakphu-ridge-expedition',
    title: 'Sandakphu & Sleeping Buddha Trek',
    slug: 'sandakphu-ridge-trek',
    category: 'adventure',
    destinations: ['Sandakphu & Phalut'],
    duration: '6 Days / 5 Nights',
    nights: 5,
    pricePerPerson: 13999,
    originalPrice: 16499,
    rating: 4.9,
    reviews: 187,
    badge: 'Top Rated Trek',
    pickup: 'NJP Station / Siliguri',
    stayType: 'Cozy Mountain Trekkers’ Lodges',
    mealPlan: 'All Meals + Hot Soups',
    image: sandakphuTrek,
    inclusions: ['Singalila Park Permits', 'Certified Local Guide', 'All Veg/Egg Meals', 'Land Rover Backup'],
    exclusions: ['Personal trekking gear', 'Porters/mule (₹700/day optional)', 'Travel insurance'],
    nextBatch: 'Fixed Groups & Custom 4×4',
    itinerary: [
      {
        day: 1,
        title: 'NJP / Siliguri → Manebhanjan → Tumling / Tonglu',
        summary:
          'Transfer to Manebhanjan trailhead, register permits, and ascend to Tumling village overlooking golden Himalayan ridges across the Nepal border.',
      },
      {
        day: 2,
        title: 'Tumling → Kalipokhri via Singalila National Park',
        summary:
          'Walk through mossy rhododendron and bamboo forests. Stop by the sacred black waters of Kalipokhri lake before evening thukpa and dal-bhat.',
      },
      {
        day: 3,
        title: 'Kalipokhri → Sandakphu Summit (11,930 ft)',
        summary:
          'Steady climb to Bengal’s highest viewpoint. Catch dramatic sunset glow lighting Everest, Makalu, Lhotse, and the iconic Sleeping Buddha formation.',
      },
      {
        day: 4,
        title: 'Golden Sunrise → Sabargram / Gurdum Descent',
        summary:
          'Unforgettable dawn over the 4 highest peaks on earth. Descend through alpine meadows toward peaceful pine forests around Gurdum.',
      },
      {
        day: 5,
        title: 'Gurdum → Srikhola Riverside Village',
        summary:
          'Relaxed trek down beside sparkling mountain streams and suspension bridges to celebrate the expedition in Srikhola.',
      },
      {
        day: 6,
        title: 'Srikhola → NJP / Bagdogra Return',
        summary:
          'Early breakfast and private jeep descent back to Siliguri/NJP with certificate and group photo memories.',
      },
    ],
  },
  {
    id: 'darjeeling-kalimpong-honeymoon',
    title: 'Kalimpong & Darjeeling Romance',
    slug: 'darjeeling-kalimpong-honeymoon',
    category: 'honeymoon',
    destinations: ['Darjeeling', 'Kalimpong'],
    duration: '5 Days / 4 Nights',
    nights: 4,
    pricePerPerson: 16999,
    originalPrice: 19999,
    rating: 4.9,
    reviews: 162,
    badge: 'Couples Choice',
    pickup: 'NJP Station / Bagdogra (IXB)',
    stayType: '4★ Boutique View Resort',
    mealPlan: 'MAP + Candlelight Dinner',
    image: kalimpongMonastery,
    inclusions: ['Private Sedan/SUV', 'Flower Bed Decor', 'Candlelight Dinner', 'Couples Tea Tasting'],
    exclusions: ['Airfare / Train tickets', 'Paragliding at Deolo (₹3,500)', 'Lunches & tips'],
    nextBatch: 'Customizable Dates',
    itinerary: [
      {
        day: 1,
        title: 'Arrival → Winding Teesta Drive to Kalimpong',
        summary:
          'Warm welcome with fresh khada scarves. Scenic valley drive beside turquoise Teesta River to a panoramic pine-view boutique resort in Kalimpong.',
      },
      {
        day: 2,
        title: 'Deolo Hill Sunrise, Monasteries & Cactus Gardens',
        summary:
          'Unrushed day covering Zang Dhok Palri monastery, optional tandem paragliding from Deolo, Pine View nursery, and a cozy sunset tea lounge overlooking the mountains.',
      },
      {
        day: 3,
        title: 'Kalimpong → Darjeeling via Lamahatta Pine Forest',
        summary:
          'Stop at the romantic fluttering-flag pine forest of Lamahatta and Peshok tea viewpoint before checking into your Kanchenjunga-facing room with flower decor.',
      },
      {
        day: 4,
        title: 'Darjeeling Heritage, Tea Tasting & Candlelight Evening',
        summary:
          'Sunrise at Tiger Hill, private first-flush tea tasting, stroll hand-in-hand at Mall Road, and an intimate mountain-view candlelight dinner with homemade cake.',
      },
      {
        day: 5,
        title: 'Breakfast in the Clouds & Departure',
        summary:
          'Slow morning coffee on the balcony before seamless private drop-off to Bagdogra Airport or NJP Station.',
      },
    ],
  },
  {
    id: 'sittong-offbeat-retreat',
    title: 'Sittong, Ahaldara & Tinchuley',
    slug: 'sittong-offbeat-retreat',
    category: 'offbeat',
    destinations: ['Sittong Orange Village', 'Lava, Lolegaon & Rishyap'],
    duration: '4 Days / 3 Nights',
    nights: 3,
    pricePerPerson: 10299,
    originalPrice: 12499,
    rating: 4.9,
    reviews: 143,
    badge: 'Hidden Gem',
    pickup: 'NJP Station / Bagdogra (IXB)',
    stayType: 'Curated Wooden Homestays',
    mealPlan: 'AP (Fresh Home-Cooked Meals)',
    image: sittongOranges,
    inclusions: ['Organic Homestay Meals', 'Private Hill Vehicle', 'Bonfire Evening', 'Local Host Guide'],
    exclusions: ['Personal snacks', 'Tips to homestay family', 'Travel tickets to NJP/IXB'],
    nextBatch: 'Peak Orange Season: Nov–Feb',
    itinerary: [
      {
        day: 1,
        title: 'NJP / IXB → Kurseong → Sittong Orange Village',
        summary:
          'Leave the highway behind for orchard-lined village lanes. Check into a welcoming Lepcha wooden homestay and sip freshly squeezed orange juice by the porch.',
      },
      {
        day: 2,
        title: 'Ahaldara Sunrise, Namthing Pokhri & Mongpoo',
        summary:
          'Watch sunrise sweep 360° across Kanchenjunga from Ahaldara. Visit sacred Namthing Pokhri lake and Rabindranath Tagore’s historic residence at Mongpoo.',
      },
      {
        day: 3,
        title: 'Sittong → Tinchuley & Lamahatta Eco-Park',
        summary:
          'Drive past Riyang river into misty Tinchuley hamlet. Afternoon walk through Lamahatta’s sacred lake trail and cozy evening bonfire under crisp mountain stars.',
      },
      {
        day: 4,
        title: 'Morning Orchard Stroll & Return to Siliguri',
        summary:
          'Pick up fresh hill oranges, local cardamom, and handmade pickles directly from village farmers before returning to NJP or IXB.',
      },
    ],
  },
  {
    id: 'buxa-jayanti-weekend',
    title: 'Jayanti River & Buxa Fort Trail',
    slug: 'buxa-jayanti-offbeat',
    category: 'offbeat',
    destinations: ['Buxa & Jayanti'],
    duration: '3 Days / 2 Nights',
    nights: 2,
    pricePerPerson: 9499,
    originalPrice: 11299,
    rating: 4.8,
    reviews: 129,
    badge: 'Slow Travel',
    pickup: 'Alipurduar Jn / NJP Station',
    stayType: 'Jungle Bungalow / Homestay',
    mealPlan: 'AP (All Meals Included)',
    image: buxaJayanti,
    inclusions: ['Forest Entry & Guide', 'All Daily Meals', 'Private SUV Transfer', 'Riverbed Sunset Walk'],
    exclusions: ['Personal purchases', 'Train/flight fare', 'Optional Chilapata detour'],
    nextBatch: 'Every Weekend',
    itinerary: [
      {
        day: 1,
        title: 'Arrive Alipurduar / NJP → Jayanti Forest Village',
        summary:
          'Cross deep green corridors of Buxa Tiger Reserve into serene Jayanti village overlooking the glittering white riverbed and Bhutan hills.',
      },
      {
        day: 2,
        title: 'Buxa Fort Hike, Pokhri Lake & Mahakal View',
        summary:
          'Guided morning hike to the historic hilltop Buxa Fort surrounded by mist and orchids. Evening campfire tales by the quiet Jayanti stream.',
      },
      {
        day: 3,
        title: 'Rajabhatkhawa Nature Centre & Departure',
        summary:
          'Visit the forest interpretation centre and watchtower before drop-off at Alipurduar Junction or New Jalpaiguri Station.',
      },
    ],
  },
  {
    id: 'mirik-quick-weekend',
    title: 'Mirik Lake & Kurseong Weekend',
    slug: 'mirik-kurseong-weekend',
    category: 'weekend',
    destinations: ['Mirik', 'Darjeeling'],
    duration: '2 Days / 1 Night',
    nights: 1,
    pricePerPerson: 5999,
    originalPrice: 7499,
    rating: 4.7,
    reviews: 196,
    badge: 'Quick Escape',
    pickup: 'NJP Station / Bagdogra (IXB)',
    stayType: 'Pine-View Boutique Stay',
    mealPlan: 'MAP (Breakfast + Dinner)',
    image: mirikLake,
    inclusions: ['Private AC Cab', 'Boat Ride Coupon', 'Tea Estate Stop', 'Breakfast & Dinner'],
    exclusions: ['Train/flight tickets', 'Lunch & snacks', 'Border shopping'],
    nextBatch: 'Every Friday – Sunday',
    itinerary: [
      {
        day: 1,
        title: 'IXB / NJP → Sumendu Lake Boating & Gopaldhara Tea',
        summary:
          'Smooth 2-hour climb to Mirik. Enjoy tranquil boating beneath towering pines, local momo trail, and golden sunset over Gopaldhara tea slopes.',
      },
      {
        day: 2,
        title: 'Eagle’s Crag Kurseong → Return to Siliguri',
        summary:
          'Take the scenic pine highway through Kurseong, pause at Margaret’s Deck tea lounge, and arrive back at IXB/NJP by afternoon.',
      },
    ],
  },
  {
    id: 'silk-route-lava-lolegaon',
    title: 'Lava, Lolegaon & Rishyap Triangle',
    slug: 'lava-lolegaon-rishyap',
    category: 'family',
    destinations: ['Lava, Lolegaon & Rishyap'],
    duration: '4 Days / 3 Nights',
    nights: 3,
    pricePerPerson: 10999,
    originalPrice: 13299,
    rating: 4.8,
    reviews: 171,
    badge: 'Pure Nature',
    pickup: 'NJP Station / Bagdogra (IXB)',
    stayType: 'Hill Cottage & Resort',
    mealPlan: 'AP (All Meals Included)',
    image: lolegaonCanopy,
    inclusions: ['Private SUV', 'Canopy Walk Tickets', 'All Daily Meals', 'Sunrise Viewpoints'],
    exclusions: ['Neora Valley special permit', 'Train/flight fare', 'Personal expenses'],
    nextBatch: 'Daily Private Departures',
    itinerary: [
      {
        day: 1,
        title: 'NJP / IXB → Kalimpong Foothills → Lolegaon',
        summary:
          'Climb through misty oak and cypress groves to quiet Lolegaon. Evening view across the emerald valley ridge.',
      },
      {
        day: 2,
        title: 'Lolegaon Canopy Walk → Jhandi Dara → Lava',
        summary:
          'Cross the famous suspension bridge woven through moss-draped pines, visit Lava Monastery, and enjoy hot momos by the local bazaar.',
      },
      {
        day: 3,
        title: 'Lava → Rishyap Cloud Village',
        summary:
          'Scenic mountain trail up to Rishyap (8,500 ft) offering front-row views of Kanchenjunga and star-filled night skies with a bonfire.',
      },
      {
        day: 4,
        title: 'Dawn Reflections & Return to NJP / IXB',
        summary:
          'Watch snow peaks turn rose-gold from your balcony before descending via Gorubathan & Sevoke to NJP/IXB.',
      },
    ],
  },
];

export const PRICING_TIERS = [
  {
    id: 'budget',
    name: 'Smart Homestay',
    subtitle: 'Clean local warmth for backpackers & student groups',
    pricePerDay: 2199,
    groupDiscount: '12% off for 4+ guests',
    featured: false,
    features: [
      'Handpicked verified family homestays',
      'Shared or private hatchback / Sumo transfers',
      'Fresh home-cooked breakfast & dinner',
      'Local host guidance & permit assistance',
      '24×7 Siliguri WhatsApp trip desk',
    ],
  },
  {
    id: 'comfort',
    name: 'Comfort Classic',
    subtitle: 'Our most-loved tier for Indian families & couples',
    pricePerDay: 3199,
    groupDiscount: 'Free child under 5 yrs',
    featured: true,
    badge: 'Most Popular',
    features: [
      '3★ mountain-view boutique hotels & resorts',
      'Private AC Sedan / Innova Crysta with driver',
      'Breakfast + dinner (or all meals in Dooars)',
      'Toy Train, safari & monastery slot booking',
      'Complimentary tea tasting & welcome kit',
      'Flexible date rescheduling up to 7 days prior',
    ],
  },
  {
    id: 'luxury',
    name: 'Heritage Tea-Estate',
    subtitle: 'Colonial bungalows, private decks & curated dining',
    pricePerDay: 5499,
    groupDiscount: 'Complimentary airport lounge snacks',
    featured: false,
    features: [
      '4★/5★ heritage tea bungalows & luxury eco-lodges',
      'Dedicated chauffeur-driven Innova Crysta / SUV',
      'Private candlelight dinner & fireplace evenings',
      'Private naturalist guide & priority jeep safaris',
      'Artisanal Darjeeling first-flush hamper',
      'Zero-penalty date change & personal concierge',
    ],
  },
];

export const SEASON_GUIDE = [
  {
    id: 'autumn',
    label: 'Autumn & Puja',
    months: 'Sep – Nov',
    temp: '10°C – 22°C',
    crowd: 'High (Book early)',
    skyClarity: 'Crystal-clear Kanchenjunga',
    bestPlaces: ['Darjeeling', 'Sandakphu', 'Kalimpong', 'Dooars'],
    tip: 'Peak Durga Puja & Diwali window. Pre-book Toy Train and Gorumara jeep safaris 45 days ahead.',
    packing: 'Light fleece jacket, walking shoes, sunglasses, sunscreen.',
  },
  {
    id: 'winter',
    label: 'Winter Magic',
    months: 'Dec – Feb',
    temp: '2°C – 14°C',
    crowd: 'Moderate',
    skyClarity: 'Crisp snow views & orange harvest',
    bestPlaces: ['Sittong Orange Village', 'Buxa & Jayanti', 'Dooars', 'Darjeeling'],
    tip: 'Best time to see fresh snowfall near Sandakphu and glowing ripe oranges across Sittong terraces.',
    packing: 'Heavy woollens, thermals, gloves, warm socks, moisturizer.',
  },
  {
    id: 'spring',
    label: 'Spring Blooms',
    months: 'Mar – May',
    temp: '11°C – 24°C',
    crowd: 'Popular Summer Escape',
    skyClarity: 'Vibrant rhododendron trails',
    bestPlaces: ['Sandakphu', 'Lava & Lolegaon', 'Mirik', 'Darjeeling'],
    tip: 'Ideal escape from Indian plains heat. Singalila forests bloom in crimson, pink, and white rhododendrons.',
    packing: 'Layered jacket, rain poncho, hiking sneakers, lip balm.',
  },
  {
    id: 'monsoon',
    label: 'Monsoon Mist',
    months: 'Jun – Aug',
    temp: '15°C – 23°C',
    crowd: 'Quiet & Off-season Deals',
    skyClarity: 'Dramatic floating clouds',
    bestPlaces: ['Kalimpong', 'Kurseong', 'Mirik'],
    tip: 'Note: Gorumara & Buxa core safaris close Jun 16 – Sep 15. Best for cozy tea-estate workations & waterfalls.',
    packing: 'Waterproof jacket, quick-dry trousers, umbrella, extra footwear.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Anirban & Moumita Roy',
    city: 'Kolkata',
    trip: 'Darjeeling & Kalimpong Romance · 5D/4N',
    rating: 5,
    quote:
      'Every single transfer from NJP was punctual to the minute. Our driver Raju da knew hidden tea-estate viewpoints away from crowds, and the candlelight dinner overlooking Kanchenjunga made our anniversary unforgettable.',
    initials: 'AR',
  },
  {
    id: 't2',
    name: 'Sneha Kulkarni',
    city: 'Pune',
    trip: 'Sandakphu & Sleeping Buddha Trek · 6D/5N',
    rating: 5,
    quote:
      'As first-time Himalayan trekkers from Maharashtra, we were nervous about permits and cold weather. PaharPath handled everything smoothly — steaming hot soups every night and the clearest Everest sunrise imaginable!',
    initials: 'SK',
  },
  {
    id: 't3',
    name: 'Rajeshwar Sharma & Family',
    city: 'New Delhi',
    trip: 'Gorumara, Murti & Samsing Safari · 3D/2N',
    rating: 5,
    quote:
      'Took my parents (68 & 64) and kids along. Pacing was gentle, resort right on the Murti river was spotless, and we spotted two one-horned rhinos and a herd of elephants on our very first morning safari.',
    initials: 'RS',
  },
  {
    id: 't4',
    name: 'Priyanka Nair',
    city: 'Bengaluru',
    trip: 'Sittong Orange Village · 4D/3N',
    rating: 5,
    quote:
      'Skipped the tourist rush completely. Freshly plucked oranges outside our wooden homestay window, super warm Lepcha hosts, and honest transparent ₹ pricing with zero hidden cab charges.',
    initials: 'PN',
  },
];

export const FAQS = [
  {
    question: 'Which airport or railway station should we arrive at for North Bengal tours?',
    answer:
      'The main gateways are Bagdogra Airport (IXB) and New Jalpaiguri Railway Station (NJP), both right beside Siliguri. All PaharPath packages include private pickup and drop-off from IXB, NJP, or Alipurduar Junction (for Buxa/Jayanti).',
  },
  {
    question: 'Do Indian citizens need any permits for Darjeeling, Dooars, or Sandakphu?',
    answer:
      'No permit is needed for Darjeeling, Kalimpong, Mirik, Kurseong, Sittong, or Lava-Lolegaon. For Sandakphu (Singalila National Park), Gorumara, Jaldapara, and Buxa Tiger Reserve, forest entry permits are mandatory — we arrange all permits ahead of time using your Aadhaar, Voter ID, or Passport copy.',
  },
  {
    question: 'When is the best month for a clear view of Mount Kanchenjunga?',
    answer:
      'October to December and late February to April offer the highest probability of crystal-clear Himalayan views. Early morning sunrises (between 5:00 AM and 7:30 AM) usually give the sharpest snow-peak reflections before afternoon clouds roll in.',
  },
  {
    question: 'Can you help book the UNESCO Darjeeling Himalayan Railway (Toy Train) Joy Ride?',
    answer:
      'Yes! Joy Ride tickets (Steam or Diesel between Darjeeling and Ghoom) sell out weeks ahead during Puja, Christmas, and summer holidays. Select it as an add-on during booking and our team monitors IRCTC slots to secure your preferred seats.',
  },
  {
    question: 'What payment methods and cancellation policies do you offer?',
    answer:
      'Submit an inquiry with zero upfront payment — our Siliguri team confirms hotel availability and sends your final quote. When you are ready to confirm, we accept UPI (GPay, PhonePe, Paytm), Credit/Debit Card, and NetBanking. Cancellations made 15+ days before departure receive a 100% refund or free one-time rescheduling.',
  },
  {
    question: 'Are your tours suitable for senior citizens and young children?',
    answer:
      'Absolutely. We specialize in family-friendly itineraries with comfortable Innova Crysta vehicles, ground-floor or lift-accessible boutique hotels, gentle sightseeing pacing, and vegetarian/Jain meal options on request.',
  },
];

export const VEHICLE_OPTIONS = [
  { id: 'sedan', name: 'AC Sedan (Dzire / Etios)', capacity: 'Up to 4 guests', extraPerDay: 0 },
  { id: 'innova', name: 'Innova Crysta / Xylo', capacity: 'Up to 6 guests', extraPerDay: 1200 },
  { id: 'tempo', name: 'Tempo Traveller (12-Seater)', capacity: '7–12 guests', extraPerDay: 2400 },
];

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
