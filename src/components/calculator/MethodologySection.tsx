import React from 'react';
import { Ruler, TrendingUp, Layers, Package, Calculator, Sigma } from 'lucide-react';

export function MethodologySection() {
    return (
        <section className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-16 pb-16">
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-4">
                    <Calculator className="w-4 h-4" />
                    Transparent Math
                </div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                    Calculation Methodology
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    We believe in full transparency. Here is exactly how every number in your estimate is derived.
                </p>
            </div>

            {/* The 4-Step Process */}
            <div className="grid md:grid-cols-4 gap-8 mb-16">

                {/* Step 1 */}
                <div className="relative p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm">1</div>
                    <div className="mb-4 text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 w-fit p-3 rounded-xl">
                        <Ruler className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Base Area</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                        We start with the flat footprint (Length × Width) and subtract any openings.
                    </p>
                    <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-center text-slate-700 dark:text-slate-300">
                        (L × W) - Openings
                    </div>
                </div>

                {/* Step 2 */}
                <div className="relative p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm">2</div>
                    <div className="mb-4 text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 w-fit p-3 rounded-xl">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Pitch Factor</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                        Steeper roofs have more area. We multiply by a standard pitch factor.
                    </p>
                    <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-center text-slate-700 dark:text-slate-300">
                        Area × Multiplier
                    </div>
                </div>

                {/* Step 3 */}
                <div className="relative p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm">3</div>
                    <div className="mb-4 text-amber-500 bg-amber-50 dark:bg-amber-900/20 w-fit p-3 rounded-xl">
                        <Layers className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Waste Calculation</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                        We add your selected % to cover cuts, starter rows, and installation errors.
                    </p>
                    <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-center text-slate-700 dark:text-slate-300">
                        Total × (1 + Waste%)
                    </div>
                </div>

                {/* Step 4 */}
                <div className="relative p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm">4</div>
                    <div className="mb-4 text-purple-500 bg-purple-50 dark:bg-purple-900/20 w-fit p-3 rounded-xl">
                        <Package className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Bundle Conversion</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                        We divide by 33.33 sq ft per bundle and round up to the nearest whole unit.
                    </p>
                    <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-center text-slate-700 dark:text-slate-300">
                        Final Area ÷ 33.33
                    </div>
                </div>
            </div>

            {/* Detailed Formulas Grid */}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-indigo-600 rounded-lg text-white">
                        <Sigma className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Detailed Formulas</h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Shingle Bundles</div>
                        <div className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 p-2 rounded mb-2">
                            ⌈ (Area × Waste) / 33.33 ⌉
                        </div>
                        <div className="text-xs text-slate-500">
                            Rounded up to nearest integer.
                        </div>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Starter Shingles</div>
                        <div className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 p-2 rounded mb-2">
                            ⌈ (Eaves + Rakes) / 100 ⌉
                        </div>
                        <div className="text-xs text-slate-500">
                            Based on linear footage (100ft/bundle).
                        </div>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Hip & Ridge Caps</div>
                        <div className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 p-2 rounded mb-2">
                            ⌈ (Hips + Ridges) / 35 ⌉
                        </div>
                        <div className="text-xs text-slate-500">
                            Based on linear footage (35ft/bundle).
                        </div>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Ridge Vents</div>
                        <div className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 p-2 rounded mb-2">
                            ⌈ Ridge Length / 4 ⌉
                        </div>
                        <div className="text-xs text-slate-500">
                            Standard 4-foot stick vents.
                        </div>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Underlayment</div>
                        <div className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 p-2 rounded mb-2">
                            ⌈ Total Area / 1000 ⌉
                        </div>
                        <div className="text-xs text-slate-500">
                            Synthetic rolls covering 10 squares (1000 sq ft).
                        </div>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Est. Cost</div>
                        <div className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 p-2 rounded mb-2">
                            Total Bundles / 3 × Price/Sq
                        </div>
                        <div className="text-xs text-slate-500">
                            Using "Nearest Bundle" logic.
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
