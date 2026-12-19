// LensLab configuration — illustrative demo pricing clearly labeled in the UI.

export const POWER_TYPES = [
  {
    id: 'single-vision',
    title: 'With Power',
    badge: 'Most common',
    description: 'Single-vision lenses for distance or near clarity (spherical / cylindrical).',
    baseFee: 0,
    needsRx: true,
  },
  {
    id: 'zero-power',
    title: 'Zero Power',
    badge: 'BLU Screen lenses',
    description: 'Non-prescription optical lenses built to filter digital blue light & glare.',
    baseFee: 0,
    needsRx: false,
  },
  {
    id: 'progressive',
    title: 'Progressive / Bifocals',
    badge: 'Multi-focal',
    description: 'Seamless transition across distance, intermediate screen, and reading zones.',
    baseFee: 1800,
    needsRx: true,
  },
  {
    id: 'frame-only',
    title: 'Frame Only',
    badge: 'Clear lenses',
    description: 'Order the frame with clear non-prescription lenses to fit locally later.',
    baseFee: 0,
    needsRx: false,
    skipCustomization: true,
  },
];

export const LENS_TIERS = [
  {
    id: 'standard-150',
    name: 'Essential CR-39 (1.50)',
    tagline: 'Included baseline clarity',
    price: 0,
    thickness: 'Standard',
    recommendedFor: 'Powers up to ±2.00D',
    features: ['Optical grade resin', 'Basic scratch resistance', 'UV protection'],
  },
  {
    id: 'thin-160',
    name: 'Slim High-Index (1.60)',
    tagline: '20% thinner & lighter',
    price: 1200,
    thickness: 'Thin',
    recommendedFor: 'Powers ±2.00D to ±4.00D',
    features: ['Reduced edge thickness', 'Impact-resistant build', 'Crisper peripheral view'],
  },
  {
    id: 'ultra-167',
    name: 'Ultra-Thin Aspheric (1.67)',
    tagline: 'Up to 35% thinner profile',
    price: 2400,
    thickness: 'Ultra-Thin',
    recommendedFor: 'Powers above ±4.00D',
    features: ['Flat aspheric optics', 'Minimal magnification look', 'Lightweight all-day wear'],
  },
];

export const LENS_COATINGS = [
  {
    id: 'anti-glare',
    name: 'Hydrophobic Anti-Glare',
    description: 'Cuts night-driving headlight halos and repels water/dust smudges.',
    price: 500,
  },
  {
    id: 'blue-block',
    name: 'Blue-Light Screen Filter',
    description: 'Filters targeted high-energy blue light from monitors and phones.',
    price: 700,
  },
  {
    id: 'uv400',
    name: 'UV400 Outdoor Shield',
    description: 'Blocks UVA & UVB rays up to 400nm even on clear indoor lenses.',
    price: 400,
  },
];

export const LENS_ADDONS = [
  {
    id: 'photochromic',
    name: 'Photochromic Day-to-Night Tint',
    description: 'Smoothly darkens outdoors in sunlight and clears indoors automatically.',
    price: 1500,
  },
  {
    id: 'polar-clip',
    name: 'Polarized Sun Tint Upgrade',
    description: 'Converts frame into outdoor polarized eyewear (grey or brown).',
    price: 1100,
  },
  {
    id: 'anti-fog',
    name: 'Anti-Fog & Smudge Guard Pro',
    description: 'Dual-sided oleophobic coating ideal for humid commutes and workouts.',
    price: 350,
  },
];

export function calculateLensPrice({ powerTypeId, tierId, coatingIds = [], addonIds = [] }) {
  const powerType = POWER_TYPES.find((p) => p.id === powerTypeId) || POWER_TYPES[0];
  if (powerType.skipCustomization) {
    return { powerFee: 0, tierFee: 0, coatingsFee: 0, addonsFee: 0, totalLensPrice: 0, powerType, tier: null, coatings: [], addons: [] };
  }
  const tier = LENS_TIERS.find((t) => t.id === tierId) || LENS_TIERS[0];
  const coatings = LENS_COATINGS.filter((c) => coatingIds.includes(c.id));
  const addons = LENS_ADDONS.filter((a) => addonIds.includes(a.id));

  const powerFee = powerType.baseFee;
  const tierFee = tier.price;
  const coatingsFee = coatings.reduce((s, c) => s + c.price, 0);
  const addonsFee = addons.reduce((s, a) => s + a.price, 0);

  return {
    powerFee,
    tierFee,
    coatingsFee,
    addonsFee,
    totalLensPrice: powerFee + tierFee + coatingsFee + addonsFee,
    powerType,
    tier,
    coatings,
    addons,
  };
}
