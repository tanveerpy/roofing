import React from 'react';

export default function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Privacy Policy</h1>

            <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
                <p className="mb-4">Last updated: {new Date().toLocaleDateString()}</p>

                <p className="mb-6">
                    At ProRoof Estimator ("we", "us", "our"), accessible from this website, one of our main priorities is the privacy of our visitors.
                    This Privacy Policy document contains types of information that is collected and recorded by ProRoof Estimator and how we use it.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">1. Information We Collect</h2>
                <p className="mb-4">
                    The roofing calculations you perform on this site are processed locally in your browser. We do not store or transmit your project measurements
                    or specific address data to any backend server.
                </p>
                <p className="mb-4">
                    However, we may collect non-personal identification information about Users whenever they interact with our Site.
                    Non-personal identification information may include the browser name, the type of computer and technical information about
                    Users means of connection to our Site, such as the operating system and the Internet service providers utilized and other similar information.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">2. Cookies and Web Beacons</h2>
                <p className="mb-4">
                    Like any other website, ProRoof Estimator uses "cookies". These cookies are used to store information including visitors' preferences,
                    and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by
                    customizing our web page content based on visitors' browser type and/or other information.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">3. Google DoubleClick DART Cookie</h2>
                <p className="mb-4">
                    Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors
                    based upon their visit to this website and other sites on the internet. However, visitors may choose to decline the use of DART cookies
                    by visiting the Google ad and content network Privacy Policy at the following URL –
                    <a href="https://policies.google.com/technologies/ads" className="text-indigo-600 hover:underline ml-1" target="_blank" rel="noopener noreferrer">
                        https://policies.google.com/technologies/ads
                    </a>
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">4. Advertising Partners Privacy Policies</h2>
                <p className="mb-4">
                    You may consult this list to find the Privacy Policy for each of the advertising partners of ProRoof Estimator.
                </p>
                <p className="mb-4">
                    Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons that are used in their respective
                    advertisements and links that appear on ProRoof Estimator, which are sent directly to users' browser. They automatically receive your
                    IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to
                    personalize the advertising content that you see on websites that you visit.
                </p>
                <p className="mb-4">
                    Note that ProRoof Estimator has no access to or control over these cookies that are used by third-party advertisers.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">5. CCPA Privacy Rights (Do Not Sell My Personal Information)</h2>
                <p className="mb-4">
                    Under the CCPA, among other rights, California consumers have the right to request that a business that collects a consumer's
                    personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">6. GDPR Data Protection Rights</h2>
                <p className="mb-4">
                    We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
                    The right to access, rectification, erasure, restrict processing, object to processing, and data portability.
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">7. Contact Us</h2>
                <p className="mb-4">
                    If you have any questions about this Privacy Policy, please contact us via our Contact page.
                </p>
            </div>
        </div>
    );
}
