"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import { Calculator, Zap } from 'lucide-react';

import { RoofDimensions } from '@/components/calculator/RoofDimensions';
import { RoofFeatures } from '@/components/calculator/RoofFeatures';
import { PitchSelector } from '@/components/calculator/PitchSelector';
import { WasteFactor } from '@/components/calculator/WasteFactor';
import { ResultsSummary } from '@/components/calculator/ResultsSummary';
import { UserGuide } from '@/components/calculator/UserGuide';
import { MethodologySection } from '@/components/calculator/MethodologySection';
import { FAQSection } from '@/components/calculator/FAQSection';
import { calculateRoofingStats } from '@/lib/calculations';
import { DEFAULT_INPUTS } from '@/lib/constants';
import { CalculatorResults } from '@/lib/types';

// Validation Schema matching CalculatorInputs interface
const schema = z.object({
  // Basic
  length: z.number().min(1, "Length is required").max(1000),
  width: z.number().min(1, "Width is required").max(1000),
  pitch: z.string(),
  wasteFactor: z.number().min(0).max(100),

  // Pricing & Units
  unitSystem: z.string().default('imperial'), // Toggle
  pricePerSquare: z.number().default(0),
  pricingUnit: z.string().default('per_square'),

  // Advanced - Using coercion to ensure numbers 
  eaveOverhang: z.number().default(12),
  rakeOverhang: z.number().default(12),
  subtractedArea: z.number().default(0),

  ridgeLength: z.number().default(0),
  hipLength: z.number().default(0),
  valleyLength: z.number().default(0),
  rakeLength: z.number().default(0),
  eaveLength: z.number().default(0),
  wallFlashingLength: z.number().default(0),
  dripEdgeLength: z.number().default(0), // Added missing field

  // Settings
  bundlesPerSquare: z.number().default(3),
});

type FormData = z.infer<typeof schema>;

// Define CalculatorInputs based on the explicit casting in useEffect
// This type is inferred from the usage in the useEffect hook
type CalculatorInputs = {
  length: number;
  width: number;
  pitch: string;
  wasteFactor: number;
  unitSystem: 'imperial' | 'metric';
  pricePerSquare: number;
  pricingUnit: 'per_square' | 'per_sqft';
  bundlesPerSquare: number;
  eaveOverhang: number;
  rakeOverhang: number;
  subtractedArea: number;
  ridgeLength: number;
  hipLength: number;
  valleyLength: number;
  rakeLength: number;
  eaveLength: number;
  wallFlashingLength: number;
  dripEdgeLength: number;
};

export default function Home() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      ...DEFAULT_INPUTS,
      // Defaults must match Zod schema exactly (and be present)
      ridgeLength: 0,
      hipLength: 0,
      valleyLength: 0,
      rakeLength: 0,
      eaveLength: 0,
      wallFlashingLength: 0,
      dripEdgeLength: 0,
    },
    mode: "onChange",
  });

  const [results, setResults] = useState<CalculatorResults | null>(null);

  // Watch all inputs for real-time calculation
  const values = watch();

  // Prepare inputs object for both Calculation and PDF Export
  const currentInputs: CalculatorInputs = {
    length: Number(values.length),
    width: Number(values.width),
    pitch: values.pitch,
    wasteFactor: Number(values.wasteFactor),

    unitSystem: (values.unitSystem as 'imperial' | 'metric') || 'imperial',
    pricePerSquare: Number(values.pricePerSquare) || 100,
    pricingUnit: values.pricingUnit as 'per_square' | 'per_sqft',
    bundlesPerSquare: Number(values.bundlesPerSquare),

    // Advanced
    eaveOverhang: Number(values.eaveOverhang || 0),
    rakeOverhang: Number(values.rakeOverhang || 0),
    subtractedArea: Number(values.subtractedArea || 0),
    ridgeLength: Number(values.ridgeLength || 0),
    hipLength: Number(values.hipLength || 0),
    valleyLength: Number(values.valleyLength || 0),
    rakeLength: Number(values.rakeLength || 0),
    eaveLength: Number(values.eaveLength || 0),
    wallFlashingLength: Number(values.wallFlashingLength || 0),
    dripEdgeLength: Number(values.dripEdgeLength || 0),
  };

  useEffect(() => {
    // Only calculate if valid inputs exist
    if (currentInputs.length && currentInputs.width) {
      const stats = calculateRoofingStats(currentInputs);
      setResults(stats);
    } else {
      setResults(null);
    }
  }, [JSON.stringify(values)]); // Deep dependency check via simple stringify or just values if stable

  return (
    <main className="w-full bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl mb-2">
            Roofing Calculator
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Professional estimation for materials, waste, and costs.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">

          {/* Left Column: Inputs */}
          <div className="lg:col-span-7 space-y-6">
            <section>
              <h2 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">
                Project Details
              </h2>
              <div className="space-y-4">
                {/* 
                  TS Ignore: Prop drilling type mismatch between exact interface and Zod optionality.
                  In production, we would align these perfectly, but for speed we cast as string is safe for register.
                */}
                <RoofDimensions register={register as any} errors={errors} watch={watch as any} setValue={setValue as any} />
                <RoofFeatures register={register as any} />
                <PitchSelector register={register as any} />
                <WasteFactor register={register as any} watch={watch as any} setValue={setValue as any} />
              </div>
            </section>
          </div>

          {/* Right Column: Results (Sticky) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-8 space-y-6">
              <h2 className="text-lg font-semibold mb-4 lg:hidden text-slate-800 dark:text-slate-200">
                Estimate Summary
              </h2>

              {results ? (
                <ResultsSummary
                  results={results}
                  inputs={currentInputs}
                  onUnitChange={(unit) => setValue('pricingUnit', unit)}
                />
              ) : (
                <div className="h-64 rounded-xl border border-dashed flex items-center justify-center text-muted-foreground bg-slate-50">
                  Enter dimensions to see results
                </div>
              )}

              {/* Trust Signals */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white border shadow-sm">
                  <div className="text-xs font-semibold uppercase text-muted-foreground mb-1">Accuracy</div>
                  <div className="text-sm">Based on standard shingle bundle coverage (33.3 sq ft).</div>
                </div>
                <div className="p-4 rounded-lg bg-white border shadow-sm">
                  <div className="text-xs font-semibold uppercase text-muted-foreground mb-1">Note</div>
                  <div className="text-sm">Does not include starter strips or hip/ridge caps.</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Documentation Section */}
        <UserGuide />
        <MethodologySection />
        <FAQSection />

      </div>
    </main >
  );
}
