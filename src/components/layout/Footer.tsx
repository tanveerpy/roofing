import React from 'react';
import { Hammer, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
            <div className="container px-4 md:px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 inline-flex">
                            <div className="bg-slate-900 dark:bg-white p-1.5 rounded-lg text-white dark:text-slate-900">
                                <Hammer className="h-5 w-5" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 dark:text-white">ProRoof</span>
                        </Link>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                            The professional choice for accurate roofing estimates. Built for contractors, trusted by homeowners.
                        </p>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="/#calculator" className="hover:text-indigo-600 transition-colors">Calculator</Link></li>
                            <li><Link href="/#guide" className="hover:text-indigo-600 transition-colors">How to Use</Link></li>
                            <li><span className="text-slate-500 cursor-default">Free & Open Source</span></li>
                        </ul>
                    </div>

                    {/* Resources Column */}
                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="/#methodology" className="hover:text-indigo-600 transition-colors">Calculation Formulas</Link></li>
                            <li><Link href="/#faq" className="hover:text-indigo-600 transition-colors">Expert FAQs</Link></li>
                            <li><Link href="/#guide" className="hover:text-indigo-600 transition-colors">Material Guide</Link></li>
                            <li><Link href="/blog" className="hover:text-indigo-600 transition-colors">Roofing Insights</Link></li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="/privacy-policy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms-of-service" className="hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
                            <li><Link href="/contact-us" className="hover:text-indigo-600 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Stay Updated</h4>
                        <div className="flex gap-2 mb-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                                Join
                            </button>
                        </div>
                    </div>

                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500">
                        © 2024 ProRoof Estimator. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                            <Github className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                            <Twitter className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                            <Linkedin className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
