// ============================================================
// GreenLoop Mock Data Layer
// Production-ready schema running in-memory for MVP
// ============================================================

export type UserRole = 'user' | 'shopowner' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // hashed in production
  avatar: string;
  role: UserRole;
  bio: string;
  points: number;
  totalEarned: number;
  totalSpent: number;
  co2Saved: number; // kg
  joinedAt: string;
  badges: string[];
  followersCount: number;
  followingCount: number;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  title: string;
  content: string;
  imageUrl: string;
  category: EcoCategory;
  tags: string[];
  pointsAwarded: number;
  co2Impact: number; // kg CO2 saved
  likes: string[]; // user ids
  comments: Comment[];
  createdAt: string;
  verified: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'earn' | 'spend';
  amount: number;
  description: string;
  action: string;
  createdAt: string;
}

export interface Reward {
  id: string;
  shopId: string;
  shopName: string;
  shopLogo: string;
  title: string;
  description: string;
  pointsCost: number;
  category: string;
  discount: string;
  imageUrl: string;
  stock: number;
  expiresAt: string;
  redemptions: number;
}

export interface Shop {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  logo: string;
  coverImage: string;
  category: string;
  address: string;
  city: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  ecoScore: number; // 0-100
  tags: string[];
  offers: Reward[];
}

export type EcoCategory =
  | 'recycling'
  | 'energy'
  | 'transport'
  | 'food'
  | 'nature'
  | 'water'
  | 'fashion'
  | 'community';

export const ECO_CATEGORIES: { id: EcoCategory; label: string; emoji: string; color: string }[] = [
  { id: 'recycling', label: 'Recycling', emoji: '♻️', color: '#22c55e' },
  { id: 'energy', label: 'Clean Energy', emoji: '⚡', color: '#f59e0b' },
  { id: 'transport', label: 'Green Transport', emoji: '🚲', color: '#3b82f6' },
  { id: 'food', label: 'Eco Food', emoji: '🥗', color: '#84cc16' },
  { id: 'nature', label: 'Nature', emoji: '🌿', color: '#10b981' },
  { id: 'water', label: 'Water Saving', emoji: '💧', color: '#06b6d4' },
  { id: 'fashion', label: 'Slow Fashion', emoji: '👕', color: '#8b5cf6' },
  { id: 'community', label: 'Community', emoji: '🤝', color: '#f97316' },
];

// ============================================================
// SEED DATA
// ============================================================

export const USERS: User[] = [
  {
    id: 'u1',
    name: 'Aria Chen',
    email: 'aria@example.com',
    password: 'hashed_password_1',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aria&backgroundColor=b6e3f4',
    role: 'user',
    bio: 'Zero-waste lifestyle advocate 🌱 | Plant-based foodie | Cyclist',
    points: 2840,
    totalEarned: 4200,
    totalSpent: 1360,
    co2Saved: 127.5,
    joinedAt: '2025-09-01T00:00:00Z',
    badges: ['🌱 Early Adopter', '♻️ Recycling Pro', '🚲 Bike Commuter', '⭐ Top Contributor'],
    followersCount: 312,
    followingCount: 87,
  },
  {
    id: 'u2',
    name: 'Marcus Webb',
    email: 'marcus@example.com',
    password: 'hashed_password_2',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus&backgroundColor=d1d4f9',
    role: 'user',
    bio: 'Solar energy geek ☀️ | EV driver | Urban gardener',
    points: 1560,
    totalEarned: 2800,
    totalSpent: 1240,
    co2Saved: 89.2,
    joinedAt: '2025-10-15T00:00:00Z',
    badges: ['⚡ Energy Saver', '🌿 Green Thumb'],
    followersCount: 145,
    followingCount: 203,
  },
  {
    id: 'u3',
    name: 'Sofia Reyes',
    email: 'sofia@example.com',
    password: 'hashed_password_3',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia&backgroundColor=c0aede',
    role: 'user',
    bio: 'Thrift queen 👑 | Vegan chef | Climate activist',
    points: 3720,
    totalEarned: 5100,
    totalSpent: 1380,
    co2Saved: 201.8,
    joinedAt: '2025-08-20T00:00:00Z',
    badges: ['🌱 Early Adopter', '👕 Fashion Forward', '🥗 Plant Warrior', '🏆 Eco Champion'],
    followersCount: 521,
    followingCount: 112,
  },
  {
    id: 'u4',
    name: 'Admin',
    email: 'admin@greenloop.io',
    password: 'admin_hashed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin&backgroundColor=ffd5dc',
    role: 'admin',
    bio: 'GreenLoop Platform Admin',
    points: 9999,
    totalEarned: 9999,
    totalSpent: 0,
    co2Saved: 500,
    joinedAt: '2025-01-01T00:00:00Z',
    badges: ['🛡️ Admin'],
    followersCount: 0,
    followingCount: 0,
  },
  {
    id: 'u5',
    name: 'EcoMart Owner',
    email: 'shop@ecomart.com',
    password: 'shop_hashed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ecomart&backgroundColor=b6e3f4',
    role: 'shopowner',
    bio: 'Owner of EcoMart — your sustainable superstore',
    points: 0,
    totalEarned: 0,
    totalSpent: 0,
    co2Saved: 0,
    joinedAt: '2025-06-01T00:00:00Z',
    badges: ['🏪 Partner Shop'],
    followersCount: 0,
    followingCount: 0,
  },
];

export const POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: 'Aria Chen',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aria&backgroundColor=b6e3f4',
    title: 'Turned old tires into a garden planter! 🌻',
    content: 'Instead of sending 4 worn-out tires to the landfill, I spent a weekend transforming them into raised garden beds. Filled with compost and growing tomatoes, basil, and peppers now. Total cost: $0 (used leftover paint from home). #UpcycleEverything',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    category: 'recycling',
    tags: ['upcycle', 'garden', 'DIY', 'zero-waste'],
    pointsAwarded: 75,
    co2Impact: 12.4,
    likes: ['u2', 'u3', 'u5'],
    comments: [
      {
        id: 'c1',
        userId: 'u2',
        userName: 'Marcus Webb',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus&backgroundColor=d1d4f9',
        content: 'This is brilliant! I have 6 old tires sitting in my garage 🤯',
        createdAt: '2026-03-15T10:30:00Z',
      },
      {
        id: 'c2',
        userId: 'u3',
        userName: 'Sofia Reyes',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia&backgroundColor=c0aede',
        content: 'Love it! The tomatoes will grow amazingly in those planters 🍅',
        createdAt: '2026-03-15T11:15:00Z',
      },
    ],
    createdAt: '2026-03-15T09:00:00Z',
    verified: true,
  },
  {
    id: 'p2',
    userId: 'u3',
    userName: 'Sofia Reyes',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia&backgroundColor=c0aede',
    title: '30-day thrift challenge — I bought NOTHING new! 👕',
    content: 'Completed the 30-day secondhand clothing challenge. Found 12 amazing pieces at thrift stores, saved approximately $340 vs retail prices, and prevented 47kg of textile waste. Here\'s my complete haul — every item has a story!',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    category: 'fashion',
    tags: ['thrift', 'secondhand', 'fashion', 'challenge'],
    pointsAwarded: 120,
    co2Impact: 47.0,
    likes: ['u1', 'u2'],
    comments: [
      {
        id: 'c3',
        userId: 'u1',
        userName: 'Aria Chen',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aria&backgroundColor=b6e3f4',
        content: 'Wow 47kg of waste prevented?! That\'s incredible Sofia! 🙌',
        createdAt: '2026-03-14T14:00:00Z',
      },
    ],
    createdAt: '2026-03-14T12:00:00Z',
    verified: true,
  },
  {
    id: 'p3',
    userId: 'u2',
    userName: 'Marcus Webb',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus&backgroundColor=d1d4f9',
    title: 'Year 1 with solar panels — the numbers! ☀️',
    content: 'One year in with my 6kW rooftop solar system. Generated 8,200 kWh this year — that\'s 4.1 tonnes of CO₂ avoided. Electricity bill went from $180/month to $12/month. Payback period on track for 5.5 years. Best eco investment I\'ve ever made.',
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    category: 'energy',
    tags: ['solar', 'renewable', 'energy', 'ROI'],
    pointsAwarded: 200,
    co2Impact: 4100,
    likes: ['u1', 'u3', 'u5'],
    comments: [],
    createdAt: '2026-03-13T16:00:00Z',
    verified: true,
  },
  {
    id: 'p4',
    userId: 'u1',
    userName: 'Aria Chen',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aria&backgroundColor=b6e3f4',
    title: 'Bike-to-work month: 23 days, 0 car trips 🚲',
    content: 'Completed a full month commuting by bicycle to work (12km each way). Total distance: 552km. CO₂ avoided: 85kg. Calories burned: ~18,000. I feel amazing and my bike is getting more love than ever. Who else is joining the bike-to-work revolution?',
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80',
    category: 'transport',
    tags: ['cycling', 'commute', 'health', 'zerocars'],
    pointsAwarded: 90,
    co2Impact: 85.0,
    likes: ['u2', 'u3'],
    comments: [
      {
        id: 'c4',
        userId: 'u3',
        userName: 'Sofia Reyes',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia&backgroundColor=c0aede',
        content: 'Incredible dedication! I\'ve been thinking of doing the same 🚴‍♀️',
        createdAt: '2026-03-12T09:30:00Z',
      },
    ],
    createdAt: '2026-03-12T08:00:00Z',
    verified: true,
  },
  {
    id: 'p5',
    userId: 'u3',
    userName: 'Sofia Reyes',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia&backgroundColor=c0aede',
    title: 'Growing 40% of my own food 🥬',
    content: 'After 18 months of urban farming, my balcony now produces about 40% of the vegetables I consume. Herbs, lettuce, kale, tomatoes, cucumbers — all organic, all free after setup. Here\'s my full setup tour and what I learned the hard way.',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    category: 'food',
    tags: ['urbangarden', 'homegrown', 'organic', 'foodforest'],
    pointsAwarded: 110,
    co2Impact: 28.5,
    likes: ['u1', 'u2'],
    comments: [],
    createdAt: '2026-03-11T10:00:00Z',
    verified: true,
  },
  {
    id: 'p6',
    userId: 'u2',
    userName: 'Marcus Webb',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus&backgroundColor=d1d4f9',
    title: 'Planted 50 trees with our local community! 🌳',
    content: 'Organized a tree-planting drive with 15 volunteers from our neighborhood. We planted 50 native saplings in the local park — oak, maple, and cherry trees. These trees will absorb an estimated 1 tonne of CO₂ per year once mature.',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
    category: 'nature',
    tags: ['trees', 'reforestation', 'community', 'biodiversity'],
    pointsAwarded: 150,
    co2Impact: 1000,
    likes: ['u1', 'u3', 'u5'],
    comments: [],
    createdAt: '2026-03-10T07:00:00Z',
    verified: true,
  },
];

export const SHOPS: Shop[] = [
  {
    id: 's1',
    ownerId: 'u5',
    name: 'EcoMart',
    description: 'Your one-stop sustainable superstore. Plastic-free, organic, and ethically sourced products only.',
    logo: '🌿',
    coverImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
    category: 'Grocery & Food',
    address: '42 Green Street',
    city: 'Portland, OR',
    rating: 4.8,
    reviewCount: 234,
    verified: true,
    ecoScore: 96,
    tags: ['organic', 'plastic-free', 'local', 'bulk'],
    offers: [],
  },
  {
    id: 's2',
    ownerId: 'u5',
    name: 'SolarPeak Energy',
    description: 'Residential and commercial solar installation. 15 years experience, certified green installer.',
    logo: '☀️',
    coverImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    category: 'Energy & Home',
    address: '18 Sunshine Ave',
    city: 'Austin, TX',
    rating: 4.9,
    reviewCount: 89,
    verified: true,
    ecoScore: 98,
    tags: ['solar', 'renewable', 'installation', 'battery'],
    offers: [],
  },
  {
    id: 's3',
    ownerId: 'u5',
    name: 'ThreadCycle',
    description: 'Premium secondhand fashion. Curated vintage and pre-loved clothing, zero fast fashion.',
    logo: '👕',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    category: 'Fashion',
    address: '7 Reclaim Road',
    city: 'Brooklyn, NY',
    rating: 4.7,
    reviewCount: 412,
    verified: true,
    ecoScore: 91,
    tags: ['secondhand', 'vintage', 'upcycled', 'fashion'],
    offers: [],
  },
  {
    id: 's4',
    ownerId: 'u5',
    name: 'GreenWheels',
    description: 'E-bike rental and sales, plus EV charging stations. Making green transport accessible.',
    logo: '🚲',
    coverImage: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80',
    category: 'Transport',
    address: '99 Pedal Place',
    city: 'Amsterdam',
    rating: 4.6,
    reviewCount: 178,
    verified: true,
    ecoScore: 95,
    tags: ['ebike', 'EV', 'rental', 'charging'],
    offers: [],
  },
  {
    id: 's5',
    ownerId: 'u5',
    name: 'RootKitchen',
    description: 'Plant-based restaurant using 100% locally sourced, seasonal ingredients. Zero food waste policy.',
    logo: '🥗',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    category: 'Food & Dining',
    address: '3 Harvest Lane',
    city: 'San Francisco, CA',
    rating: 4.9,
    reviewCount: 567,
    verified: true,
    ecoScore: 99,
    tags: ['vegan', 'local', 'seasonal', 'zero-waste'],
    offers: [],
  },
];

export const REWARDS: Reward[] = [
  {
    id: 'r1',
    shopId: 's1',
    shopName: 'EcoMart',
    shopLogo: '🌿',
    title: '20% Off Entire Purchase',
    description: 'Get 20% off any purchase at EcoMart — organic groceries, zero-waste products, and more.',
    pointsCost: 500,
    category: 'Grocery',
    discount: '20% OFF',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
    stock: 50,
    expiresAt: '2026-06-30T00:00:00Z',
    redemptions: 127,
  },
  {
    id: 'r2',
    shopId: 's2',
    shopName: 'SolarPeak Energy',
    shopLogo: '☀️',
    title: 'Free Home Energy Audit',
    description: 'A $150 value — certified energy auditor will visit your home and provide a full report.',
    pointsCost: 800,
    category: 'Energy',
    discount: 'FREE ($150 value)',
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    stock: 20,
    expiresAt: '2026-05-31T00:00:00Z',
    redemptions: 34,
  },
  {
    id: 'r3',
    shopId: 's3',
    shopName: 'ThreadCycle',
    shopLogo: '👕',
    title: '3 Items for Price of 2',
    description: 'Buy any 3 secondhand clothing items and the cheapest one is on us!',
    pointsCost: 350,
    category: 'Fashion',
    discount: '3 for 2',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    stock: 100,
    expiresAt: '2026-12-31T00:00:00Z',
    redemptions: 289,
  },
  {
    id: 'r4',
    shopId: 's4',
    shopName: 'GreenWheels',
    shopLogo: '🚲',
    title: '1-Day E-Bike Rental Free',
    description: 'One free day of e-bike rental — explore the city the green way!',
    pointsCost: 600,
    category: 'Transport',
    discount: 'FREE 1-Day Rental',
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80',
    stock: 30,
    expiresAt: '2026-08-31T00:00:00Z',
    redemptions: 91,
  },
  {
    id: 'r5',
    shopId: 's5',
    shopName: 'RootKitchen',
    shopLogo: '🥗',
    title: 'Free Plant-Based Dessert',
    description: 'Enjoy a complimentary dessert with any main course at RootKitchen.',
    pointsCost: 200,
    category: 'Dining',
    discount: 'FREE Dessert',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    stock: 200,
    expiresAt: '2026-12-31T00:00:00Z',
    redemptions: 445,
  },
  {
    id: 'r6',
    shopId: 's1',
    shopName: 'EcoMart',
    shopLogo: '🌿',
    title: 'Free Reusable Starter Kit',
    description: 'Zero-waste starter kit: beeswax wraps, bamboo cutlery, reusable bags, and more.',
    pointsCost: 400,
    category: 'Lifestyle',
    discount: 'FREE Kit ($45 value)',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
    stock: 75,
    expiresAt: '2026-09-30T00:00:00Z',
    redemptions: 213,
  },
  {
    id: 'r7',
    shopId: 's5',
    shopName: 'RootKitchen',
    shopLogo: '🥗',
    title: '15% Off Any Order',
    description: 'Dine in or take away — 15% discount on your total bill at RootKitchen.',
    pointsCost: 300,
    category: 'Dining',
    discount: '15% OFF',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    stock: 150,
    expiresAt: '2026-12-31T00:00:00Z',
    redemptions: 312,
  },
  {
    id: 'r8',
    shopId: 's4',
    shopName: 'GreenWheels',
    shopLogo: '🚲',
    title: '50% Off Monthly E-Bike Pass',
    description: 'Half price on a monthly unlimited e-bike rental pass. Go green every day!',
    pointsCost: 1200,
    category: 'Transport',
    discount: '50% OFF',
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80',
    stock: 15,
    expiresAt: '2026-06-30T00:00:00Z',
    redemptions: 28,
  },
];

export const TRANSACTIONS: Transaction[] = [
  { id: 't1', userId: 'u1', type: 'earn', amount: 75, description: 'Posted eco action', action: 'post_create', createdAt: '2026-03-15T09:00:00Z' },
  { id: 't2', userId: 'u1', type: 'earn', amount: 5, description: 'Liked a post', action: 'post_like', createdAt: '2026-03-14T10:00:00Z' },
  { id: 't3', userId: 'u1', type: 'earn', amount: 10, description: 'Commented on post', action: 'post_comment', createdAt: '2026-03-14T10:05:00Z' },
  { id: 't4', userId: 'u1', type: 'spend', amount: 500, description: 'Redeemed EcoMart 20% offer', action: 'reward_redeem', createdAt: '2026-03-13T14:00:00Z' },
  { id: 't5', userId: 'u1', type: 'earn', amount: 100, description: 'Completed carbon calculator', action: 'carbon_calc', createdAt: '2026-03-12T16:00:00Z' },
  { id: 't6', userId: 'u1', type: 'earn', amount: 90, description: 'Posted eco action', action: 'post_create', createdAt: '2026-03-12T08:00:00Z' },
  { id: 't7', userId: 'u1', type: 'earn', amount: 15, description: 'Shared a post', action: 'post_share', createdAt: '2026-03-11T11:00:00Z' },
  { id: 't8', userId: 'u1', type: 'spend', amount: 350, description: 'Redeemed ThreadCycle 3-for-2 offer', action: 'reward_redeem', createdAt: '2026-03-10T09:00:00Z' },
];

// In-memory state (would be replaced by DB calls in production)
let _posts = [...POSTS];
let _users = [...USERS];
let _transactions = [...TRANSACTIONS];
let _rewards = [...REWARDS];

export function getPosts() { return [..._posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); }
export function getPostById(id: string) { return _posts.find(p => p.id === id); }
export function addPost(post: Post) { _posts = [post, ..._posts]; return post; }
export function likePost(postId: string, userId: string) {
  _posts = _posts.map(p => {
    if (p.id === postId) {
      const liked = p.likes.includes(userId);
      return { ...p, likes: liked ? p.likes.filter(id => id !== userId) : [...p.likes, userId] };
    }
    return p;
  });
  return _posts.find(p => p.id === postId);
}

export function getUserById(id: string) { return _users.find(u => u.id === id); }
export function getUserByEmail(email: string) { return _users.find(u => u.email === email); }
export function updateUserPoints(userId: string, delta: number, type: 'earn' | 'spend') {
  _users = _users.map(u => {
    if (u.id === userId) {
      return {
        ...u,
        points: u.points + (type === 'earn' ? delta : -delta),
        totalEarned: type === 'earn' ? u.totalEarned + delta : u.totalEarned,
        totalSpent: type === 'spend' ? u.totalSpent + delta : u.totalSpent,
      };
    }
    return u;
  });
}
export function addUser(user: User) { _users.push(user); return user; }

export function getTransactions(userId: string) { return _transactions.filter(t => t.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); }
export function addTransaction(t: Transaction) { _transactions.push(t); return t; }

export function getRewards() { return [..._rewards]; }
export function getShops() { return [...SHOPS]; }

export function decrementRewardStock(rewardId: string) {
  _rewards = _rewards.map(r => r.id === rewardId ? { ...r, stock: r.stock - 1, redemptions: r.redemptions + 1 } : r);
}
