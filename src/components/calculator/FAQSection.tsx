import React from 'react';
import { HelpCircle, CheckCircle2 } from 'lucide-react';

export function FAQSection() {
    const faqs = [
        {
            q: "What is a roofing square and how many square feet does it cover?",
            a: "A \"Square\" is the industry standard unit. One Square = **100 square feet** of roof deck area (e.g., a 10' × 10' section)."
        },
        {
            q: "How many bundles of shingles are in one roofing square?",
            a: "Typically **3 bundles** per square for standard laminate shingles. Heavyweight or luxury grades may require 4 bundles per square."
        },
        {
            q: "How do I calculate the total roof area including roof pitch?",
            a: "Multiply your flat footprint area (Length × Width) by a **Pitch Factor**. Ideally, verify pitch factor (e.g., 6/12 pitch = 1.12 multiplier)."
        },
        {
            q: "What is a typical waste percentage for asphalt shingle roofs?",
            a: "**10–15%** for typical gable roofs. This covers starter rows, rakes, eaves, and cut-offs."
        },
        {
            q: "How much extra waste should I add for valleys and dormers?",
            a: "Add an extra **5–10%**. Valleys involve diagonal cuts which generate significant scrap material that cannot be reused."
        },
        {
            q: "Does roof pitch increase the number of shingles required?",
            a: "**Yes**. A steeper pitch creates a larger hypotenuse. A 12/12 pitch requires ~42% more material than a flat root of the same footprint."
        },
        {
            q: "What waste percentage should be used for complex or hip roofs?",
            a: "Use **15–20%**. Hip roofs require cutting shingles at every corner, generating far more waste than straight gable edges."
        },
        {
            q: "How does shingle type (3-tab vs architectural) affect material quantity?",
            a: "Both usually cover is ~33 sq ft/bundle. **Architectural** shingles handle waste better visually, but alignment rules are stricter."
        },
        {
            q: "Should I round up or down when ordering shingle bundles?",
            a: "**Always round up** to the nearest full bundle. Running short mid-job risks color lot mismatches and costly labor delays."
        },
        {
            q: "How do I account for starter shingles and ridge caps in my estimate?",
            a: "Measure **Linear Feet** of Eaves (for Starters) and Ridges (for Caps). Order specific starter/cap bundles, do not use field shingles."
        },
        {
            q: "How many nails are typically required per roofing square?",
            a: "Standard: **~320 nails** (4/shingle). High Wind Areas: **~480 nails** (6/shingle) per square."
        },
        {
            q: "How do I subtract skylights, chimneys, and roof penetrations correctly?",
            a: "Only subtract if the obstacle is **>20-30 sq ft**. For smaller items, the waste saved is negligible compared to flashing cut-offs."
        },
        {
            q: "Does climate or weather affect roofing waste calculations?",
            a: "Yes. **Cold weather** increases brittleness (cracking waste). High-wind zones require 6-nail installation (more hardware)."
        },
        {
            q: "Why do contractors usually add more waste than DIY estimates?",
            a: "Pros account for **speed efficiency** (faster cutting = more waste) and the high cost of crew downtime if they run short."
        },
        {
            q: "How accurate are online roofing material calculators?",
            a: "Calculators are mathematically perfect; accuracy depends entirely on your input measurements and correct pitch selection."
        },
        {
            q: "What happens if I underestimate roofing materials during installation?",
            a: "Work stops. You risk weather exposure and buying new bundles that **do not match** the specific manufacturing batch color."
        },
        {
            q: "How do I calculate roofing materials for multi-section or irregular roofs?",
            a: "**Divide and conquer**: Break the roof into simple rectangles and triangles. Calculate each plane's area and sum them up."
        },
        {
            q: "Is waste percentage different for new roofs vs roof replacements?",
            a: "Material waste is similar, but replacements often uncover hidden deck damage requiring plywood sheets (separate estimate)."
        },
        {
            q: "Can roofing calculators be used for insurance or claim estimates?",
            a: "**Yes**. Insurance software (Xactimate) uses this exact base + pitch + waste logic. Note: Claims also include strict code upgrades."
        },
        {
            q: "What common mistakes should I avoid when estimating roofing materials?",
            a: "1. Measuring flat area only (ignoring pitch). 2. Forgetting Starter strips. 3. Underestimating valley waste."
        }
    ];

    return (
        <section className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-16 pb-24">
            <div className="text-center mb-16 px-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 text-sm font-medium mb-4">
                    <HelpCircle className="w-4 h-4" />
                    Expert Insights
                </div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                    Common Roofing Questions
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Expert answers to help you plan your project like a pro.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
                {faqs.map((item, i) => (
                    <div
                        key={i}
                        className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-200"
                    >
                        <h3 className="flex items-start gap-3 font-semibold text-slate-900 dark:text-slate-100 text-base mb-2">
                            <span className="shrink-0 mt-1 text-teal-500">
                                <CheckCircle2 className="w-4 h-4" />
                            </span>
                            {item.q}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-7">
                            {/* Render basic markdown-like bolding */}
                            {item.a.split(/(\*\*.*?\*\*)/).map((part, index) =>
                                part.startsWith('**') && part.endsWith('**') ? (
                                    <strong key={index} className="text-indigo-600 dark:text-indigo-400 font-semibold">
                                        {part.slice(2, -2)}
                                    </strong>
                                ) : (
                                    part
                                )
                            )}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
