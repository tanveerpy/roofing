import React from 'react';
import {
    LayoutDashboard,
    Ruler,
    Scissors,
    FileText,
    MousePointer2,
    Settings2,
    CheckCircle2,
    ArrowRight
} from 'lucide-react';

export function UserGuide() {
    return (
        <section className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                    How to Use ProRoof Estimator
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    A professional guide to understanding your inputs and optimizing your estimate accuracy.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">

                {/* Input Section Guide */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                        <Settings2 className="h-5 w-5" />
                        Understanding Inputs
                    </h3>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex gap-4 transition-shadow hover:shadow-md">
                        <div className="shrink-0 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg h-fit">
                            <Ruler className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Dimensions & Pitch</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                Enter the <strong>Roof Length</strong> (Ridge) and <strong>Width</strong> (Base).
                                Select the <strong>Pitch</strong> (slope) to automatically calculate the "Factor" that increases total area based on steepness.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex gap-4 transition-shadow hover:shadow-md">
                        <div className="shrink-0 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg h-fit">
                            <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Advanced Details</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                <strong>Overhangs</strong>: Define Eave (side) and Rake (end) overhangs separately for precision.
                                <br />
                                <strong>Features</strong>: Add Ridge/Hip lengths for cap calculations.
                                <br />
                                <strong>Subtractions</strong>: Enter area of Chimneys/Skylights to deduce from the total.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex gap-4 transition-shadow hover:shadow-md">
                        <div className="shrink-0 bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg h-fit">
                            <Scissors className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Waste Factor</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                Standard roofs usually require <strong>10-15%</strong> waste for cuts and errors. Complex roofs with many valleys may need <strong>15-20%</strong>.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Results Section Guide */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                        <LayoutDashboard className="h-5 w-5" />
                        Interpreting Results
                    </h3>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex gap-4 transition-shadow hover:shadow-md">
                        <div className="shrink-0 bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg h-fit">
                            <FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Material Breakdown</h4>
                            <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                We calculate more than just shingles.
                                <ul className="list-disc list-inside mt-2 space-y-1 opacity-90">
                                    <li><strong>Starter Strips</strong>: Calculated from perimeter.</li>
                                    <li><strong>Hip & Ridge</strong>: Calculated from feature lengths.</li>
                                    <li><strong>Ventilation</strong>: Ridge Vents auto-calculated.</li>
                                    <li><strong>Hardware</strong>: Nails estimated by bundle count.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex gap-4 transition-shadow hover:shadow-md">
                        <div className="shrink-0 bg-rose-50 dark:bg-rose-900/20 p-3 rounded-lg h-fit">
                            <CheckCircle2 className="h-6 w-6 text-rose-600 dark:text-rose-400" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Pricing Toggles</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                <strong>Nearest Bundle</strong>: Rounds up to full bundles (Real-world purchasing).
                                <br />
                                <strong>Nearest SQFT</strong>: Exact area cost (Good for insurance/billing focus).
                            </p>
                        </div>
                    </div>

                    <div className="bg-slate-900 dark:bg-slate-800 rounded-xl border border-slate-800 p-6 flex gap-4 text-white">
                        <div className="shrink-0 bg-white/10 p-3 rounded-lg h-fit">
                            <ArrowRight className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="font-semibold mb-1">Ready to Export?</h4>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                Click the <strong>Download Official Estimate (PDF)</strong> button to get a branded, professional report containing all these details, ready for your client.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
