import React from 'react';
import { Hammer, Menu, Phone, Calculator, Search } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
            <div className="container px-4 md:px-6 flex h-16 items-center justify-between max-w-7xl mx-auto">

                {/* Logo Area */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                        <Hammer className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400">
                        ProRoof
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                    <Link href="/#calculator" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        Calculator
                    </Link>
                    <Link href="/#guide" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        How-to Guide
                    </Link>
                    <Link href="/#faq" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        FAQ
                    </Link>
                    <Link href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        Insights
                    </Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Search className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    );
}
