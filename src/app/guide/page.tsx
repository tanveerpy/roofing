import { Metadata } from 'next';
import { UserGuide } from '@/components/calculator/UserGuide';
import { MethodologySection } from '@/components/calculator/MethodologySection';

export const metadata: Metadata = {
    title: 'How to Measure Your Roof | ProRoof Guide',
    description: 'Step-by-step guide to measuring your roof for shingle estimation. Learn about waste factors, pitch multipliers, and safe ground-based measurement.',
    openGraph: {
        title: 'How to Measure Your Roof | ProRoof Guide',
        description: 'Master roof measurement with our comprehensive guide.',
        images: ['/images/blog/diy-roof-measurement.webp'], // Reusing a relevant blog image
    },
};

export default function GuidePage() {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12">
            <div className="container max-w-5xl mx-auto px-4 space-y-16">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Measurement Guide</h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">Master the art of accurate roof estimation.</p>
                </div>
                <UserGuide />
                <MethodologySection />
            </div>
        </div>
    );
}
