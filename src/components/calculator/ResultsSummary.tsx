import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { CalculatorResults, CalculatorInputs } from '@/lib/types';
import { Calculator, Package, Layers, Info, FileDown } from 'lucide-react';
import { generatePDF } from '@/lib/pdfGenerator';

interface ResultsSummaryProps {
    results: CalculatorResults;
    inputs: CalculatorInputs;
    onUnitChange: (unit: 'per_square' | 'per_sqft') => void;
}

export function ResultsSummary({ results, inputs, onUnitChange }: ResultsSummaryProps) {
    const { breakdown } = results;
    const isSquare = inputs.pricingUnit === 'per_square';

    return (
        <Card className="border-primary/20 bg-secondary/30">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                    <Calculator className="h-5 w-5" />
                    Material Estimate
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6">

                {/* Main Toggles mimicking the reference UI (Visual only for now) */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-muted rounded-lg">
                    <button
                        onClick={() => onUnitChange('per_square')}
                        className={`py-1.5 text-sm font-medium rounded-md transition-all ${isSquare ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Nearest Bundle
                    </button>
                    <button
                        onClick={() => onUnitChange('per_sqft')}
                        className={`py-1.5 text-sm font-medium rounded-md transition-all ${!isSquare ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Nearest SQFT
                    </button>
                </div>

                {/* Detailed Breakdown Rows */}
                <div className="space-y-3">

                    {/* Shingle Only */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Shingle Only</div>
                            <div className="text-xs text-muted-foreground">Field area + {results.wastePercentage}% waste</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.shingleBundles} <span className="text-sm font-normal text-muted-foreground">bndl</span></div>
                            <div className="text-xs text-muted-foreground">{breakdown.shingleSquares} sqs</div>
                        </div>
                    </div>

                    {/* Shingle + Starter */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Starter Shingles</div>
                            <div className="text-xs text-muted-foreground">For Eaves & Rakes</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.starterBundles} <span className="text-sm font-normal text-muted-foreground">bndl</span></div>
                            <div className="text-xs text-muted-foreground">~{breakdown.starterBundles * 100} lin ft</div>
                        </div>
                    </div>

                    {/* Shingle + Hip & Ridge */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Hip & Ridge Caps</div>
                            <div className="text-xs text-muted-foreground">For Hips & Ridges</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.hipRidgeBundles} <span className="text-sm font-normal text-muted-foreground">bndl</span></div>
                            <div className="text-xs text-muted-foreground">~{breakdown.hipRidgeBundles * 35} lin ft</div>
                        </div>
                    </div>

                    {/* Underlayment */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Underlayment</div>
                            <div className="text-xs text-muted-foreground">Synthetic Rolls (10sq)</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.underlaymentRolls} <span className="text-sm font-normal text-muted-foreground">rolls</span></div>
                        </div>
                    </div>

                    {/* Ice & Water Shield */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Ice & Water Shield</div>
                            <div className="text-xs text-muted-foreground">For Eaves & Valleys</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.iceWaterRolls} <span className="text-sm font-normal text-muted-foreground">rolls</span></div>
                            <div className="text-xs text-muted-foreground font-mono">Auto-calc</div>
                        </div>
                    </div>

                    {/* Ventilation */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Ridge Vents</div>
                            <div className="text-xs text-muted-foreground">4ft Stick Sections</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.ridgeVents} <span className="text-sm font-normal text-muted-foreground">pcs</span></div>
                            <div className="text-xs text-muted-foreground font-mono">Auto-calc</div>
                        </div>
                    </div>

                    {/* Hardware */}
                    <div className="p-4 bg-background rounded-lg border shadow-sm flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Hardware</div>
                            <div className="text-xs text-muted-foreground">Coil Nails + Cap Nails</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold">{breakdown.coilNails} <span className="text-sm font-normal text-muted-foreground">box</span> / {breakdown.plasticCapNails} <span className="text-sm font-normal text-muted-foreground">box</span></div>
                        </div>
                    </div>
                </div>



                {/* Grand Total */}
                <div className="p-4 bg-slate-900 dark:bg-primary text-white rounded-lg shadow-md mt-2">
                    <div className="text-xs opacity-75 uppercase tracking-wider font-semibold mb-1">
                        All-Inclusive Total
                    </div>
                    <div className="flex justify-between items-end">
                        <div>
                            <div className="text-3xl font-bold">{results.bundles} <span className="text-lg font-normal opacity-80">bundles</span></div>
                            <div className="text-sm opacity-80 mt-1">{results.squares} total sqs equivalent</div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm opacity-80">Est. Cost</div>
                            <div className="text-2xl font-bold">${results.estimatedCost.toLocaleString()}</div>
                        </div>
                    </div>
                </div>

                {/* PDF Download Button */}
                <div className="mt-4">
                    <button
                        onClick={() => generatePDF(inputs, results)}
                        className="w-full py-2.5 bg-indigo-600 dark:bg-indigo-500 text-white font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-sm"
                    >
                        <FileDown className="h-4 w-4" />
                        Download Official Estimate (PDF)
                    </button>
                </div>

            </CardContent>
        </Card >
    );
}
