export interface CalculatorInputs {
  // Basic
  length: number;
  width: number;
  pitch: string;
  wasteFactor: number;
  unitSystem?: 'imperial' | 'metric';

  // Pricing
  pricePerSquare?: number;
  pricingUnit?: 'per_square' | 'per_sqft'; // New Toggle

  // Advanced Details (Optional in inputs, defaulted in logic)
  eaveOverhang?: number | null; // Inches (Length-wise overhang)
  rakeOverhang?: number | null; // Inches (Width-wise overhang)
  subtractedArea?: number | null; // Sq Ft (Skylights, etc)
  ridgeLength?: number | null;
  hipLength?: number | null;
  valleyLength?: number | null;
  rakeLength?: number | null;
  eaveLength?: number | null;
  wallFlashingLength?: number | null; // Step flashing area
  dripEdgeLength?: number | null; // Usually Eaves + Rakes

  // Settings
  bundlesPerSquare: number; // 3 or 4
}

export interface MaterialBreakdown {
  shingleSquares: number;
  shingleBundles: number;
  starterBundles: number;
  hipRidgeBundles: number;
  underlaymentRolls: number;

  // New Accessories
  iceWaterRolls: number;
  ridgeVents: number; // 4ft pieces
  coilNails: number; // Boxes
  plasticCapNails: number; // Boxes
}

export interface CalculatorResults {
  baseArea: number;
  roofArea: number;
  totalAreaWithWaste: number;

  // Main Totals
  squares: number;
  bundles: number; // Total All-Inclusive
  estimatedCost: number;

  // Detailed Breakdown
  breakdown: MaterialBreakdown;
  wastePercentage: number; // Echo back for display
}

export type PitchOption = {
  label: string;
  value: string;
  multiplier: number;
};
