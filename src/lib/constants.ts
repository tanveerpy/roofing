import { PitchOption } from './types';

// Standard pitch multipliers (Factor = sec(theta))
export const PITCH_OPTIONS: PitchOption[] = [
    { label: 'Flat (0:12)', value: '0:12', multiplier: 1.000 },
    { label: 'Low (2:12)', value: '2:12', multiplier: 1.014 },
    { label: 'Low (3:12)', value: '3:12', multiplier: 1.031 },
    { label: 'Moderate (4:12)', value: '4:12', multiplier: 1.054 },
    { label: 'Moderate (5:12)', value: '5:12', multiplier: 1.083 },
    { label: 'Moderate (6:12)', value: '6:12', multiplier: 1.118 },
    { label: 'Steep (7:12)', value: '7:12', multiplier: 1.158 },
    { label: 'Steep (8:12)', value: '8:12', multiplier: 1.202 },
    { label: 'Steep (9:12)', value: '9:12', multiplier: 1.250 },
    { label: 'High (10:12)', value: '10:12', multiplier: 1.302 },
    { label: 'High (11:12)', value: '11:12', multiplier: 1.357 },
    { label: 'High (12:12)', value: '12:12', multiplier: 1.414 },
];

export const DEFAULT_INPUTS = {
    width: 40,
    length: 30,
    pitch: '6:12',
    wasteFactor: 10,
    unitSystem: 'imperial',
    eaveOverhang: 12,
    rakeOverhang: 12,
    subtractedArea: 0,
    pricePerSquare: 100,
    pricingUnit: 'per_square',
    bundlesPerSquare: 3,
    ridgeLength: 0,
    hipLength: 0,
    valleyLength: 0,
    rakeLength: 0,
    eaveLength: 0,
    wallFlashingLength: 0,
    dripEdgeLength: 0,
};

// Material constants
// Standard architectural bundles cover ~33.3 sq ft (3 per square)
export const SQ_FT_PER_SQUARE = 100;

// Linear Coverage Constants (Approximations)
export const STARTER_LINEAR_FT_PER_BUNDLE = 100; // Standard starter strip coverage
export const HIP_RIDGE_LINEAR_FT_PER_BUNDLE = 35; // Standard 3-tab cut or dedicated hip & ridge
export const UNDERLAYMENT_SQ_FT_PER_ROLL = 1000; // Standard synthetic roll (varies, using 10 sq generic

// New Accessories Constants
export const ICE_WATER_SQ_FT_PER_ROLL = 200; // Standard 2sq roll
export const RIDGE_VENT_LINEAR_FT_PER_PIECE = 4; // Standard 4ft stick
export const COIL_NAILS_PER_BOX = 7200; // Standard box
export const CAP_NAILS_PER_BOX = 2000; // Standard box (plastic caps)
export const SHINGLES_PER_BUNDLE = 21; // Approx for nailing calculation
export const NAILS_PER_SHINGLE = 5; // Standard nailing pattern
