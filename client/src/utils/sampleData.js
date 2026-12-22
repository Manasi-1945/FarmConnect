// Mirror of database/*.json seed records for offline UI preview when API is unavailable
export const SAMPLE_FARMERS = [
  {
    id: "680e10000000000000000001",
    name: "Rajesh Patil",
    city: "Kolhapur",
    state: "Maharashtra",
    region: "Western Maharashtra",
    farmName: "Panchganga Organic Farms",
    bio: "Third-generation vegetable grower specializing in fresh okra, bitter gourd, and seasonal greens.",
    profileImage: "/images/farmer-1.svg",
    rating: 4.8,
    cropCount: 2,
    phone: "9822101101"
  },
  {
    id: "680e10000000000000000002",
    name: "Sunita Jadhav",
    city: "Nashik",
    state: "Maharashtra",
    region: "North Maharashtra",
    farmName: "Sahyadri Green Harvest",
    bio: "Certified organic producer of broccoli, coriander, spinach, and export-grade red onions.",
    profileImage: "/images/farmer-2.svg",
    rating: 4.9,
    cropCount: 4,
    phone: "9822101102"
  },
  {
    id: "680e10000000000000000003",
    name: "Prakash Deshmukh",
    city: "Satara",
    state: "Maharashtra",
    region: "Western Maharashtra",
    farmName: "Krishna Valley Orchards",
    bio: "Cultivating non-GMO tomatoes, potatoes, and hill-grown fresh fruits directly for wholesalers.",
    profileImage: "/images/farmer-3.svg",
    rating: 4.6,
    cropCount: 3,
    phone: "9822101103"
  },
  {
    id: "680e10000000000000000004",
    name: "Meera Kulkarni",
    city: "Sangli",
    state: "Maharashtra",
    region: "Konkan & Southern Maharashtra",
    farmName: "Deccan Fresh Produce",
    bio: "Supplying Alphonso mangoes, apples, nuts, and fresh vegetables straight from farm to market.",
    profileImage: "/images/farmer-4.svg",
    rating: 4.7,
    cropCount: 3,
    phone: "9822101104"
  }
];

export const SAMPLE_PRODUCTS = [
  {
    _id: "680e20000000000000000001",
    name: "Bhendi",
    cropKey: "bhendi",
    category: "Vegetables",
    label: "Fresh Bhendi",
    labelType: "Non-GMO",
    color: "Green",
    description:
      "Bhendi, also known as okra, is a nutrient-rich vegetable prized for its unique texture and versatility in cooking. It adds a subtle flavor and is an excellent source of vitamins and fiber.",
    price: 25.0,
    quantity: 1500,
    unit: "kg",
    location: "Kolhapur, Maharashtra",
    image: "/images/bhendi.svg",
    rating: 4.8,
    reviewCount: 34,
    farmer: SAMPLE_FARMERS[0]
  },
  {
    _id: "680e20000000000000000002",
    name: "Bitter Gourd",
    cropKey: "bitter-gourd",
    category: "Vegetables",
    label: "Organic Bitter Gourd",
    labelType: "Organic",
    color: "Green",
    description:
      "Bitter Gourd is renowned for its distinct bitter flavor and numerous health benefits, including support for blood sugar regulation and improved digestion.",
    price: 50.0,
    quantity: 4000,
    unit: "kg",
    location: "Kolhapur, Maharashtra",
    image: "/images/bitter-gourd.svg",
    rating: 4.7,
    reviewCount: 21,
    farmer: SAMPLE_FARMERS[0]
  },
  {
    _id: "680e20000000000000000003",
    name: "Broccoli",
    cropKey: "broccoli",
    category: "Vegetables",
    label: "Premium Broccoli",
    labelType: "Organic",
    color: "Green",
    description:
      "Broccoli is a powerhouse vegetable packed with vitamins, minerals, and antioxidants. Its crisp florets and tender stems make it ideal for a healthy diet.",
    price: 50.0,
    quantity: 3000,
    unit: "kg",
    location: "Nashik, Maharashtra",
    image: "/images/broccoli.svg",
    rating: 4.9,
    reviewCount: 42,
    farmer: SAMPLE_FARMERS[1]
  },
  {
    _id: "680e20000000000000000004",
    name: "Tomato",
    cropKey: "tomato",
    category: "Vegetables",
    label: "Farm Fresh Tomato",
    labelType: "Non-GMO",
    color: "Red",
    description:
      "Sun-ripened red tomatoes harvested at peak juiciness, ideal for curries, sauces, and daily wholesale supply with consistent firmness.",
    price: 26.0,
    quantity: 2500,
    unit: "kg",
    location: "Satara, Maharashtra",
    image: "/images/tomato.svg",
    rating: 4.6,
    reviewCount: 56,
    farmer: SAMPLE_FARMERS[2]
  },
  {
    _id: "680e20000000000000000005",
    name: "Spinach",
    cropKey: "spinach",
    category: "Vegetables",
    label: "Organic Spinach",
    labelType: "Organic",
    color: "Green",
    description:
      "Crisp, iron-rich green spinach grown without synthetic pesticides. Freshly bunched each morning for direct market dispatch.",
    price: 20.0,
    quantity: 1200,
    unit: "kg",
    location: "Nashik, Maharashtra",
    image: "/images/spinach.svg",
    rating: 4.8,
    reviewCount: 29,
    farmer: SAMPLE_FARMERS[1]
  },
  {
    _id: "680e20000000000000000006",
    name: "Coriander",
    cropKey: "coriander",
    category: "Vegetables",
    label: "Organic Coriander",
    labelType: "Organic",
    color: "Green",
    description:
      "Aromatic fresh coriander leaves harvested with roots intact to retain fragrance and shelf life during transit.",
    price: 20.0,
    quantity: 6000,
    unit: "kg",
    location: "Nashik, Maharashtra",
    image: "/images/coriander.svg",
    rating: 4.7,
    reviewCount: 19,
    farmer: SAMPLE_FARMERS[1]
  },
  {
    _id: "680e20000000000000000007",
    name: "Lady Finger",
    cropKey: "bhendi",
    category: "Vegetables",
    label: "Organic Lady Finger",
    labelType: "Organic",
    color: "Green",
    description:
      "Tender, handpicked lady finger cultivated on Krishna Valley soil. Uniform size for bulk retail and wholesale buyers.",
    price: 28.0,
    quantity: 4500,
    unit: "kg",
    location: "Satara, Maharashtra",
    image: "/images/bhendi.svg",
    rating: 4.5,
    reviewCount: 18,
    farmer: SAMPLE_FARMERS[2]
  },
  {
    _id: "680e20000000000000000008",
    name: "Alphonso Mango",
    cropKey: "mango",
    category: "Fruits",
    label: "Organic Alphonso",
    labelType: "Organic",
    color: "Orange",
    description:
      "Naturally ripened, sweet and aromatic Alphonso mangoes sourced directly from Konkan belt orchards with zero carbide treatment.",
    price: 450.0,
    quantity: 800,
    unit: "kg",
    location: "Sangli, Maharashtra",
    image: "/images/mango.svg",
    rating: 5.0,
    reviewCount: 67,
    farmer: SAMPLE_FARMERS[3]
  },
  {
    _id: "680e20000000000000000009",
    name: "Red Onion",
    cropKey: "onion",
    category: "Vegetables",
    label: "Non-GMO Nashik Onion",
    labelType: "Non-GMO",
    color: "Red",
    description:
      "Grade-A dry cured Nashik red onions known for long storage stability and strong flavor.",
    price: 32.0,
    quantity: 5000,
    unit: "kg",
    location: "Nashik, Maharashtra",
    image: "/images/onion.svg",
    rating: 4.6,
    reviewCount: 48,
    farmer: SAMPLE_FARMERS[1]
  },
  {
    _id: "680e20000000000000000010",
    name: "Potato",
    cropKey: "potato",
    category: "Vegetables",
    label: "Non-GMO Hill Potato",
    labelType: "Non-GMO",
    color: "Yellow",
    description:
      "Clean, low-moisture Satara potatoes packed in ventilated sacks suitable for long-distance wholesale logistics.",
    price: 24.0,
    quantity: 3600,
    unit: "kg",
    location: "Satara, Maharashtra",
    image: "/images/potato.svg",
    rating: 4.4,
    reviewCount: 31,
    farmer: SAMPLE_FARMERS[2]
  },
  {
    _id: "680e20000000000000000011",
    name: "Red Apple",
    cropKey: "apple",
    category: "Fruits",
    label: "Organic Orchard Apple",
    labelType: "Organic",
    color: "Red",
    description:
      "Crisp, glossy red apples carefully graded and crate-packed to ensure zero bruising during transport.",
    price: 160.0,
    quantity: 950,
    unit: "kg",
    location: "Sangli, Maharashtra",
    image: "/images/apple.svg",
    rating: 4.7,
    reviewCount: 26,
    farmer: SAMPLE_FARMERS[3]
  },
  {
    _id: "680e20000000000000000012",
    name: "Almonds",
    cropKey: "almonds",
    category: "Nuts",
    label: "Organic Raw Almonds",
    labelType: "Organic",
    color: "Brown",
    description:
      "Premium unbleached raw almonds rich in protein and vitamin E, cleaned and sealed in food-grade bulk pouches.",
    price: 720.0,
    quantity: 400,
    unit: "kg",
    location: "Sangli, Maharashtra",
    image: "/images/almonds.svg",
    rating: 4.9,
    reviewCount: 38,
    farmer: SAMPLE_FARMERS[3]
  }
];

export const SAMPLE_DEALS = [
  {
    _id: "680e40000000000000000001",
    dealId: "50e636dd-ff5d-4fc4-8e22-480f0f26bbf1",
    createdAt: "2025-04-27T07:00:00.000Z",
    items: [
      { name: "Bhendi", price: 25, quantity: 5000, total: 125000 },
      { name: "Bitter Gourd", price: 40, quantity: 4000, total: 160000 }
    ],
    totalAmount: 285000,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "pending",
    buyerName: "Kriti Patil",
    pickupPoint: "Warehouse",
    shippingAddress: {
      address: "Ruikar Colony, Near Market Yard",
      city: "Kolhapur",
      state: "Maharashtra"
    },
    status: "confirmed"
  },
  {
    _id: "680e40000000000000000002",
    dealId: "7c35a319-a9ac-4870-9607-b5d8cd65ffb3",
    createdAt: "2025-04-27T06:00:00.000Z",
    items: [
      { name: "Coriander", price: 20, quantity: 6000, total: 120000 },
      { name: "Lady Finger", price: 28, quantity: 4500, total: 126000 }
    ],
    totalAmount: 246000,
    paymentMethod: "UPI",
    paymentStatus: "paid",
    buyerName: "Kriti Patil",
    pickupPoint: "Warehouse",
    shippingAddress: {
      address: "Ruikar Colony, Near Market Yard",
      city: "Kolhapur",
      state: "Maharashtra"
    },
    status: "in_transit"
  },
  {
    _id: "680e40000000000000000003",
    dealId: "d032bedf-a8a5-4b4f-9d7e-afd9f2fc912c",
    createdAt: "2025-04-26T09:00:00.000Z",
    items: [{ name: "Bhendi", price: 25, quantity: 58, total: 1450 }],
    totalAmount: 1450,
    paymentMethod: "UPI",
    paymentStatus: "paid",
    buyerName: "Amit Chavan",
    pickupPoint: "Warehouse",
    shippingAddress: {
      address: "Gultekdi Market Yard, Block B-12",
      city: "Pune",
      state: "Maharashtra"
    },
    status: "delivered"
  }
];
