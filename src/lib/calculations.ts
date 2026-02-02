import { CalculatorInputs, CalculatorResults } from './types';
import {
    PITCH_OPTIONS,
    SQ_FT_PER_SQUARE,
    STARTER_LINEAR_FT_PER_BUNDLE,
    HIP_RIDGE_LINEAR_FT_PER_BUNDLE,
    UNDERLAYMENT_SQ_FT_PER_ROLL,
    ICE_WATER_SQ_FT_PER_ROLL,
    RIDGE_VENT_LINEAR_FT_PER_PIECE,
    COIL_NAILS_PER_BOX,
    SHINGLES_PER_BUNDLE,
    NAILS_PER_SHINGLE
} from './constants';

export function calculateRoofingStats(inputs: CalculatorInputs): CalculatorResults {
    const {
        width: rawWidth, length: rawLength, pitch, wasteFactor,
        pricePerSquare = 0,
        pricingUnit = 'per_square',
        unitSystem = 'imperial',

        eaveOverhang: rawEaveOverhang = 12,
        rakeOverhang: rawRakeOverhang = 12,
        subtractedArea: rawSubtractedArea = 0,
        ridgeLength: rawRidgeLength = 0,
        hipLength: rawHipLength = 0,
        rakeLength: rawRakeLength = 0,
        eaveLength: rawEaveLength = 0,
        dripEdgeLength: rawDripEdgeLength = 0,
        valleyLength: rawValleyLength = 0,
        bundlesPerSquare = 3
    } = inputs;

    // Normalization Factor
    // If Metric: Width/Length are Meters -> Convert to Feet (x3.28084)
    // Overhangs are cm -> Convert to Inches (x0.393701) or mm? Usually cm in construction.
    // Let's assume cm for Overhangs if Metric.
    const isMetric = unitSystem === 'metric';
    const DIM_SCALE = isMetric ? 3.28084 : 1; // Meters to Feet
    const SMALL_DIM_SCALE = isMetric ? 0.393701 : 1; // CM to Inches
    const AREA_SCALE = isMetric ? 10.7639 : 1; // Sq Meters to Sq Feet

    // Normalize all inputs to Imperial for calculation
    const width = rawWidth * DIM_SCALE;
    const length = rawLength * DIM_SCALE;
    const eaveOverhang = (rawEaveOverhang || 0) * SMALL_DIM_SCALE;
    const rakeOverhang = (rawRakeOverhang || 0) * SMALL_DIM_SCALE;

    const subtractedArea = (rawSubtractedArea || 0) * AREA_SCALE;

    const ridgeLength = (rawRidgeLength || 0) * DIM_SCALE;
    const hipLength = (rawHipLength || 0) * DIM_SCALE;
    const rakeLength = (rawRakeLength || 0) * DIM_SCALE;

    // Advanced inputs
    const eaveLength = (rawEaveLength || 0) * DIM_SCALE;
    const valleyLength = (rawValleyLength || 0) * DIM_SCALE;

    // 1. Calculate Base and Sloped Area
    // Convert overhangs to feet
    const eaveOverhangFt = (eaveOverhang || 0) / 12;
    const rakeOverhangFt = (rakeOverhang || 0) / 12;

    // Effective dimensions for Area Calculation
    // Width (Span) is extended by Eaves (on both sides usually)
    const effectiveWidth = width + (eaveOverhangFt * 2);
    // Length (Ridge) is extended by Rakes (on both ends)
    const effectiveLength = length + (rakeOverhangFt * 2);

    const baseArea = effectiveWidth * effectiveLength;
    const pitchOption = PITCH_OPTIONS.find((p) => p.value === pitch) || PITCH_OPTIONS[0];
    const multiplier = pitchOption.multiplier;

    // Sloped area - Subtractions
    // Subtractions are usually flat area (chimney footprint) or roof area?
    // User input "Openings to Subtract (area)". Usually this is actual Roof Area to remove.
    let roofArea = (baseArea * multiplier) - (subtractedArea || 0);
    if (roofArea < 0) roofArea = 0; // protection

    // 2. Main Shingle Calculation (with Waste)
    const wasteMultiplier = 1 + wasteFactor / 100;
    const totalAreaWithWaste = roofArea * wasteMultiplier;
    const shingleSquares = totalAreaWithWaste / SQ_FT_PER_SQUARE;
    const shingleBundles = Math.ceil(shingleSquares * bundlesPerSquare);

    // 3. Accessory Calculations
    // Starter Strip: Needed for Eaves + Rakes (if not just eaves). Typically Eaves + Rakes.
    // Using user provided eave/rake or falling back to simple rectangle perimeter if 0?
    // For "Detailed" mode, we trust the inputs. If 0, result is 0.
    const totalStarterLength = (eaveLength || 0) + (rakeLength || 0);
    const starterBundles = Math.ceil(totalStarterLength / STARTER_LINEAR_FT_PER_BUNDLE);

    // Hip & Ridge Caps
    const totalHipRidgeLength = (ridgeLength || 0) + (hipLength || 0);
    const hipRidgeBundles = Math.ceil(totalHipRidgeLength / HIP_RIDGE_LINEAR_FT_PER_BUNDLE);

    // Underlayment (Base area + waste seems appropriate, or just roof area?)
    // Usually calculated on plain Roof Area, waste handled by overlap.
    const underlaymentRolls = Math.ceil(roofArea / UNDERLAYMENT_SQ_FT_PER_ROLL);

    // 4. Auto-Calculate Accessories (Transparency Upgrade)

    // Ice & Water Shield: Eaves (often 1 row = 3ft) + Valleys
    // Eave Length (ft) * 3ft wide row + Valley Length (ft) * 3ft wide row
    const iceWaterArea = ((eaveLength || 0) + (valleyLength || 0)) * 3;
    const iceWaterRolls = Math.ceil(iceWaterArea / ICE_WATER_SQ_FT_PER_ROLL);

    // Ridge Vents: Usually on Ridges, but not Hips.
    const ridgeVents = Math.ceil((ridgeLength || 0) / RIDGE_VENT_LINEAR_FT_PER_PIECE);

    // Nails
    // Coil Nails: Shingles + Starter + Hip/Ridge
    // 3 bundles/sq * 21 shingles/bundle * 5 nails/shingle approx
    // Simplification: ~320 nails per square of shingles.
    // Plus accessory nailing.
    // Let's rely on Bundles:
    const totalShingleCount = (shingleBundles + starterBundles + hipRidgeBundles) * SHINGLES_PER_BUNDLE;
    const totalCoilNails = totalShingleCount * NAILS_PER_SHINGLE;
    const coilNails = Math.ceil(totalCoilNails / COIL_NAILS_PER_BOX);

    // Plastic Cap Nails: For Underlayment & Ice/Water
    // Approx 1 per sq ft? No, much less. Approx 1 box per 20 sq is common rule of thumb.
    // Let's use squares:
    const capNails = Math.ceil((shingleSquares / 20)); // Very rough rule, or 1 box fits all for small roofs

    // 5. Totals
    const totalBundles = shingleBundles + starterBundles + hipRidgeBundles;

    // Cost (simplified: Price per Sq usually includes materials, but here we might be strictly materials)
    // If PricePerSquare is "Installed", it's based on Squares.
    // If PricePerSquare is "Materials Only", we might need bundle pricing.
    // Converting back to "Billable Squares" implies the total load.
    const totalBillableSquares = totalBundles / bundlesPerSquare;
    let estimatedCost = 0;

    if (pricingUnit === 'per_sqft') {
        // "Nearest SQFT" mode: Use exact area based on Price Per Square
        // We assume Price Input is still "Per Square" (e.g. $100)
        // So we calculate exact squares (Area / 100) * Price
        estimatedCost = (totalAreaWithWaste / 100) * (pricePerSquare || 0);
    } else {
        estimatedCost = totalBillableSquares * (pricePerSquare || 0);
    }

    return {
        baseArea: Math.round(baseArea * 100) / 100,
        roofArea: Math.round(roofArea * 100) / 100,
        totalAreaWithWaste: Math.round(totalAreaWithWaste * 100) / 100,
        squares: Math.round(shingleSquares * 100) / 100, // Just field shingles
        bundles: totalBundles, // All-inclusive count
        estimatedCost: Math.round(estimatedCost * 100) / 100,
        wastePercentage: wasteFactor,
        breakdown: {
            shingleSquares: Math.round(shingleSquares * 100) / 100,
            shingleBundles,
            starterBundles,
            hipRidgeBundles,
            underlaymentRolls,
            iceWaterRolls,
            ridgeVents,
            coilNails,
            plasticCapNails: capNails
        }
    };
}
