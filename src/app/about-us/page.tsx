import React from 'react';
import { Hammer, Github, Heart } from 'lucide-react';
import Link from 'next/link';

export default function AboutUs() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">About ProRoof Estimator</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    An open-source initiative to provide professional-grade roofing tools to homeowners and contractors for free.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl mb-6 inline-block">
                        <Hammer className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Our Mission</h2>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                        Roofing projects are expensive and complex. Homeowners often struggle to understand quotes, and small contractors need reliable
                        tools without monthly subscription fees.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        We built ProRoof Estimator to bridge this gap. By leveraging modern web technology, we provide instant, accurate, and
                        transparent material calculations entirely in the browser. No sign-ups, no hidden fees, just pure utility.
                    </p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Why Free?</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        This project is supported by non-intrusive advertising. This allows us to maintain the servers and continue developing
                        new features without charging users.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span>Made with care for the roofing community</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
