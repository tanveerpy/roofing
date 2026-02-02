import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowLeft, User } from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Use generateStaticParams for SSG to satisfy AdSense speed requirements
export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const slug = (await params).slug;
    const post = getPostBySlug(slug);

    // Fetch related posts (exclude current, take 3)
    const allPosts = getAllPosts();
    const relatedPosts = allPosts.filter(p => p.slug !== slug).slice(0, 3);

    if (!post) {
        notFound();
    }

    return (
        <article className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12">
            <div className="container max-w-7xl mx-auto px-4">

                {/* Grid Layout */}
                <div className="grid lg:grid-cols-12 gap-12">

                    {/* MAIN CONTENT COLUMN */}
                    <div className="lg:col-span-8">
                        {/* Back Link */}
                        <div className="mb-8">
                            <Link href="/blog" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                                <ArrowLeft className="w-4 h-4 mr-1" />
                                Back to Guides
                            </Link>
                        </div>

                        {/* Header */}
                        <header className="mb-10">
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                                {post.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="w-4 h-4" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="w-4 h-4" />
                                    {post.readTime}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <User className="w-4 h-4" />
                                    {post.author}
                                </span>
                            </div>
                        </header>

                        {/* Hero Image */}
                        {post.image && (
                            <div className="mb-10 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-auto object-cover max-h-[500px]"
                                />
                            </div>
                        )}

                        {/* Article Body */}
                        <div className="bg-white dark:bg-slate-950 p-8 md:p-12 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="prose prose-slate dark:prose-invert prose-lg max-w-none
                        prose-headings:font-bold prose-headings:text-slate-900 dark:prose-headings:text-white
                        prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
                        prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
                        prose-p:text-slate-600 dark:prose-p:text-slate-400 prose-p:leading-relaxed prose-p:mb-4
                        prose-li:text-slate-600 dark:prose-li:text-slate-400
                        prose-strong:text-slate-900 dark:prose-strong:text-white
                        prose-table:w-full prose-table:border-collapse prose-table:my-8
                        prose-th:bg-slate-100 dark:prose-th:bg-slate-900 prose-th:p-3 prose-th:text-left prose-th:font-semibold prose-th:border prose-th:border-slate-200 dark:prose-th:border-slate-800
                        prose-td:p-3 prose-td:border prose-td:border-slate-200 dark:prose-td:border-slate-800
                        prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-slate-50 dark:prose-blockquote:bg-slate-900 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r
                        ">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {post.content}
                                </ReactMarkdown>
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR COLUMN */}
                    <aside className="lg:col-span-4 space-y-8 lg:pt-20">

                        {/* 1. Calculator CTA Widget */}
                        <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden group">
                            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all"></div>
                            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>

                            <h3 className="text-xl font-bold mb-3 relative z-10">Planning a Roof Replacement?</h3>
                            <p className="text-indigo-100 mb-6 text-sm relative z-10 leading-relaxed">
                                Stop guessing costs. Get an instant, accurate material estimate including waste factor and shingle bundles.
                            </p>
                            <Link href="/" className="block w-full bg-white text-indigo-600 text-center font-bold py-3 rounded-xl hover:bg-indigo-50 transition-all relative z-10 shadow-sm hover:shadow-md">
                                Start Free Estimate
                            </Link>
                        </div>

                        {/* 2. Related Articles */}
                        <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                                <span className="w-1 h-5 bg-indigo-500 rounded-full"></span>
                                Related Guides
                            </h3>
                            <div className="space-y-6">
                                {relatedPosts.map(related => (
                                    <Link key={related.slug} href={`/blog/${related.slug}`} className="group block">
                                        <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors mb-2 line-clamp-2 text-sm">
                                            {related.title}
                                        </h4>
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {related.readTime}
                                            </div>
                                            <span>•</span>
                                            <span>{related.date}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* 3. AdSense Placeholder */}
                        <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 min-h-[300px] flex flex-col items-center justify-center text-center text-slate-400">
                            <span className="text-[10px] font-bold tracking-widest uppercase mb-4 text-slate-300">Advertisement</span>
                            <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 mb-4 animate-pulse"></div>
                            <p className="text-xs max-w-[150px]">Space reserved for high-value Google AdSense display.</p>
                        </div>

                    </aside>

                </div>
            </div>
        </article>
    );
}
