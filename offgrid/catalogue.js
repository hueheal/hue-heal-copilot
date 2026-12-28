/* Everything you are likely to change lives here: products, prices, bundles, discounts.
   price = guide retail price in pounds. maker = the real product it is based on. */
const PRODUCTS = {
  box1: { name: 'Small power box', maker: 'EcoFlow RIVER 3 UPS', price: 199, group: 'Power', wh: 245, does: 'A silent battery with normal plug sockets. Runs Wi-Fi, lamps and laptops.', lasts: 'Wi-Fi and a lamp for about 12 hours' },
  box2: { name: 'Medium power box', maker: 'EcoFlow DELTA 3', price: 649, group: 'Power', wh: 1024, does: 'Four times the small box. Enough to keep a fridge cold.', lasts: 'A fridge for about 22 hours' },
  box3: { name: 'Large power box', maker: 'EcoFlow DELTA Pro 3', price: 2799, group: 'Power', wh: 4096, does: 'Runs most of what you use in an evening, at the same time. On wheels.', lasts: 'A fridge for about 3½ days' },
  gen: { name: 'Quiet generator', maker: 'Honda EU22i', price: 1220, group: 'Power', does: 'Makes electricity from petrol. Use it outside only, away from doors and windows.', lasts: 'About 8 hours a tank on light use', needsCO: true },
  solar: { name: 'Folding solar panel', maker: 'EcoFlow 160W Lightweight panel', price: 169, group: 'Power', does: 'Refills a medium or large power box from daylight. Works far better in summer.', lasts: 'Refills over half a medium box on a sunny day', needsBox: true },
  ups: { name: 'Wi-Fi keeper', maker: 'Eaton 3S Mini', price: 50, group: 'Power', does: 'Sits behind your router, so a call doesn’t drop when the power does.', lasts: 'Wi-Fi for about an hour' },
  bank: { name: 'Pocket charger', maker: 'Anker Zolo 20K', price: 35, group: 'Power', charges: 4, does: 'Charges phones anywhere. Cable built in.', lasts: 'About 4 full phone charges' },
  lantern: { name: 'Room lantern', maker: 'BioLite AlpenGlow 500', price: 80, group: 'Light', light: 200, does: 'Lights a whole room softly, or brightly when you need it.', lasts: '200 hours on low, 5 on full' },
  torch: { name: 'Strong torch', maker: 'Ledlenser P7 Core', price: 65, group: 'Light', light: 25, does: 'For the fuse box, the garden and the stairs.', lasts: 'About 25 hours on low' },
  head: { name: 'Hands-free head torch', maker: 'Petzl Tikkina', price: 22, group: 'Light', light: 100, does: 'Cook, carry a child or find the fuse box with both hands free.', lasts: 'Up to 100 hours on low' },
  candles: { name: 'Flame-free candles', maker: 'Lights4fun TruGlow, set of 3', price: 18, group: 'Light', does: 'Candlelight with nothing that can catch fire. Needs six AA batteries.', lasts: 'Many evenings on one set of batteries' },
  throw: { name: 'Cordless heated seat', maker: 'Stoov Big Hug XL', price: 140, group: 'Warmth', does: 'Sling it over any chair or sofa. It has its own battery, so it needs no socket.', lasts: 'Up to 5 hours a charge' },
  hwb: { name: 'Long hot water bottle', maker: 'YUYU, fleece cover', price: 38, group: 'Warmth', does: 'Wrap it round your waist or share it on the sofa. Not for babies or young children.', lasts: 'Warm for a few hours' },
  blanket: { name: 'Wool blanket', maker: 'The Tartan Blanket Co. recycled wool', price: 89, group: 'Warmth', does: 'Heavy, warm and nice enough to leave on the sofa.', lasts: 'Years' },
  flask: { name: 'Big flask', maker: 'Stanley Classic 1.4 litre', price: 61, group: 'Food and water', does: 'Fill it when a storm is forecast. About six mugs.', lasts: 'Hot drinks through the evening' },
  meals: { name: 'Ready meals, six pack', maker: 'Wayfayrer pouches', price: 36, group: 'Food and water', meals: 6, does: 'Real dinners you can eat cold, straight from the pouch.', lasts: '6 meals, kept in the cupboard for years' },
  stove: { name: 'Fast-boil stove', maker: 'Jetboil Zip 0.8 litre', price: 130, group: 'Food and water', does: 'Tea, noodles or a hot flask in minutes. Use it outdoors only. Gas sold separately.', lasts: 'Boils in about 2 minutes', needsCO: true },
  can: { name: 'Water carrier', maker: 'Sea to Summit Watercell X, 10 litre', price: 45, group: 'Food and water', litres: 10, does: 'Fill it from the tap before a storm. Folds flat when it’s empty.', lasts: 'Drinking water for one person for 3 days' },
  filter: { name: 'Filter bottle', maker: 'LifeStraw Go 1 litre', price: 49, group: 'Food and water', does: 'Filters out bacteria and parasites as you drink. Good for streams and doubtful taps.', lasts: 'Refill it for months before the filter needs changing' },
  thermo: { name: 'Fridge thermometer', maker: 'ETI 52mm dial', price: 3, group: 'Small essentials', extra: true, does: 'Shows if food is still safe. Above 8°C, use it up within 4 hours.', lasts: 'No batteries needed' },
  co: { name: 'Carbon monoxide alarm', maker: 'X-Sense XC01-R', price: 30, group: 'Safety', does: 'Warns you about a gas you can’t see or smell. Always goes with a generator or stove.', lasts: 'Always listening. Test it monthly' },
  aid: { name: 'First aid kit', maker: 'Lifesystems Trek', price: 20, group: 'Safety', does: 'Plasters, dressings and a guide in plain words.', lasts: 'Check the dates once a year' },
  fire: { name: 'Fire blanket', maker: 'FireAngel AngelEye, 1 × 1 metre', price: 16, group: 'Safety', does: 'Pull it down, cover a small pan fire, turn off the heat.', lasts: 'Always ready' },
  radio: { name: 'Wind-up radio', maker: 'Duronic Apex', price: 30, group: 'Safety', does: 'News and weather when the internet is down. Wind it or leave it in the sun.', lasts: 'As long as you can turn a handle' },
  toilet: { name: 'Emergency toilet', maker: 'Bucket style, with seat and lid', price: 30, group: 'Care and calm', does: 'For when the water is off and the loo won’t flush. Sturdy seat, lid and carry handle.', lasts: 'Reusable. Line it with a strong bag each time' },
  sprout: { name: 'Sprouting jar', maker: 'GEO glass jar with stand', price: 18, group: 'Food and water', does: 'Turns dried seeds and beans into fresh greens on a worktop. No garden, soil or power.', lasts: 'A new batch in about a week. Seeds sold separately' },
  lead: { name: 'Six-socket lead', maker: 'Masterplug, 2 metre with USB', price: 28, group: 'Power', does: 'Plugs into your power box so the lamp, router and chargers can share it.', lasts: 'No batteries needed' },
  aa: { name: 'AA batteries, 12', maker: 'Duracell Plus', price: 9, group: 'Small essentials', extra: true, does: 'The most common size. Your flame-free candles need six.', lasts: 'Keep for years in a cool, dry drawer' },
  aaa: { name: 'AAA batteries, 4', maker: 'Duracell Plus', price: 3, group: 'Small essentials', extra: true, does: 'The thin ones. The head torch takes three, so this is one full refill.', lasts: 'Keep for years in a cool, dry drawer' },
  tabs: { name: 'Water tablets, 50', maker: 'Oasis', price: 3, group: 'Small essentials', extra: true, does: 'Drop one in a litre of clear water to make it safe from germs.', lasts: '50 litres. Check the date on the box' },
  matches: { name: 'Storm matches', maker: 'BCB, tub of 25', price: 3, group: 'Small essentials', extra: true, does: 'They light in wind and rain, and the tub keeps them dry.', lasts: '25 lights' },
  opener: { name: 'Tin opener', maker: 'Highlander, pack of 2', price: 3, group: 'Small essentials', extra: true, does: 'The thing everyone forgets. Needs nothing but your hand.', lasts: 'Years' },
  wash: { name: 'No-water wash kit', maker: 'Nilaqua', price: 9, group: 'Small essentials', extra: true, does: 'Body wash, shampoo and wipes that you towel off. No tap needed.', lasts: 'Several washes' },
  frio: { name: 'Medicine cooler', maker: 'FRIO wallet', price: 25, group: 'Care and calm', does: 'Keeps insulin cool with nothing but tap water. Check with your pharmacist first.', lasts: 'About 45 hours a soak' },
  warmer: { name: 'No-plug bottle warmer', maker: 'Tommee Tippee travel warmer', price: 15, group: 'Care and calm', does: 'Hot water from a flask warms a baby bottle in minutes.', lasts: 'As long as your flask is hot' },
  games: { name: 'A game for the dark', maker: 'You Can’t Say Umm, Big Potato', price: 10, group: 'Care and calm', does: 'Quick, loud and silly. Nobody needs a screen.', lasts: 'All evening' }
};

/* w = average watts */
const DEVICES = {
  wifi: { name: 'Wi-Fi', w: 10 }, lamp: { name: 'A lamp', w: 7 }, laptop: { name: 'A laptop', w: 50 }, tv: { name: 'The TV', w: 80 },
  fridge: { name: 'The fridge', w: 40, big: true }, throw: { name: 'An electric blanket', w: 100, big: true }, cpap: { name: 'A CPAP machine', w: 30 }, monitor: { name: 'A baby monitor', w: 5 }
};
const USABLE = 0.85;                       // share of a battery you really get out of the socket
const SAVINGS = [[6, 0.10], [3, 0.05]];    // [items in the kit, discount]
/* extra: true above means a small item under £10. It goes in the box but doesn't count towards the saving,
   so nobody can unlock 10% off a £2,799 power box with a £3 thermometer. */
/* what an item needs to work, shown as a prompt until it is in the bundle */
const PAIRS = [
  { has: 'candles', needs: 'aa', why: 'Your candles need six AA batteries and come without any' },
  { has: 'head', needs: 'aaa', why: 'A spare set for the head torch' },
  { has: 'box1', needs: 'lead', why: 'So more than one thing can share the power box' },
  { has: 'meals', needs: 'opener', why: 'For the tins already in your cupboard' },
  { has: 'filter', needs: 'tabs', why: 'A second way to make water safe' },
  { has: 'can', needs: 'wash', why: 'Saves your stored water for drinking' }
];
const GIFT_BOX = 6;

/* homes: flat, house, away · who: me, us, kids, care, work · ready: 1 evening, 2 a day, 3 several days */
const BUNDLES = [
  { id: 'one-bed', name: 'The One-Bed', cat: 'small', line: 'Everything a one-bed flat needs, nothing it doesn’t', story: 'Lives in the hall cupboard. Keeps you lit, online and warm, and your landlord never has to know.', people: 1, homes: ['flat'], who: ['me', 'us'], ready: 2, runs: ['wifi', 'lamp'], items: { box1: 1, lantern: 1, bank: 1, head: 1, radio: 1, hwb: 1, can: 1 } },
  { id: 'family-home', name: 'The Family Home', cat: 'family', line: 'The fridge stays cold and bedtime still happens', story: 'Built around the two things families worry about first: the food in the fridge and the dark at bedtime. Everyone gets their own light.', people: 4, homes: ['house'], who: ['kids', 'us'], ready: 3, runs: ['fridge', 'wifi', 'lamp'], items: { box2: 1, lantern: 2, head: 4, bank: 2, radio: 1, can: 4, meals: 2, hwb: 2, aid: 1, thermo: 1, games: 1 } },
  { id: 'residence', name: 'The Residence', cat: 'luxury', line: 'The luxury one. Your guests may not notice', story: 'Fridge, film, lamps and Wi-Fi all stay on together. Two heated seats, four lanterns, and candlelight that can’t burn the table.', people: 4, homes: ['house'], who: ['us', 'kids'], ready: 3, runs: ['fridge', 'wifi', 'lamp', 'tv'], items: { box3: 1, solar: 2, lantern: 4, candles: 2, aa: 1, throw: 2, torch: 1, flask: 2, bank: 2, radio: 1, blanket: 2, aid: 1 } },
  { id: 'night-feed', name: 'The Night Feed', cat: 'family', line: '3am feeds, with or without the grid', story: 'Warm a bottle, find the nappies and hear the monitor at 3am with the power out. Everything works one-handed.', people: 2, homes: ['flat', 'house'], who: ['kids'], ready: 2, runs: ['monitor', 'wifi', 'lamp'], items: { box1: 1, lantern: 1, head: 1, warmer: 1, flask: 1, bank: 1, can: 1, thermo: 1 } },
  { id: 'care-at-home', name: 'Care at Home', cat: 'care', line: 'For medicines, machines and older relatives', story: 'Keeps a bedside machine running overnight, medicine cool and a person warm. Nothing to wire in and nothing to install.', people: 1, homes: ['flat', 'house'], who: ['care'], ready: 2, runs: ['cpap', 'wifi', 'lamp'], care: true, items: { box2: 1, frio: 1, lantern: 1, head: 1, throw: 1, radio: 1, bank: 1, aid: 1 } },
  { id: 'working-day', name: 'The Working Day', cat: 'work', line: 'Stay on the call, finish the day', story: 'The Wi-Fi keeper takes over the moment the power drops, then the power box carries you and your laptop through the working day.', people: 1, homes: ['flat', 'house'], who: ['work', 'me'], ready: 2, runs: ['laptop', 'wifi'], items: { box2: 1, ups: 1, bank: 1, lantern: 1, flask: 1 } },
  { id: 'cabin', name: 'The Cabin', cat: 'offgrid', line: 'For the lane that always gets fixed last', story: 'Power from petrol and from the sun, water you can trust and a hot meal outdoors. For smallholdings, cabins and weekend places.', people: 2, homes: ['away', 'house'], who: ['us', 'me'], ready: 3, runs: ['fridge', 'lamp', 'wifi'], items: { gen: 1, box2: 1, solar: 1, co: 1, lantern: 2, head: 2, stove: 1, meals: 2, can: 3, filter: 1, aid: 1, fire: 1, radio: 1 } },
  { id: 'weekender', name: 'The Weekender', cat: 'offgrid', line: 'Vans, tents and allotment sheds', story: 'Everything earns its space in the boot. Lives in the van all summer, then comes indoors for storm season.', people: 2, homes: ['away'], who: ['us', 'me'], ready: 3, runs: ['lamp', 'laptop'], items: { box1: 1, lantern: 1, head: 2, stove: 1, co: 1, filter: 1, flask: 1, can: 1, meals: 1 } },
  { id: 'houseshare', name: 'The Houseshare', cat: 'small', line: 'One room, a small budget, one shoebox of space', story: 'No sockets, no fuss. Light, phone, news and warmth for students, renters and first homes.', people: 1, homes: ['flat'], who: ['me'], ready: 1, runs: [], items: { head: 1, bank: 1, radio: 1, hwb: 1 } },
  { id: 'slow-evening', name: 'The Slow Evening', cat: 'gift', line: 'Switch off on purpose, once a week', story: 'You don’t need a power cut for this one. Turn off the big light, fill the flask, get the cards out. Ready for the real thing when it comes.', people: 2, homes: ['flat', 'house'], who: ['us', 'me'], ready: 1, runs: [], items: { candles: 1, aa: 1, lantern: 1, blanket: 1, hwb: 1, flask: 1, games: 1 } }
];
const CATS = [['all', 'All bundles'], ['small', 'Small spaces'], ['family', 'Families'], ['care', 'Care'], ['work', 'Working from home'], ['offgrid', 'Off-grid'], ['luxury', 'Luxury'], ['gift', 'Wellness and gifts']];

/* Gift cards: the colour follows the amount. min is the lowest amount for that card. */
const TIERS = [
  { id: 'sky', name: 'Spark', min: 10, pick: 25, note: 'A light in the dark' },
  { id: 'leaf', name: 'Glow', min: 60, pick: 60, note: 'Light and a charged phone' },
  { id: 'lake', name: 'Haven', min: 125, pick: 125, note: 'A starter kit' },
  { id: 'forest', name: 'Evergreen', min: 400, pick: 400, note: 'A whole flat, sorted' }
];
/* height in cm, used to line products up at believable sizes */
const CM = { tabs: 11, aa: 9, aaa: 11, matches: 8, opener: 14, wash: 18, toilet: 45, lead: 9, sprout: 22, aid: 18, bank: 12, box1: 12, box2: 29, box3: 42, can: 40, co: 6, filter: 26, fire: 24, flask: 37, frio: 17, games: 17, gen: 43, head: 7, hwb: 50, lantern: 14, meals: 19, radio: 15, solar: 60, stove: 24, thermo: 8, throw: 60, torch: 5, ups: 16, warmer: 22 };
const RATIO = { tabs: .83, aa: 1.43, aaa: .71, matches: .94, opener: .55, wash: 1.17, toilet: .45, lead: 1.52, sprout: 1, aid: .84, bank: .6, box1: 2.07, box2: .92, box3: 1.05, can: .97, co: 2.11, filter: .35, fire: .66, flask: .32, frio: .73, games: .64, gen: 1.03, head: 2.38, hwb: .97, lantern: .67, meals: .68, radio: 1.2, solar: 2.03, stove: .59, thermo: .77, throw: .91, torch: 2.6, ups: 1.06, warmer: .8 };
