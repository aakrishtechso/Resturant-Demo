export const BRAND_CONFIG = {
  name: 'The Urban Kitchen',
  tagline: 'GOOD FOOD. GOOD MOOD.',
  footerTagline: 'Made With Love. Served With Happiness.',
  /**
   * Configurable placeholder WhatsApp number (country code + number, digits only).
   * Replace '91XXXXXXXXXX' with your restaurant's live WhatsApp Business number.
   */
  whatsappNumber: '91XXXXXXXXXX',
  defaultWhatsappMessage:
    "Hello The Urban Kitchen! I'd like to enquire about reserving a table. Please share the available options.",
  addressPlaceholder: '14, Heritage Courtyard Lane, Your Neighbourhood, City 000000',
  phonePlaceholder: '+91 XXXXX XXXXX',
  emailPlaceholder: 'hello@theurbankitchen.demo',
  hoursSummary: 'Monday – Sunday: 11:00 AM – 11:00 PM',
  lastOrderNote: 'Kitchen last order at 10:30 PM',
};

export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message ?? BRAND_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${text}`;
}

export const RESTAURANT_IMAGES = {
  heroTable: '/src/assets/images/hero_urban_kitchen_1798190793367.jpg',
  interior: '/src/assets/images/restaurant_interior_1798190791834.jpg',
  chefKitchen: '/src/assets/images/chef_gourmet_kitchen_1798190792954.jpg',
  alfredoPasta: '/src/assets/images/signature_pasta_alfredo_1798190794578.jpg',
  margheritaPizza: '/src/assets/images/woodfired_pizza_spread_1798190793809.jpg',
  lavaCakeAndCoffee: '/src/assets/images/lava_cake_cold_coffee_1798190794224.jpg',
};

export const MENU_CATEGORIES = [
  'All',
  'Starters',
  'Main Course',
  'Pizza & Pasta',
  'Burgers',
  'Desserts',
  'Beverages',
];

/**
 * Illustrative demo menu items and INR pricing.
 */
export const MENU_ITEMS = [
  {
    id: 'alfredo-pasta',
    name: 'Creamy Alfredo Pasta',
    category: 'Pizza & Pasta',
    price: 299,
    description:
      'Silky handmade fettuccine tossed in slow-simmered roasted garlic cream, aged parmesan shavings, cracked black pepper, and fresh thyme.',
    dietary: 'Vegetarian',
    servingNote: 'Signature Plate',
    image: RESTAURANT_IMAGES.alfredoPasta,
    imageAlt:
      'Creamy Alfredo fettuccine pasta garnished with shaved parmesan and fresh thyme in a ceramic bowl',
    featured: true,
  },
  {
    id: 'margherita-pizza',
    name: 'Classic Margherita Pizza',
    category: 'Pizza & Pasta',
    price: 249,
    description:
      'Naturally leavened wood-fired sourdough crust topped with crushed San Marzano tomatoes, fresh mozzarella, olive oil, and whole sweet basil leaves.',
    dietary: 'Vegetarian',
    servingNote: 'Wood-Fired',
    image: RESTAURANT_IMAGES.margheritaPizza,
    imageAlt:
      'Artisan wood-fired Classic Margherita pizza with melted mozzarella and fresh basil on an oak paddle',
    featured: true,
  },
  {
    id: 'chocolate-lava-cake',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    price: 149,
    description:
      'Warm dark cocoa sponge baked to order with a glossy molten chocolate centre, finished with fine cocoa dust and flaky sea salt.',
    dietary: 'Vegetarian',
    servingNote: 'Served Warm',
    image: RESTAURANT_IMAGES.lavaCakeAndCoffee,
    imagePosition: '20% 72%',
    imageScale: 1.55,
    imageOrigin: '18% 72%',
    imageAlt:
      'Warm dark chocolate lava cake with molten chocolate flowing onto a matte ivory ceramic plate',
    featured: true,
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'Beverages',
    price: 129,
    description:
      'Small-batch roasted espresso layered over crystal ice and velvety chilled milk for a smooth, balanced afternoon pour.',
    dietary: 'Vegetarian',
    servingNote: 'House Brew',
    image: RESTAURANT_IMAGES.lavaCakeAndCoffee,
    imagePosition: '82% 52%',
    imageScale: 1.55,
    imageOrigin: '80% 50%',
    imageAlt: 'Tall fluted glass of swirled iced cold coffee resting on a warm oak table',
    featured: true,
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'Starters',
    price: 269,
    description:
      'Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chilli, and toasted spices, served with mint chutney and pickled shallots.',
    dietary: 'Chef Special',
    servingNote: 'Tandoor Grilled',
    motif: 'paneer',
  },
  {
    id: 'peri-peri-fries',
    name: 'Crispy Peri Peri Fries',
    category: 'Starters',
    price: 149,
    description:
      'Golden hand-cut potatoes tossed piping hot with house-blended smoky peri peri seasoning and served alongside chilled herb dip.',
    dietary: 'Vegetarian',
    servingNote: 'Shareable Plate',
    motif: 'fries',
  },
  {
    id: 'signature-veg-burger',
    name: 'Signature Veg Burger',
    category: 'Burgers',
    price: 199,
    description:
      'Crisp roasted vegetable and herb patty layered with melted cheddar, caramelised onions, house relish, and pickled gherkins on toasted brioche.',
    dietary: 'Chef Special',
    servingNote: 'House Favourite',
    motif: 'burger',
  },
  {
    id: 'farmhouse-pizza',
    name: 'Farmhouse Pizza',
    category: 'Pizza & Pasta',
    price: 329,
    description:
      'Our blistered sourdough base generously finished with fire-roasted bell peppers, sweet corn, olives, red onions, mushrooms, and oregano.',
    dietary: 'Vegetarian',
    servingNote: 'Oven Baked',
    motif: 'pizza',
  },
  {
    id: 'herb-garlic-flatbread',
    name: 'Herb Garlic Flatbread',
    category: 'Main Course',
    price: 229,
    description:
      'Blistered rosemary and roasted garlic flatbread paired with cold-pressed olive oil, marinated olives, and warm charred seasonal greens.',
    dietary: 'Vegetarian',
    servingNote: 'Table Centrepiece',
    image: RESTAURANT_IMAGES.heroTable,
    imagePosition: '84% 76%',
    imageScale: 1.65,
    imageOrigin: '88% 76%',
    imageAlt: 'Blistered rosemary flatbread served beside olive oil dip on a stoneware plate',
  },
  {
    id: 'garden-herb-risotto',
    name: 'Roasted Mushroom Risotto',
    category: 'Main Course',
    price: 349,
    description:
      'Slow-stirred Arborio rice folded with pan-seared wild mushrooms, toasted garlic butter, aged cheese, and crisp sage leaves.',
    dietary: 'Chef Special',
    servingNote: 'Slow Cooked',
    motif: 'risotto',
  },
  {
    id: 'smoked-club-burger',
    name: 'Smoked Cottage Burger',
    category: 'Burgers',
    price: 229,
    description:
      'Charred spiced cottage cheese fillet stacked with crunchy slaw, smoked paprika aioli, and fresh rocket in a warm sesame bun.',
    dietary: 'Vegetarian',
    servingNote: 'With Side Slaw',
    motif: 'burger',
  },
  {
    id: 'spiced-house-chai',
    name: 'Cardamom Masala Chai',
    category: 'Beverages',
    price: 99,
    description:
      'Fragrant Assam loose-leaf tea simmered slowly with crushed green cardamom, fresh ginger, and creamy whole milk.',
    dietary: 'Vegetarian',
    servingNote: 'Served Hot',
    motif: 'chai',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'gallery-dining-room',
    src: RESTAURANT_IMAGES.interior,
    alt: 'Sunlit dining room interior at The Urban Kitchen with oak tables and arched plaster walls',
    title: 'The Sunlit Dining Room',
    subtitle: 'Natural Oak & Limewash Interiors',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
    objectPosition: 'center center',
  },
  {
    id: 'gallery-chef-craft',
    src: RESTAURANT_IMAGES.chefKitchen,
    alt: 'Chef plating a seasonal dish with delicate microgreens in an open sunlit kitchen',
    title: 'Precision at the Pass',
    subtitle: 'Seasonal Plating & Craft',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
    objectPosition: '55% 25%',
  },
  {
    id: 'gallery-table-spread',
    src: RESTAURANT_IMAGES.heroTable,
    alt: 'Warm afternoon dining table spread with pasta, flatbread, olives, and fresh herb salad',
    title: 'Shared Afternoon Table',
    subtitle: 'Comforting Plates Made for Gathering',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'gallery-margherita',
    src: RESTAURANT_IMAGES.margheritaPizza,
    alt: 'Wood-fired Margherita sourdough pizza resting on a wooden paddle',
    title: 'Fresh From the Oven',
    subtitle: 'Naturally Leavened Margherita',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'gallery-dessert-coffee',
    src: RESTAURANT_IMAGES.lavaCakeAndCoffee,
    alt: 'Molten chocolate lava cake alongside a tall glass of swirled iced cold coffee',
    title: 'Sweet Finishes & Cold Brews',
    subtitle: 'Warm Lava Cake & House Cold Coffee',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'gallery-alfredo',
    src: RESTAURANT_IMAGES.alfredoPasta,
    alt: 'Creamy Alfredo fettuccine pasta topped with shaved parmesan and fresh thyme',
    title: 'House Alfredo Fettuccine',
    subtitle: 'Handmade Pasta & Aged Parmesan',
    spanClass: 'md:col-span-12',
    aspectClass: 'aspect-[16/9] md:aspect-[21/8]',
    objectPosition: 'center 58%',
  },
];

/**
 * Illustrative demo testimonials clearly labeled in the UI.
 */
export const DEMO_TESTIMONIALS = [
  {
    id: 'review-1',
    quote: 'The food, ambience and overall experience were absolutely wonderful.',
    author: 'Sample Guest — A. Mehta',
    occasion: 'Weekend Dinner',
    rating: 5,
  },
  {
    id: 'review-2',
    quote: 'Beautiful place, delicious food and a lovely atmosphere.',
    author: 'Sample Guest — R. Sharma',
    occasion: 'Afternoon Coffee & Pasta',
    rating: 5,
  },
  {
    id: 'review-3',
    quote: 'Definitely a place worth visiting with friends and family.',
    author: 'Sample Guest — P. Nair',
    occasion: 'Family Celebration',
    rating: 5,
  },
];
