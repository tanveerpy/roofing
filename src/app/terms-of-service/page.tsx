import React from 'react';

export default function TermsOfService() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Terms of Service</h1>

            <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
                <p className="mb-6">
                    Depending on your location, these terms may be governed by local laws. By accessing this website, you agree to be bound by these
                    website Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with
                    any applicable local laws.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">1. Use License</h2>
                <p className="mb-4">
                    Permission is granted to temporarily download one copy of the materials (information or software) on ProRoof Estimator's website
                    for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                    <li>modify or copy the materials;</li>
                    <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                    <li>attempt to decompile or reverse engineer any software contained on ProRoof Estimator's website;</li>
                    <li>remove any copyright or other proprietary notations from the materials; or</li>
                    <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">2. Disclaimer</h2>
                <p className="mb-4">
                    The materials on ProRoof Estimator's website are provided on an 'as is' basis. ProRoof Estimator makes no warranties, expressed or implied,
                    and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability,
                    fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
                <p className="mb-4 font-semibold">
                    Accuracy of Calculations: Only theoretical estimates are provided. Actual material needs may vary based on site conditions,
                    contractor practices, and specific material dimensions. We strongly recommend adding a safety margin and consulting with a professional.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">3. Limitations</h2>
                <p className="mb-4">
                    In no event shall ProRoof Estimator or its suppliers be liable for any damages (including, without limitation, damages for loss of data or
                    profit, or due to business interruption) arising out of the use or inability to use the materials on ProRoof Estimator's website.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">4. Accuracy of Materials</h2>
                <p className="mb-4">
                    The materials appearing on ProRoof Estimator's website could include technical, typographical, or photographic errors. ProRoof Estimator
                    does not warrant that any of the materials on its website are accurate, complete or current. ProRoof Estimator may make changes to the
                    materials contained on its website at any time without notice.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">5. Links</h2>
                <p className="mb-4">
                    ProRoof Estimator has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site.
                    The inclusion of any link does not imply endorsement by ProRoof Estimator of the site. Use of any such linked website is at the user's own risk.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">6. Modifications</h2>
                <p className="mb-4">
                    ProRoof Estimator may revise these terms of service for its website at any time without notice. By using this website you are agreeing
                    to be bound by the then current version of these Terms of Service.
                </p>
            </div>
        </div>
    );
}
