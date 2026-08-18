/**
 * FreshBite - Data Layer (Indian Context & INR Pricing)
 * Mock database for Restaurants, Menu Items, Categories, Coupons, and Demo User
 */

const FRESHBITE_DATA = {
  // Categories with Material Symbols Icons
  categories: [
    { id: 'all', name: 'All Dishes', icon: 'restaurant' },
    { id: 'biryani', name: 'Biryani', icon: 'rice_bowl' },
    { id: 'north-indian', name: 'North Indian', icon: 'skillet' },
    { id: 'south-indian', name: 'South Indian', icon: 'breakfast_dining' },
    { id: 'pizza', name: 'Pizza', icon: 'local_pizza' },
    { id: 'burgers', name: 'Burgers', icon: 'lunch_dining' },
    { id: 'thali', name: 'Thali & Combos', icon: 'dinner_dining' },
    { id: 'desserts', name: 'Desserts', icon: 'icecream' },
    { id: 'beverages', name: 'Beverages', icon: 'local_cafe' },
    { id: 'healthy', name: 'Healthy', icon: 'eco' }
  ],

  // Indian Restaurants
  restaurants: [
    {
      id: 'res-1',
      name: 'The Royal Tandoor',
      cuisine: 'North Indian • Mughlai • Kebabs',
      rating: 4.8,
      reviewsCount: '1.4k',
      deliveryTime: '25-35 min',
      deliveryFee: 35,
      priceRange: '₹₹',
      offer: '20% OFF UPTO ₹150',
      distance: '2.5 km',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
      description: 'Master chefs preparing authentic tandoori delicacies, rich buttery gravies, and aromatic charcoal-grilled kebabs in traditional clay ovens.',
      location: 'Indiranagar, Bengaluru'
    },
    {
      id: 'res-2',
      name: 'Biryani By Kilo',
      cuisine: 'Hyderabadi • Dum Biryani • Awadhi',
      rating: 4.9,
      reviewsCount: '2.8k',
      deliveryTime: '30-40 min',
      deliveryFee: 0, // Free delivery
      priceRange: '₹₹',
      offer: 'FREE DELIVERY',
      distance: '3.1 km',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1200&q=80',
      description: 'Slow-cooked authentic handi biryanis with fragrant long-grain basmati rice, saffron, and tender marinated cuts.',
      location: 'Koramangala, Bengaluru'
    },
    {
      id: 'res-3',
      name: 'Dosa Plaza & Tiffins',
      cuisine: 'South Indian • Crispy Dosas • Filter Coffee',
      rating: 4.7,
      reviewsCount: '950',
      deliveryTime: '20-30 min',
      deliveryFee: 25,
      priceRange: '₹',
      offer: '15% OFF',
      distance: '1.8 km',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80',
      description: 'Traditional wood-fired tawa dosas, fluffy idlis, crunchy medu vadas, and authentic freshly roasted filter kaapi.',
      location: 'Jayanagar, Bengaluru'
    },
    {
      id: 'res-4',
      name: 'Punjab Grill Dhaba',
      cuisine: 'Punjabi • Paneer Specials • Dal Makhani',
      rating: 4.6,
      reviewsCount: '1.1k',
      deliveryTime: '25-35 min',
      deliveryFee: 30,
      priceRange: '₹₹',
      offer: '₹100 FLAT OFF',
      distance: '2.9 km',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
      description: 'Soulful Highway Punjabi dhaba taste featuring slow-simmered Dal Makhani, Paneer Tikka Masala, and stuffed kulchas.',
      location: 'HSR Layout, Bengaluru'
    },
    {
      id: 'res-5',
      name: 'Pizza Express Italia',
      cuisine: 'Italian • Wood-fired Pizza • Garlic Bread',
      rating: 4.7,
      reviewsCount: '1.8k',
      deliveryTime: '30-45 min',
      deliveryFee: 0,
      priceRange: '₹₹₹',
      offer: '20% OFF',
      distance: '4.0 km',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1200&q=80',
      description: 'Artisanal wood-fired pizzas topped with fresh buffalo mozzarella, hand-stretched sourdough, and authentic San Marzano sauces.',
      location: 'Lavelle Road, Bengaluru'
    },
    {
      id: 'res-6',
      name: 'Burger Singh & Fries',
      cuisine: 'Gourmet Burgers • Indian Flavors • Shakes',
      rating: 4.5,
      reviewsCount: '2.1k',
      deliveryTime: '20-30 min',
      deliveryFee: 25,
      priceRange: '₹₹',
      offer: 'BUY 1 GET 1 FREE',
      distance: '1.5 km',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
      description: 'Juicy handcrafted burgers infused with bold Indian tandoori spices, gourmet cheese blends, and crispy peri-peri fries.',
      location: 'Whitefield, Bengaluru'
    },
    {
      id: 'res-7',
      name: 'Spice Symphony Asian',
      cuisine: 'Pan-Asian • Dim Sums • Hakka Noodles',
      rating: 4.6,
      reviewsCount: '870',
      deliveryTime: '30-40 min',
      deliveryFee: 40,
      priceRange: '₹₹',
      offer: '10% OFF',
      distance: '3.8 km',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
      description: 'Wok-tossed Hakka noodles, steaming hot dim sums, crispy chili paneer, and authentic Thai green curries.',
      location: 'MG Road, Bengaluru'
    },
    {
      id: 'res-8',
      name: 'Sweet Bengal & Mithai',
      cuisine: 'Bengali Sweets • Desserts • Kulfi',
      rating: 4.9,
      reviewsCount: '3.2k',
      deliveryTime: '15-25 min',
      deliveryFee: 20,
      priceRange: '₹',
      offer: 'SPECIAL SWEET BOX',
      distance: '1.2 km',
      image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
      description: 'Legendary Bengali sweet house serving melt-in-mouth soft Rasgullas, baked Rosogolla, Malai Kulfi, and hot Gulab Jamun.',
      location: 'BTM Layout, Bengaluru'
    }
  ],

  // 30+ Dishes in Indian Context with Indian Rupee (₹) Pricing
  dishes: [
    // The Royal Tandoor
    {
      id: 'dish-1',
      restaurantId: 'res-1',
      restaurantName: 'The Royal Tandoor',
      name: 'Butter Chicken Royale',
      description: 'Tender tandoor-roasted chicken simmered in a velvety tomato, butter, and cashew gravy infused with dried fenugreek.',
      price: 360,
      category: 'north-indian',
      isVeg: false,
      rating: 4.9,
      reviewsCount: 420,
      calories: 680,
      prepTime: '25 min',
      allergens: ['Dairy', 'Nuts'],
      image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Half (Serves 1)', priceMultiplier: 1, extra: 0 },
        { label: 'Full (Serves 2-3)', priceMultiplier: 1.6, extra: 210 }
      ],
      addOns: [
        { name: 'Garlic Butter Naan (2 pcs)', price: 80 },
        { name: 'Jeera Basmati Rice', price: 110 },
        { name: 'Extra Makhani Gravy', price: 60 }
      ]
    },
    {
      id: 'dish-2',
      restaurantId: 'res-1',
      restaurantName: 'The Royal Tandoor',
      name: 'Paneer Tikka Masala',
      description: 'Char-grilled cottage cheese cubes tossed with bell peppers and onions in a spiced onion-tomato masala sauce.',
      price: 320,
      category: 'north-indian',
      isVeg: true,
      rating: 4.8,
      reviewsCount: 310,
      calories: 520,
      prepTime: '20 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Standard Portion', priceMultiplier: 1, extra: 0 },
        { label: 'Jumbo Feast', priceMultiplier: 1.5, extra: 160 }
      ],
      addOns: [
        { name: 'Butter Naan (2 pcs)', price: 70 },
        { name: 'Boondi Raita', price: 50 },
        { name: 'Green Salad & Chutney', price: 30 }
      ]
    },
    {
      id: 'dish-3',
      restaurantId: 'res-1',
      restaurantName: 'The Royal Tandoor',
      name: 'Tandoori Chicken Platter',
      description: 'Whole spring chicken marinated overnight in Kashmiri red chili, yogurt, and aromatic garam masala, roasted to perfection.',
      price: 380,
      category: 'north-indian',
      isVeg: false,
      rating: 4.9,
      reviewsCount: 512,
      calories: 750,
      prepTime: '30 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Half Platter (4 pcs)', priceMultiplier: 1, extra: 0 },
        { label: 'Full Platter (8 pcs)', priceMultiplier: 1.8, extra: 300 }
      ],
      addOns: [
        { name: 'Mint Coriander Dip', price: 25 },
        { name: 'Rumali Roti (2 pcs)', price: 60 }
      ]
    },

    // Biryani By Kilo
    {
      id: 'dish-4',
      restaurantId: 'res-2',
      restaurantName: 'Biryani By Kilo',
      name: 'Hyderabadi Dum Chicken Biryani',
      description: 'Kachhi dum biryani layered with marinated chicken, saffron milk, caramelized fried onions, and served with spicy salan and raita.',
      price: 340,
      category: 'biryani',
      isVeg: false,
      rating: 4.9,
      reviewsCount: 890,
      calories: 780,
      prepTime: '25 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Single Handi (1/2 kg)', priceMultiplier: 1, extra: 0 },
        { label: 'Family Handi (1 kg)', priceMultiplier: 1.75, extra: 250 }
      ],
      addOns: [
        { name: 'Extra Mirchi Ka Salan', price: 40 },
        { name: 'Boiled Egg (2 pcs)', price: 30 },
        { name: 'Gulab Jamun (2 pcs)', price: 60 }
      ]
    },
    {
      id: 'dish-5',
      restaurantId: 'res-2',
      restaurantName: 'Biryani By Kilo',
      name: 'Nawabi Veg Dum Biryani',
      description: 'Seasonal fresh farm vegetables, paneer cubes, and roasted cashews cooked with aromatic long basmati rice on slow fire in clay handi.',
      price: 280,
      category: 'biryani',
      isVeg: true,
      rating: 4.7,
      reviewsCount: 410,
      calories: 610,
      prepTime: '20 min',
      allergens: ['Dairy', 'Nuts'],
      image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Single Pot (1/2 kg)', priceMultiplier: 1, extra: 0 },
        { label: 'Double Pot (1 kg)', priceMultiplier: 1.7, extra: 190 }
      ],
      addOns: [
        { name: 'Cucumber Mint Raita', price: 40 },
        { name: 'Roasted Masala Papad (2 pcs)', price: 30 }
      ]
    },
    {
      id: 'dish-6',
      restaurantId: 'res-2',
      restaurantName: 'Biryani By Kilo',
      name: 'Lucknowi Mutton Biryani',
      description: 'Melt-in-the-mouth succulent tender mutton pieces layered with mildly fragrant basmati rice, kewra, and clarified butter.',
      price: 450,
      category: 'biryani',
      isVeg: false,
      rating: 4.9,
      reviewsCount: 620,
      calories: 860,
      prepTime: '30 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Single Pot (1/2 kg)', priceMultiplier: 1, extra: 0 },
        { label: 'Feast Handi (1 kg)', priceMultiplier: 1.8, extra: 360 }
      ],
      addOns: [
        { name: 'Special Mutton Gravy', price: 70 },
        { name: 'Burani Garlic Raita', price: 45 }
      ]
    },

    // Dosa Plaza
    {
      id: 'dish-7',
      restaurantId: 'res-3',
      restaurantName: 'Dosa Plaza & Tiffins',
      name: 'Mysore Masala Dosa',
      description: 'Crisp golden crepe smeared with spicy fiery red garlic-chili paste, stuffed with spiced potato masala and dollop of fresh butter.',
      price: 160,
      category: 'south-indian',
      isVeg: true,
      rating: 4.8,
      reviewsCount: 780,
      calories: 390,
      prepTime: '15 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Regular Dosa', priceMultiplier: 1, extra: 0 },
        { label: 'Cheese Burst Dosa', priceMultiplier: 1.3, extra: 50 }
      ],
      addOns: [
        { name: 'Extra Sambar (Large)', price: 30 },
        { name: 'Ghee Podi Sprinkle', price: 35 },
        { name: 'Crispy Medu Vada (1 pc)', price: 40 }
      ]
    },
    {
      id: 'dish-8',
      restaurantId: 'res-3',
      restaurantName: 'Dosa Plaza & Tiffins',
      name: 'Ghee Roast Idli Platter',
      description: 'Bite-sized mini steamed rice idlis tossed in pure aromatic desi ghee and flavorful gun powder (karam podi).',
      price: 140,
      category: 'south-indian',
      isVeg: true,
      rating: 4.7,
      reviewsCount: 390,
      calories: 310,
      prepTime: '10 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: '14 Mini Idlis', priceMultiplier: 1, extra: 0 }
      ],
      addOns: [
        { name: 'Authentic Filter Coffee', price: 45 },
        { name: 'Coconut Chutney Tub', price: 20 }
      ]
    },

    // Punjab Grill Dhaba
    {
      id: 'dish-9',
      restaurantId: 'res-4',
      restaurantName: 'Punjab Grill Dhaba',
      name: 'Dal Makhani Bukhara Style',
      description: 'Black lentils slow-cooked overnight over charcoal with butter, fresh cream, and ripe plum tomatoes.',
      price: 260,
      category: 'north-indian',
      isVeg: true,
      rating: 4.9,
      reviewsCount: 650,
      calories: 460,
      prepTime: '15 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Single Serving', priceMultiplier: 1, extra: 0 },
        { label: 'Family Portion', priceMultiplier: 1.6, extra: 150 }
      ],
      addOns: [
        { name: 'Amritsari Kulcha (1 pc)', price: 65 },
        { name: 'Sirka Pickled Onions', price: 20 }
      ]
    },
    {
      id: 'dish-10',
      restaurantId: 'res-4',
      restaurantName: 'Punjab Grill Dhaba',
      name: 'Grand Punjabi Thali Combo',
      description: 'Complete wholesome meal with Paneer Butter Masala, Dal Makhani, Mix Veg, 2 Butter Naan, Jeera Rice, Gulab Jamun, and Papad.',
      price: 350,
      category: 'thali',
      isVeg: true,
      rating: 4.8,
      reviewsCount: 520,
      calories: 920,
      prepTime: '20 min',
      allergens: ['Dairy', 'Gluten'],
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Standard Thali', priceMultiplier: 1, extra: 0 },
        { label: 'Deluxe Thali (+ Sweet Lassi)', priceMultiplier: 1.25, extra: 90 }
      ],
      addOns: [
        { name: 'Punjabi Sweet Lassi', price: 70 },
        { name: 'Extra Butter Naan', price: 40 }
      ]
    },

    // Pizza Express Italia
    {
      id: 'dish-11',
      restaurantId: 'res-5',
      restaurantName: 'Pizza Express Italia',
      name: 'Truffle Mushroom & Mozzarella Pizza',
      description: 'Handcrafted sourdough crust topped with roasted wild button mushrooms, truffle oil drizzle, and fresh melted mozzarella.',
      price: 420,
      category: 'pizza',
      isVeg: true,
      rating: 4.8,
      reviewsCount: 390,
      calories: 720,
      prepTime: '25 min',
      allergens: ['Dairy', 'Gluten'],
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Regular 10-inch', priceMultiplier: 1, extra: 0 },
        { label: 'Large 12-inch', priceMultiplier: 1.4, extra: 170 }
      ],
      addOns: [
        { name: 'Cheesy Garlic Bread', price: 130 },
        { name: 'Extra Mozzarella Topping', price: 70 },
        { name: 'Jalapeno Dip', price: 40 }
      ]
    },
    {
      id: 'dish-12',
      restaurantId: 'res-5',
      restaurantName: 'Pizza Express Italia',
      name: 'Paneer Tikka Fusion Pizza',
      description: 'Thin crust Italian pizza with spiced tandoori paneer tikka, crunchy capsicum, red onions, and coriander pesto.',
      price: 380,
      category: 'pizza',
      isVeg: true,
      rating: 4.7,
      reviewsCount: 450,
      calories: 690,
      prepTime: '20 min',
      allergens: ['Dairy', 'Gluten'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Regular 10-inch', priceMultiplier: 1, extra: 0 },
        { label: 'Large 12-inch', priceMultiplier: 1.4, extra: 150 }
      ],
      addOns: [
        { name: 'Peri Peri Dip', price: 35 },
        { name: 'Coke Zero (300ml)', price: 40 }
      ]
    },

    // Burger Singh
    {
      id: 'dish-13',
      restaurantId: 'res-6',
      restaurantName: 'Burger Singh & Fries',
      name: 'Crispy Paneer Maharaja Burger',
      description: 'Thick herb-crusted crispy cottage cheese patty, cheddar slice, tandoori spicy mayo, and crisp lettuce in toasted sesame brioche.',
      price: 210,
      category: 'burgers',
      isVeg: true,
      rating: 4.6,
      reviewsCount: 680,
      calories: 590,
      prepTime: '15 min',
      allergens: ['Dairy', 'Gluten'],
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Single Patty', priceMultiplier: 1, extra: 0 },
        { label: 'Double Patty Feast', priceMultiplier: 1.45, extra: 95 }
      ],
      addOns: [
        { name: 'Peri Peri Fries', price: 90 },
        { name: 'Extra Cheese Slice', price: 30 },
        { name: 'Caramelized Onions', price: 25 }
      ]
    },
    {
      id: 'dish-14',
      restaurantId: 'res-6',
      restaurantName: 'Burger Singh & Fries',
      name: 'Tandoori Fried Chicken Burger',
      description: 'Golden fried juicy chicken breast fillet bathed in secret Amritsari tandoori spices and topped with crunchy coleslaw.',
      price: 240,
      category: 'burgers',
      isVeg: false,
      rating: 4.8,
      reviewsCount: 920,
      calories: 660,
      prepTime: '15 min',
      allergens: ['Gluten', 'Eggs'],
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Single Patty', priceMultiplier: 1, extra: 0 },
        { label: 'Double Chicken Loaded', priceMultiplier: 1.5, extra: 120 }
      ],
      addOns: [
        { name: 'Cheesy Fries', price: 110 },
        { name: 'Choco Lava Cake', price: 80 }
      ]
    },

    // Spice Symphony Asian
    {
      id: 'dish-15',
      restaurantId: 'res-7',
      restaurantName: 'Spice Symphony Asian',
      name: 'Chili Garlic Hakka Noodles',
      description: 'Wok-tossed fresh wheat noodles with crunchy julienned bell peppers, spring onions, burnt garlic, and spicy red chili sambal.',
      price: 220,
      category: 'north-indian', // asian
      isVeg: true,
      rating: 4.6,
      reviewsCount: 340,
      calories: 480,
      prepTime: '15 min',
      allergens: ['Gluten', 'Soy'],
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Regular Bowl', priceMultiplier: 1, extra: 0 }
      ],
      addOns: [
        { name: 'Veg Manchurian Gravy (4 pcs)', price: 120 },
        { name: 'Crispy Corn Salt & Pepper', price: 90 }
      ]
    },

    // Sweet Bengal
    {
      id: 'dish-16',
      restaurantId: 'res-8',
      restaurantName: 'Sweet Bengal & Mithai',
      name: 'Royal Kesariya Gulab Jamun (4 pcs)',
      description: 'Soft golden khoya dumplings fried in pure desi ghee and soaked in warm saffron and cardamom scented rose syrup.',
      price: 150,
      category: 'desserts',
      isVeg: true,
      rating: 4.9,
      reviewsCount: 1100,
      calories: 420,
      prepTime: '5 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Box of 4', priceMultiplier: 1, extra: 0 },
        { label: 'Box of 8', priceMultiplier: 1.8, extra: 120 }
      ],
      addOns: [
        { name: 'Vanilla Ice Cream Scoop', price: 50 }
      ]
    },
    {
      id: 'dish-17',
      restaurantId: 'res-8',
      restaurantName: 'Sweet Bengal & Mithai',
      name: 'Spongy Bengali Rasgulla (4 pcs)',
      description: 'Authentic handmade chenna spheres cooked in light, crystal clear piping sugar syrup. Melt-in-your-mouth perfection.',
      price: 140,
      category: 'desserts',
      isVeg: true,
      rating: 4.8,
      reviewsCount: 890,
      calories: 340,
      prepTime: '5 min',
      allergens: ['Dairy'],
      image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: 'Box of 4', priceMultiplier: 1, extra: 0 }
      ],
      addOns: []
    },
    {
      id: 'dish-18',
      restaurantId: 'res-8',
      restaurantName: 'Sweet Bengal & Mithai',
      name: 'Alphonso Mango Lassi',
      description: 'Thick creamy yogurt smoothie blended with ripe Ratnagiri Alphonso mango pulp and garnished with crushed pistachios.',
      price: 110,
      category: 'beverages',
      isVeg: true,
      rating: 4.9,
      reviewsCount: 650,
      calories: 280,
      prepTime: '5 min',
      allergens: ['Dairy', 'Nuts'],
      image: 'https://images.unsplash.com/photo-1570696516188-ade861b84a49?auto=format&fit=crop&w=800&q=80',
      sizes: [
        { label: '350 ml Cup', priceMultiplier: 1, extra: 0 }
      ],
      addOns: []
    }
  ],

  // Active Promo Coupons in Indian Rupees
  coupons: [
    {
      code: 'FRESH20',
      discountPercent: 20,
      maxDiscount: 150,
      minOrder: 299,
      description: '20% OFF up to ₹150 on orders above ₹299'
    },
    {
      code: 'WELCOME100',
      flatDiscount: 100,
      minOrder: 399,
      description: 'Flat ₹100 OFF on your first order above ₹399'
    },
    {
      code: 'FREESHIP',
      freeDelivery: true,
      minOrder: 199,
      description: 'Free Delivery on orders above ₹199'
    }
  ],

  // Default Demo User Profile (Simulated Auth & LocalStorage Seed)
  defaultUser: {
    name: 'Alex Mercer',
    email: 'alex.mercer@example.com',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
    savedAddresses: [
      {
        id: 'addr-1',
        label: 'Home',
        line1: 'Flat 402, Green Glen Layout',
        line2: 'Outer Ring Road, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560103',
        phone: '+91 98765 43210',
        isDefault: true
      },
      {
        id: 'addr-2',
        label: 'Office',
        line1: 'RMZ Ecospace, Campus 3B, 2nd Floor',
        line2: 'Marathahalli - Sarjapur Outer Ring Rd',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560103',
        phone: '+91 98765 43210',
        isDefault: false
      }
    ],
    wishlist: ['dish-1', 'dish-4', 'dish-7', 'dish-11']
  },

  // Demo Orders for Order History & Reorder Flow
  demoOrders: [
    {
      id: 'FB-84920',
      date: '14 Aug 2026, 08:30 PM',
      restaurantName: 'The Royal Tandoor',
      restaurantId: 'res-1',
      status: 'Delivered',
      items: [
        { name: 'Butter Chicken Royale', quantity: 1, price: 360 },
        { name: 'Garlic Butter Naan', quantity: 2, price: 80 }
      ],
      subtotal: 440,
      deliveryFee: 35,
      taxes: 22,
      discount: 0,
      total: 497,
      paymentMethod: 'UPI (Google Pay)',
      deliveryAddress: 'Flat 402, Green Glen Layout, Bellandur, Bengaluru 560103'
    },
    {
      id: 'FB-71285',
      date: '10 Aug 2026, 01:15 PM',
      restaurantName: 'Biryani By Kilo',
      restaurantId: 'res-2',
      status: 'Delivered',
      items: [
        { name: 'Hyderabadi Dum Chicken Biryani', quantity: 2, price: 340 }
      ],
      subtotal: 680,
      deliveryFee: 0,
      taxes: 34,
      discount: 136,
      total: 578,
      paymentMethod: 'Credit Card',
      deliveryAddress: 'Flat 402, Green Glen Layout, Bellandur, Bengaluru 560103'
    }
  ]
};

// Global helper to format price in Indian Rupees (₹)
function formatPrice(amount) {
  const num = Number(amount) || 0;
  return `₹${num.toFixed(2).replace(/\.00$/, '')}`;
}
