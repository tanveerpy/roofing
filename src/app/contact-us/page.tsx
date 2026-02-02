import React from 'react';
import { Mail, ShieldCheck } from 'lucide-react';

export default function ContactUs() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Contact Us</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Have a question about the calculator, found a bug, or just want to say hello? We'd love to hear from you.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">

                {/* Contact Info */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-6">
                        <Mail className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Email Us</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
                        For general inquiries, partnership opportunities, or technical support.
                    </p>
                    <a href="mailto:support@proroofestimator.com" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                        support@proroofestimator.com
                    </a>
                </div>

                {/* Privacy Note */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mb-6">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Privacy Inquiries</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
                        For questions regarding your data privacy or to exercise your GDP/CCPA rights.
                    </p>
                    <a href="mailto:privacy@proroofestimator.com" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                        privacy@proroofestimator.com
                    </a>
                </div>

            </div>
        </div>
    );
}
