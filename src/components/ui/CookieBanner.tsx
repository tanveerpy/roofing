"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already accepted
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Small delay for smooth entrance
            setTimeout(() => setIsVisible(true), 1000);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-2xl transform transition-transform duration-500 ease-in-out">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-slate-600 dark:text-slate-400">
                    <p>
                        We use cookies to improve your experience and serve personalized ads. By using this site, you agree to our
                        <Link href="/privacy-policy" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline ml-1">
                            Privacy Policy
                        </Link>
                        {" "}and{" "}
                        <Link href="/terms-of-service" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                            Terms of Service
                        </Link>.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" size="sm" onClick={acceptCookies} className="whitespace-nowrap">
                        Decline
                    </Button>
                    <Button size="sm" onClick={acceptCookies} className="bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap">
                        Accept Cookies
                    </Button>
                </div>
            </div>
        </div>
    );
}
