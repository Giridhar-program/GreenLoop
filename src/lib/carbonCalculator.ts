// ============================================================
// Carbon Footprint Calculator + AI Recommendation Engine
// ============================================================

export interface CarbonInputs {
  // Transport
  transportMode: 'car_petrol' | 'car_electric' | 'public_transit' | 'bicycle' | 'walk';
  weeklyKm: number;
  // Diet
  dietType: 'meat_heavy' | 'omnivore' | 'vegetarian' | 'vegan';
  // Energy
  homeSizeM2: number;
  energySource: 'coal_grid' | 'mixed_grid' | 'renewable';
  // Shopping
  shoppingFrequency: 'high' | 'moderate' | 'low' | 'minimal';
}

export interface CarbonResult {
  totalAnnualKg: number;
  breakdown: {
    transport: number;
    diet: number;
    energy: number;
    shopping: number;
  };
  rating: 'excellent' | 'good' | 'average' | 'high' | 'very_high';
  ratingLabel: string;
  ratingColor: string;
  percentile: number; // % better than average
  recommendations: Recommendation[];
  bonusPoints: number;
}

export interface Recommendation {
  category: string;
  title: string;
  description: string;
  annualSavingKg: number;
  pointsBonus: number;
  difficulty: 'easy' | 'medium' | 'hard';
  emoji: string;
}

// Emission factors (kgCO2e)
const TRANSPORT_FACTORS: Record<string, number> = {
  car_petrol: 0.171,      // per km
  car_electric: 0.053,    // per km (grid mix)
  public_transit: 0.089,  // per km
  bicycle: 0,             // 0
  walk: 0,                // 0
};

const DIET_ANNUAL_KG: Record<string, number> = {
  meat_heavy: 3300,
  omnivore: 2000,
  vegetarian: 1000,
  vegan: 600,
};

const ENERGY_FACTOR: Record<string, number> = {
  coal_grid: 0.82,         // kgCO2/kWh
  mixed_grid: 0.45,
  renewable: 0.05,
};

const SHOPPING_ANNUAL_KG: Record<string, number> = {
  high: 1800,
  moderate: 900,
  low: 400,
  minimal: 150,
};

const AVG_ANNUAL_CARBON = 4700; // Global average kgCO2e

export function calculateCarbonFootprint(inputs: CarbonInputs): CarbonResult {
  // Transport (annual)
  const transport = inputs.weeklyKm * 52 * TRANSPORT_FACTORS[inputs.transportMode];

  // Diet (annual)
  const diet = DIET_ANNUAL_KG[inputs.dietType];

  // Energy — estimate kWh/yr from home size + source
  const kWhPerM2 = 80; // average
  const annualKWh = inputs.homeSizeM2 * kWhPerM2;
  const energy = annualKWh * ENERGY_FACTOR[inputs.energySource];

  // Shopping
  const shopping = SHOPPING_ANNUAL_KG[inputs.shoppingFrequency];

  const totalAnnualKg = Math.round(transport + diet + energy + shopping);

  // Rating
  let rating: CarbonResult['rating'];
  let ratingLabel: string;
  let ratingColor: string;
  if (totalAnnualKg < 1500) { rating = 'excellent'; ratingLabel = 'Excellent 🌍'; ratingColor = '#22c55e'; }
  else if (totalAnnualKg < 2500) { rating = 'good'; ratingLabel = 'Good ✅'; ratingColor = '#84cc16'; }
  else if (totalAnnualKg < 4000) { rating = 'average'; ratingLabel = 'Average 🟡'; ratingColor = '#f59e0b'; }
  else if (totalAnnualKg < 6000) { rating = 'high'; ratingLabel = 'High ⚠️'; ratingColor = '#f97316'; }
  else { rating = 'very_high'; ratingLabel = 'Very High 🔴'; ratingColor = '#ef4444'; }

  const percentile = Math.max(0, Math.round((1 - totalAnnualKg / (AVG_ANNUAL_CARBON * 2)) * 100));

  // Generate recommendations (AI rule-based)
  const recommendations: Recommendation[] = [];

  if (inputs.transportMode === 'car_petrol' && inputs.weeklyKm > 50) {
    recommendations.push({
      category: 'Transport',
      title: 'Switch to public transit 2 days/week',
      description: 'Replacing just 2 car commute days with bus or train could save significant emissions annually.',
      annualSavingKg: Math.round(inputs.weeklyKm * 0.4 * 52 * (TRANSPORT_FACTORS.car_petrol - TRANSPORT_FACTORS.public_transit)),
      pointsBonus: 80,
      difficulty: 'easy',
      emoji: '🚌',
    });
  }

  if (inputs.transportMode === 'car_petrol') {
    recommendations.push({
      category: 'Transport',
      title: 'Switch to an electric vehicle',
      description: 'EVs emit 70% less CO₂ than petrol cars over their lifetime, even with grid electricity.',
      annualSavingKg: Math.round(inputs.weeklyKm * 52 * (TRANSPORT_FACTORS.car_petrol - TRANSPORT_FACTORS.car_electric)),
      pointsBonus: 200,
      difficulty: 'hard',
      emoji: '⚡',
    });
  }

  if (inputs.weeklyKm < 30 && inputs.transportMode !== 'bicycle') {
    recommendations.push({
      category: 'Transport',
      title: 'Try cycling for short trips',
      description: 'For distances under 5km, cycling is faster, free, and produces zero emissions.',
      annualSavingKg: Math.round(inputs.weeklyKm * 52 * TRANSPORT_FACTORS[inputs.transportMode]),
      pointsBonus: 60,
      difficulty: 'easy',
      emoji: '🚲',
    });
  }

  if (inputs.dietType === 'meat_heavy') {
    recommendations.push({
      category: 'Diet',
      title: 'Try Meatless Mondays',
      description: 'Even one meat-free day per week saves 330kg of CO₂ per year.',
      annualSavingKg: 330,
      pointsBonus: 50,
      difficulty: 'easy',
      emoji: '🥗',
    });
    recommendations.push({
      category: 'Diet',
      title: 'Reduce beef consumption',
      description: 'Beef produces 20x more CO₂ than plants. Swapping to chicken or fish saves 800kg/year.',
      annualSavingKg: 800,
      pointsBonus: 75,
      difficulty: 'medium',
      emoji: '🌱',
    });
  }

  if (inputs.dietType === 'omnivore') {
    recommendations.push({
      category: 'Diet',
      title: 'Try a plant-based day per week',
      description: 'Going plant-based just one day a week reduces your diet emissions by ~14%.',
      annualSavingKg: 280,
      pointsBonus: 45,
      difficulty: 'easy',
      emoji: '🥦',
    });
  }

  if (inputs.energySource === 'coal_grid') {
    recommendations.push({
      category: 'Energy',
      title: 'Switch to a renewable energy plan',
      description: 'Many utilities offer 100% renewable tariffs, often at similar or lower prices.',
      annualSavingKg: Math.round(annualKWh * (ENERGY_FACTOR.coal_grid - ENERGY_FACTOR.renewable)),
      pointsBonus: 150,
      difficulty: 'easy',
      emoji: '☀️',
    });
  }

  if (inputs.homeSizeM2 > 80) {
    recommendations.push({
      category: 'Energy',
      title: 'Improve home insulation',
      description: 'Proper insulation can reduce heating/cooling energy by 25–30%, cutting bills and emissions.',
      annualSavingKg: Math.round(annualKWh * 0.25 * ENERGY_FACTOR[inputs.energySource]),
      pointsBonus: 100,
      difficulty: 'hard',
      emoji: '🏠',
    });
  }

  if (inputs.shoppingFrequency === 'high') {
    recommendations.push({
      category: 'Shopping',
      title: 'Embrace the secondhand lifestyle',
      description: 'Buying secondhand instead of new reduces textile and production emissions by up to 80%.',
      annualSavingKg: 720,
      pointsBonus: 70,
      difficulty: 'medium',
      emoji: '👕',
    });
  }

  if (inputs.shoppingFrequency !== 'minimal') {
    recommendations.push({
      category: 'Shopping',
      title: 'Apply the 30-day rule before buying',
      description: 'Wait 30 days before non-essential purchases. Studies show 80% of items are never bought.',
      annualSavingKg: Math.round(SHOPPING_ANNUAL_KG[inputs.shoppingFrequency] * 0.25),
      pointsBonus: 30,
      difficulty: 'easy',
      emoji: '💡',
    });
  }

  // Sort by impact
  recommendations.sort((a, b) => b.annualSavingKg - a.annualSavingKg);

  const bonusPoints = rating === 'excellent' ? 200
    : rating === 'good' ? 150
    : rating === 'average' ? 100
    : 75;

  return {
    totalAnnualKg,
    breakdown: {
      transport: Math.round(transport),
      diet: Math.round(diet),
      energy: Math.round(energy),
      shopping: Math.round(shopping),
    },
    rating,
    ratingLabel,
    ratingColor,
    percentile,
    recommendations: recommendations.slice(0, 5),
    bonusPoints,
  };
}

export function getCarbonLabel(mode: string): string {
  const labels: Record<string, string> = {
    car_petrol: 'Petrol Car',
    car_electric: 'Electric Car',
    public_transit: 'Public Transit',
    bicycle: 'Bicycle',
    walk: 'Walking',
    meat_heavy: 'Heavy Meat Eater',
    omnivore: 'Omnivore',
    vegetarian: 'Vegetarian',
    vegan: 'Vegan',
    coal_grid: 'Coal/Gas Grid',
    mixed_grid: 'Mixed Grid',
    renewable: 'Renewable Energy',
    high: 'High (5+ items/month)',
    moderate: 'Moderate (2-4/month)',
    low: 'Low (1/month)',
    minimal: 'Minimal (rarely)',
  };
  return labels[mode] ?? mode;
}
