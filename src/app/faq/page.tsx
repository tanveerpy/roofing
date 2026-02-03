import { Metadata } from 'next';
import { FAQSection } from '@/components/calculator/FAQSection';

export const metadata: Metadata = {
    title: 'Roofing FAQ | Common Roofing Estimation Questions',
    description: 'Frequently asked questions about roofing materials, waste calculation, and shingle bundles. Expert answers for homeowners and contractors.',
};

export default function FAQPage() {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12">
            <div className="container max-w-5xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">Answers to common questions about roofing estimation.</p>
                </div>
                <FAQSection />
            </div>
        </div>
    );
}
