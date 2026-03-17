// ============================================================
// Points Engine — Action values, anti-cheat, transaction builder
// ============================================================

export const POINT_VALUES: Record<string, number> = {
  post_create: 50,
  post_create_verified: 100,
  post_like: 5,
  post_comment: 10,
  post_share: 15,
  reward_redeem: 0, // spending, not earning
  carbon_calc: 100,
  profile_complete: 50,
  daily_login: 10,
  referral: 200,
};

// Category bonus multipliers
export const CATEGORY_BONUS: Record<string, number> = {
  recycling: 1.0,
  energy: 1.5,
  transport: 1.2,
  food: 1.0,
  nature: 1.3,
  water: 1.1,
  fashion: 1.0,
  community: 1.2,
};

// CO2 impact per category (kg per post)
export const CO2_IMPACT: Record<string, number> = {
  recycling: 12.0,
  energy: 25.0,
  transport: 15.0,
  food: 8.0,
  nature: 30.0,
  water: 5.0,
  fashion: 20.0,
  community: 10.0,
};

// Anti-cheat: max actions per day per user
export const DAILY_LIMITS: Record<string, number> = {
  post_create: 3,
  post_like: 50,
  post_comment: 20,
  post_share: 10,
  carbon_calc: 1,
  daily_login: 1,
};

export interface PointsTransaction {
  id: string;
  userId: string;
  type: 'earn' | 'spend';
  amount: number;
  description: string;
  action: string;
  createdAt: string;
}

export function calculatePostPoints(category: string, hasImage: boolean, contentLength: number): number {
  const base = POINT_VALUES.post_create;
  const multiplier = CATEGORY_BONUS[category] ?? 1.0;
  const imageBonus = hasImage ? 20 : 0;
  const contentBonus = contentLength > 200 ? 15 : contentLength > 100 ? 8 : 0;
  return Math.round((base + imageBonus + contentBonus) * multiplier);
}

export function buildTransaction(
  userId: string,
  type: 'earn' | 'spend',
  amount: number,
  description: string,
  action: string,
): PointsTransaction {
  return {
    id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    userId,
    type,
    amount,
    description,
    action,
    createdAt: new Date().toISOString(),
  };
}

export function canPerformAction(
  userId: string,
  action: string,
  recentTransactions: PointsTransaction[],
): boolean {
  const limit = DAILY_LIMITS[action];
  if (!limit) return true;
  const today = new Date().toDateString();
  const todayCount = recentTransactions.filter(
    t => t.userId === userId &&
         t.action === action &&
         new Date(t.createdAt).toDateString() === today,
  ).length;
  return todayCount < limit;
}

export function formatPoints(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

export function getLevelFromPoints(totalEarned: number): { level: number; title: string; nextLevel: number; progress: number } {
  const thresholds = [
    { level: 1, title: '🌱 Seedling', next: 500 },
    { level: 2, title: '🌿 Sprout', next: 1500 },
    { level: 3, title: '🍃 Leaf', next: 3000 },
    { level: 4, title: '🌲 Sapling', next: 6000 },
    { level: 5, title: '🌳 Tree', next: 10000 },
    { level: 6, title: '🌴 Forest', next: 20000 },
    { level: 7, title: '🌏 Guardian', next: Infinity },
  ];

  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (totalEarned >= (i === 0 ? 0 : thresholds[i - 1].next)) {
      const curr = thresholds[i];
      const prevThreshold = i === 0 ? 0 : thresholds[i - 1].next;
      const progress = curr.next === Infinity
        ? 100
        : Math.round(((totalEarned - prevThreshold) / (curr.next - prevThreshold)) * 100);
      return { level: curr.level, title: curr.title, nextLevel: curr.next, progress };
    }
  }

  return { level: 1, title: '🌱 Seedling', nextLevel: 500, progress: 0 };
}
