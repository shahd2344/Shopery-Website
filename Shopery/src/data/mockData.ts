export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  rating: number;
  reviews: number;
  category: string;
  badge?: string;
  description?: string;
  sku?: string;
  tags?: string[];
  weight?: string;
  stock?: number;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  count: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

export interface Review {
  id: number;
  userName: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
}

export const categories: Category[] = [
  { id: 1, name: "Fresh Fruit", icon: "🍎", count: 134 },
  { id: 2, name: "Fresh Vegetables", icon: "🥦", count: 150 },
  { id: 3, name: "Meat & Fish", icon: "🥩", count: 54 },
  { id: 4, name: "Snacks", icon: "🍿", count: 47 },
  { id: 5, name: "Beverages", icon: "🧃", count: 43 },
  { id: 6, name: "Beauty & Health", icon: "💄", count: 38 },
  { id: 7, name: "Bread & Bakery", icon: "🍞", count: 15 },
  { id: 8, name: "Baking Needs", icon: "🧁", count: 54 },
  { id: 9, name: "Cooking", icon: "🍳", count: 29 },
  { id: 10, name: "Diabetic Food", icon: "🥗", count: 36 },
  { id: 11, name: "Dish Detergents", icon: "🧴", count: 22 },
  { id: 12, name: "Oil", icon: "🫒", count: 13 },
];

export const products: Product[] = [
  {
    id: 1, name: "Green Apple", price: 14.99, originalPrice: 20.99,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&h=600&fit=crop",
    ],
    rating: 4.5, reviews: 52, category: "Fresh Fruit", badge: "Sale",
    description: "Fresh organic green apples sourced directly from local farms. Crispy, juicy, and perfect for snacking or baking.",
    sku: "FRT-001", tags: ["Organic", "Fresh", "Healthy"], weight: "1 kg", stock: 150,
  },
  {
    id: 2, name: "Fresh Indian Malta", price: 20.00,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=600&h=600&fit=crop",
    ],
    rating: 4, reviews: 15, category: "Fresh Fruit",
    description: "Sweet and tangy Indian Malta oranges, rich in Vitamin C. Handpicked for the best quality.",
    sku: "FRT-002", tags: ["Organic", "Citrus"], weight: "1 kg", stock: 80,
  },
  {
    id: 3, name: "Chinese Cabbage", price: 12.00,
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=600&fit=crop",
    ],
    rating: 5, reviews: 82, category: "Fresh Vegetables",
    description: "Crisp and fresh Chinese cabbage, ideal for stir-fries, salads, and soups. Grown without pesticides.",
    sku: "VEG-001", tags: ["Organic", "Fresh"], weight: "500g", stock: 200,
  },
  {
    id: 4, name: "Green Lettuce", price: 9.00,
    image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=600&h=600&fit=crop",
    ],
    rating: 4.5, reviews: 34, category: "Fresh Vegetables",
    description: "Fresh green lettuce leaves, perfect for salads and sandwiches.",
    sku: "VEG-002", tags: ["Organic"], weight: "300g", stock: 120,
  },
  
  {
    id: 7, name: "Corn", price: 20.00,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&h=600&fit=crop",
    ],
    rating: 5, reviews: 68, category: "Fresh Vegetables",
    description: "Sweet and tender corn on the cob. Perfect for grilling or boiling.",
    sku: "VEG-005", tags: ["Organic", "Fresh"], weight: "1 kg", stock: 150,
  },
  {
    id: 8, name: "Fresh Cauliflower", price: 12.00,
    image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=600&h=600&fit=crop",
    ],
    rating: 4.5, reviews: 91, category: "Fresh Vegetables",
    description: "White and fresh cauliflower heads, great for curries, soups, and roasting.",
    sku: "VEG-006", tags: ["Organic"], weight: "700g", stock: 100,
  },
  {
    id: 9, name: "Green Capsicum", price: 9.00,
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&h=600&fit=crop",
    ],
    rating: 4, reviews: 12, category: "Fresh Vegetables",
    description: "Crunchy green bell peppers, perfect for salads, stir-fries, and stuffing.",
    sku: "VEG-007", tags: ["Fresh"], weight: "500g", stock: 85,
  },
  
  {
    id: 11, name: "Surjapur Mango", price: 45.00,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&h=600&fit=crop",
    ],
    rating: 4.5, reviews: 33, category: "Fresh Fruit",
    description: "Premium Surjapur mangoes, sweet and aromatic. The king of fruits.",
    sku: "FRT-003", tags: ["Premium", "Seasonal"], weight: "1 kg", stock: 60,
  },
  {
    id: 12, name: "Fresh Oranges", price: 15.00,
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1547514701-42782101795e?w=600&h=600&fit=crop",
    ],
    rating: 4, reviews: 56, category: "Fresh Fruit",
    description: "Juicy and sweet oranges, packed with vitamins and minerals.",
    sku: "FRT-004", tags: ["Organic", "Citrus"], weight: "1 kg", stock: 140,
  },
  {
    id: 13, name: "Chicken Breast", price: 35.00, originalPrice: 42.00,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=600&fit=crop"],
    rating: 4.5, reviews: 78, category: "Meat & Fish", badge: "Sale",
    description: "Fresh boneless chicken breast, lean and protein-rich.",
    sku: "MF-001", tags: ["Fresh", "Protein"], weight: "1 kg", stock: 50,
  },
  {
    id: 14, name: "Fresh Salmon", price: 55.00,
    image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=600&h=600&fit=crop"],
    rating: 5, reviews: 44, category: "Meat & Fish",
    description: "Premium Atlantic salmon fillet, rich in omega-3 fatty acids.",
    sku: "MF-002", tags: ["Premium", "Omega-3"], weight: "500g", stock: 30,
  },
  {
    id: 15, name: "Mixed Nuts Pack", price: 28.00,
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=600&fit=crop"],
    rating: 4, reviews: 62, category: "Snacks",
    description: "A healthy mix of almonds, cashews, walnuts, and pistachios.",
    sku: "SNK-001", tags: ["Healthy", "Organic"], weight: "500g", stock: 200,
  },
  {
    id: 16, name: "Organic Green Tea", price: 12.00,
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1556881286-fc6915169721?w=600&h=600&fit=crop"],
    rating: 4.5, reviews: 95, category: "Beverages",
    description: "Premium organic green tea leaves, rich in antioxidants.",
    sku: "BEV-001", tags: ["Organic", "Healthy"], weight: "200g", stock: 180,
  },
  {
    id: 17, name: "Whole Wheat Bread", price: 5.00,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop"],
    rating: 4, reviews: 38, category: "Bread & Bakery",
    description: "Freshly baked whole wheat bread, soft and nutritious.",
    sku: "BK-001", tags: ["Fresh", "Whole Grain"], weight: "400g", stock: 75,
  },
  {
    id: 18, name: "Strawberries", price: 18.00, originalPrice: 24.00,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=600&fit=crop"],
    rating: 5, reviews: 102, category: "Fresh Fruit", badge: "Sale",
    description: "Sweet and juicy organic strawberries, hand-picked fresh.",
    sku: "FRT-005", tags: ["Organic", "Seasonal"], weight: "500g", stock: 65,
  },
  {
    id: 19, name: "Red Onions", price: 4.00,
    image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=600&h=600&fit=crop"],
    rating: 4, reviews: 29, category: "Fresh Vegetables",
    description: "Fresh red onions, essential for every kitchen.",
    sku: "VEG-009", tags: ["Fresh"], weight: "1 kg", stock: 400,
  },
  {
    id: 20, name: "Olive Oil Extra Virgin", price: 32.00,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop",
    images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=600&fit=crop"],
    rating: 5, reviews: 87, category: "Oil",
    description: "Cold-pressed extra virgin olive oil, perfect for cooking and dressing.",
    sku: "OIL-001", tags: ["Organic", "Premium"], weight: "750ml", stock: 90,
  },
];

export const productReviews: Review[] = [
  { id: 1, userName: "MOhammed Ali", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", rating: 5, date: "Jan 15, 2026", text: "Excellent quality! The produce was fresh and arrived on time. Will definitely order again." },
  { id: 2, userName: "Ahmed Asaad", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face", rating: 4, date: "Feb 2, 2026", text: "Good quality overall. The packaging could have been better, but the products were fresh." },
  { id: 3, userName: "Noor Ali", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face", rating: 5, date: "Mar 10, 2026", text: "Absolutely love it! The taste is amazing and it's organic too. Best purchase this month." },
];

export const testimonials: Testimonial[] = [
  { id: 1, name: "MOhammed Ali", role: "Customer", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", text: "I’m really impressed with the quality of the fresh fruits and vegetables. Everything arrived on time and perfectly packed. Highly recommended!", rating: 5 },
  { id: 2, name: "Salma Asaad", role: "Customer", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face", text: "Great prices, fast delivery, and excellent customer service. Shopping here makes my weekly groceries so much easier.", rating: 4 },
  { id: 3, name: "Noor Ahmed", role: "Customer", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face", text: "The products are always fresh and clean. I love how simple and smooth the ordering process is. This is now my favorite grocery store!", rating: 5 },
];

export const blogPosts: BlogPost[] = [
  { 
    id: 1, 
    title: "5 Tips for Choosing the Freshest Fruits and Vegetables", 
    image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=400&h=300&fit=crop", 
    date: "Feb 2, 2026", 
    author: "Admin", 
    excerpt: "Learn how to pick fresh produce like a pro by checking color, texture, and seasonal availability...", 
    category: "Food" 
  },
  { 
    id: 2, 
    title: "Why Seasonal Produce Is Better for Your Health", 
    image: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=400&h=300&fit=crop", 
    date: "Jan 18, 2026", 
    author: "Admin", 
    excerpt: "Seasonal fruits and vegetables are richer in nutrients and flavor. Discover the benefits of eating with the seasons...", 
    category: "Health" 
  },
  { 
    id: 3, 
    title: "Easy Weekly Meal Planning with Fresh Groceries", 
    image: "https://images.unsplash.com/photo-1478144592103-25e218a04891?w=400&h=300&fit=crop", 
    date: "Dec 28, 2025", 
    author: "Admin", 
    excerpt: "Save time and money by planning your meals ahead. Here’s a simple guide to organizing your weekly grocery list...", 
    category: "Lifestyle" 
  },
];

export const partners = [
  "Mango", "Organic", "FreshMart", "GreenLife", "NatureBio", "EcoFarm"
];
